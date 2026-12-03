"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type MoMove =
  | "Idle" | "Wave" | "ThumbsUp" | "Jump" | "Dance" | "Yes" | "No"
  | "Walking" | "Running" | "Sitting" | "Standing" | "WalkJump";
export type MoMood = "happy" | "surprised" | "sad";

// Extra poses made for this page, layered on top of the model's own clips.
// Each entry is a local rotation offset (radians, XYZ) per bone.
export type MoPose = "Present" | "Shy";
type PoseDef = Record<string, [number, number, number]>;
export const POSES: Record<MoPose, PoseDef> = {
  // Forearm held out in front, offering something.
  Present: { "LowerArm.R": [0, 0, -1.5] },
  // Both hands up to the face, a little bashful.
  Shy: { "UpperArm.R": [0, 0, 1.5], "UpperArm.L": [0, 0, -1.5], Head: [0, 0, 0.12] },
};

export type MoHandle = {
  play: (move: MoMove | MoPose, mood?: MoMood) => void;
  mood: (mood: MoMood) => void;
};

// Moves that loop until told otherwise. Everything else plays once, then Mo goes back to Idle.
const LOOPING: MoMove[] = ["Idle", "Walking", "Running", "Dance", "Sitting"];

// Mo v3 colours and finishes (from the avatar spec).
function moMaterials() {
  return {
    Main: new THREE.MeshPhysicalMaterial({ color: "#F4F8FC", roughness: 0.32, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.15, sheen: 0.15 }),
    Grey: new THREE.MeshPhysicalMaterial({ color: "#0C6BAF", roughness: 0.28, metalness: 0.3, clearcoat: 0.5, clearcoatRoughness: 0.2 }),
    Black: new THREE.MeshPhysicalMaterial({ color: "#0A1A2C", roughness: 0.08, metalness: 0, clearcoat: 0.55, emissive: new THREE.Color("#0D3A66"), emissiveIntensity: 0.7 }),
  } as Record<string, THREE.MeshPhysicalMaterial>;
}

type Props = {
  className?: string;
  onPoke?: () => void;
  onReady?: () => void;
  initialMove?: MoMove;
  turn?: number;
};

export const MoStage = forwardRef<MoHandle, Props>(function MoStage(
  { className, onPoke, onReady, initialMove = "Wave", turn = -0.28 },
  ref,
) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<MoHandle | null>(null);
  const pending = useRef<{ move: MoMove | MoPose; mood?: MoMood } | null>(null);
  const [failed, setFailed] = useState(false);
  const pokeRef = useRef(onPoke);
  pokeRef.current = onPoke;
  const readyRef = useRef(onReady);
  readyRef.current = onReady;

  useImperativeHandle(ref, () => ({
    play: (move, mood) => (api.current ? api.current.play(move, mood) : (pending.current = { move, mood })),
    mood: (m) => api.current?.mood(m),
  }));

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.AgXToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const qs = new URLSearchParams(window.location.search);
    const crease = Number(qs.get("crease")) || 1.6;
    // Soft studio reflections so the clear coat reads like painted vinyl.
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = Number(qs.get("env") ?? 0.25);
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 2.4, 15);
    camera.lookAt(0, 2.7, 0);

    // Lighting: hemisphere fill, white key, warm fill, cool blue rim. No shadows.
    scene.add(new THREE.HemisphereLight(0xffffff, 0x4a6a8a, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(4, 8, 6);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xfff4ec, 0.9);
    fill.position.set(-6, 3, 5);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0x9fd4ff, 2.6);
    rim.position.set(-5, 5, -6);
    scene.add(rim);

    const clock = new THREE.Clock();
    let mixer: THREE.AnimationMixer | null = null;
    let actions: Record<string, THREE.AnimationAction> = {};
    let current: THREE.AnimationAction | null = null;
    let face: THREE.Mesh | null = null;
    let head: THREE.Object3D | null = null;
    let model: THREE.Object3D | null = null;
    const moodTarget = { Angry: 0, Surprised: 0, Sad: 0 };
    const look = { x: 0, y: 0, tx: 0, ty: 0 };
    const bones: Record<string, THREE.Object3D> = {};
    const pose = { def: null as PoseDef | null, w: 0, target: 0, until: 0 };
    const tmpQ = new THREE.Quaternion();
    const tmpE = new THREE.Euler();
    const ident = new THREE.Quaternion();
    const applied = new Map<THREE.Object3D, THREE.Quaternion>();
    const isPose = (m: string): m is MoPose => m in POSES;
    let raf = 0;
    let disposed = false;

    const fadeTo = (name: string, dur = 0.35) => {
      const next = actions[name];
      if (!next || next === current) {
        if (next && !LOOPING.includes(name as MoMove)) next.reset().play();
        return;
      }
      next.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).fadeIn(dur).play();
      current?.fadeOut(dur);
      current = next;
    };

    const setMood = (m: MoMood) => {
      moodTarget.Surprised = m === "surprised" ? 1 : 0;
      moodTarget.Sad = m === "sad" ? 1 : 0;
      moodTarget.Angry = 0;
    };

    const play = (move: MoMove | MoPose, mood: MoMood = "happy") => {
      setMood(mood);
      if (isPose(move)) {
        fadeTo("Idle");
        pose.def = POSES[move];
        pose.target = 1;
        pose.until = performance.now() + 2600;
        return;
      }
      pose.target = 0;
      fadeTo(move);
    };
    // Dev hook for tuning poses from the browser console.
    if (process.env.NODE_ENV !== "production") (window as unknown as { __mo?: unknown }).__mo = { play: (m: MoMove | MoPose, md?: MoMood) => play(m, md), POSES, hold: () => (pose.until = Infinity) };

    new GLTFLoader().load(
      "/mo/mo.glb",
      (gltf) => {
        if (disposed) return;
        model = gltf.scene;
        const mats = moMaterials();
        model.traverse((o) => {
          const mesh = o as THREE.Mesh;
          if (mesh.isMesh) {
            const name = (mesh.material as THREE.Material).name;
            if (mats[name]) mesh.material = mats[name];
            // Smooth the faceted shell, keep crisp edges on brows, bands, cuffs and fingers.
            mesh.geometry = toCreasedNormals(mesh.geometry, crease);
            mesh.frustumCulled = false;
            if (mesh.morphTargetDictionary && "Sad" in mesh.morphTargetDictionary) face = mesh;
          }
          if ((o as THREE.Bone).isBone) bones[o.name] = o;
          if (o.name === "Head" && (o as THREE.Bone).isBone) head = o;
        });
        model.rotation.y = turn;
        scene.add(model);

        mixer = new THREE.AnimationMixer(model);
        for (const clip of gltf.animations) {
          const a = mixer.clipAction(clip);
          if (!LOOPING.includes(clip.name as MoMove)) {
            a.clampWhenFinished = true;
            a.loop = THREE.LoopOnce;
          }
          actions[clip.name] = a;
        }
        mixer.addEventListener("finished", (e) => {
          const name = (e.action as THREE.AnimationAction).getClip().name;
          if (name === "Standing" || !LOOPING.includes(name as MoMove)) {
            fadeTo("Idle", 0.4);
            setTimeout(() => setMood("happy"), 900);
          }
        });
        current = actions.Idle;
        current.play();

        api.current = { play, mood: setMood };
        const first = pending.current ?? { move: initialMove };
        pending.current = null;
        play(first.move, first.mood);
        readyRef.current?.();
      },
      undefined,
      () => setFailed(true),
    );

    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.35;
      look.ty = THREE.MathUtils.clamp((e.clientX - cx) / window.innerWidth, -0.5, 0.5) * 0.9;
      look.tx = THREE.MathUtils.clamp((e.clientY - cy) / window.innerHeight, -0.5, 0.5) * 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const raycaster = new THREE.Raycaster();
    const onClick = (e: MouseEvent) => {
      if (!model) return;
      const r = renderer.domElement.getBoundingClientRect();
      const p = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      raycaster.setFromCamera(p, camera);
      if (raycaster.intersectObject(model, true).length) pokeRef.current?.();
    };
    renderer.domElement.addEventListener("click", onClick);

    // Pause rendering when the stage is off screen.
    let visible = true;
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
    io.observe(el);

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05);
      if (!visible) return;
      // Undo last frame's offsets first, so bones the clip doesn't key never drift.
      for (const [b, q] of applied) b.quaternion.multiply(q.invert());
      applied.clear();
      mixer?.update(dt);
      if (pose.target && performance.now() > pose.until) {
        pose.target = 0;
        setMood("happy");
      }
      pose.w += (pose.target - pose.w) * 0.12;
      const offset = (b: THREE.Object3D, q: THREE.Quaternion) => {
        b.quaternion.multiply(q);
        const prev = applied.get(b);
        applied.set(b, prev ? prev.multiply(q) : q.clone());
      };
      if (pose.def && pose.w > 0.001) {
        for (const [name, r] of Object.entries(pose.def)) {
          const b = bones[name.replace(/\./g, "")];
          if (!b) continue;
          tmpQ.setFromEuler(tmpE.set(r[0], r[1], r[2]));
          offset(b, ident.clone().slerp(tmpQ, pose.w));
        }
      }
      if (head) {
        look.x += (look.tx - look.x) * 0.08;
        look.y += (look.ty - look.y) * 0.08;
        offset(head, new THREE.Quaternion().setFromEuler(tmpE.set(look.x, look.y, 0)));
      }
      if (face?.morphTargetDictionary && face.morphTargetInfluences) {
        for (const k of ["Angry", "Surprised", "Sad"] as const) {
          const i = face.morphTargetDictionary[k];
          face.morphTargetInfluences[i] += (moodTarget[k] - face.morphTargetInfluences[i]) * 0.12;
        }
      }
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      renderer.domElement.removeEventListener("click", onClick);
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      el.innerHTML = "";
      api.current = null;
      actions = {};
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={host} className={className} role="img" aria-label="Mo, the Semolina agent, a friendly blue and white robot">
      {failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/mo/mo-wave.webp" alt="Mo waving" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      ) : null}
    </div>
  );
});
