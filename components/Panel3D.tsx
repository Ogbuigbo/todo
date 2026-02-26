"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useTodo } from "@/context/TodoContext";

const mouseRef = { current: { x: 0, y: 0 } };

function CameraController() {
  const { camera } = useThree();
  useFrame(() => {
    camera.position.x += (mouseRef.current.x * 0.8 - camera.position.x) * 0.05;
    camera.position.y += (mouseRef.current.y * 0.5 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

const COLORS = {
  todo: new THREE.Color(0x7c6bfa),
  inprogress: new THREE.Color(0xf5a623),
  done: new THREE.Color(0x6bfac0),
} as const;

function Stars() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const v: number[] = [];
    for (let i = 0; i < 200; i++) {
      v.push((Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20);
    }
    return new Float32Array(v);
  }, []);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.03;
      ref.current.rotation.x += delta * 0.01;
    }
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color={0xffffff} transparent opacity={0.4} />
    </points>
  );
}

function CubeStack({
  color,
  x,
  count,
}: {
  color: THREE.Color;
  x: number;
  count: number;
}) {
  const meshes = useMemo(() => {
    const list: { spd: number; off: number; ax: "x" | "z"; baseY: number }[] = [];
    for (let i = 0; i < Math.min(count, 8); i++) {
      list.push({
        spd: 0.3 + Math.random() * 0.4,
        off: Math.random() * Math.PI * 2,
        ax: Math.random() > 0.5 ? "x" : "z",
        baseY: -1.4 + i * 0.36,
      });
    }
    return list;
  }, [count]);

  return (
    <group>
      {meshes.map((opts, i) => (
        <AnimatedCube key={i} color={color} x={x} baseY={opts.baseY} spd={opts.spd} off={opts.off} ax={opts.ax} index={i} />
      ))}
    </group>
  );
}

function AnimatedCube({
  color,
  x,
  baseY,
  spd,
  off,
  ax,
  index,
}: {
  color: THREE.Color;
  x: number;
  baseY: number;
  spd: number;
  off: number;
  ax: "x" | "z";
  index: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const isDone = color.equals(COLORS.done);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.position.y = baseY + Math.sin(t * spd + off) * 0.04;
    ref.current.rotation[ax] = Math.sin(t * spd * 0.7 + off) * 0.15;
    ref.current.rotation.y = t * 0.2 + index * 0.3;
    const mat = ref.current.material as THREE.MeshPhongMaterial;
    if (mat && isDone) {
      mat.emissiveIntensity = 0.1 + Math.sin(t * 2 + index) * 0.08;
    }
  });
  return (
    <mesh ref={ref} position={[x, baseY, 0]}>
      <boxGeometry args={[0.62, 0.26, 0.62]} />
      <meshPhongMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.14}
        shininess={90}
        transparent
        opacity={0.93}
      />
    </mesh>
  );
}

function Scene() {
  const { allTasks } = useTodo();
  const todoCount = allTasks.filter((x) => x.status === "todo").length;
  const inProgressCount = allTasks.filter((x) => x.status === "inprogress").length;
  const doneCount = allTasks.filter((x) => x.status === "done").length;

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight color={0x7c6bfa} intensity={2} position={[3, 5, 3]} />
      <directionalLight color={0x6bfac0} intensity={1} position={[-3, -2, 2]} />
      <directionalLight color={0xf5a623} intensity={0.7} position={[0, -4, -2]} />
      <Stars />
      <CubeStack color={COLORS.todo} x={-1.4} count={todoCount} />
      <CubeStack color={COLORS.inprogress} x={0} count={inProgressCount} />
      <CubeStack color={COLORS.done} x={1.4} count={doneCount} />
    </>
  );
}

export function Panel3D() {
  const { allTasks } = useTodo();
  const total = allTasks.length;
  const doneC = allTasks.filter((x) => x.status === "done").length;
  const progC = allTasks.filter((x) => x.status === "inprogress").length;
  const todoC = allTasks.filter((x) => x.status === "todo").length;
  const dp = total ? Math.round((doneC / total) * 100) : 0;
  const pp = total ? Math.round((progC / total) * 100) : 0;
  const tp = total ? Math.round((todoC / total) * 100) : 0;

  return (
    <div
      className="w-[206px] flex-shrink-0 flex flex-col gap-3 py-4 px-3 overflow-y-auto border-l backdrop-blur-[20px] transition-[background,border-color] duration-300 tf-scroll-thin"
      style={{ borderColor: "var(--tf-border)", background: "var(--tf-sidebar-bg)" }}
    >
      <div
        className="font-mono text-[10px] tracking-[0.14em] uppercase"
        style={{ color: "var(--tf-text-dim)" }}
      >
        3D Progress
      </div>
      <div
        className="w-full aspect-square rounded-[13px] overflow-hidden border bg-[var(--tf-surface3)]"
        style={{ borderColor: "var(--tf-border)" }}
      >
        <Canvas
          gl={{ antialias: true, alpha: true }}
          camera={{ fov: 60, near: 0.1, far: 100, position: [0, 0, 5] }}
          onPointerMove={(e) => {
            const rect = (e.target as HTMLElement).getBoundingClientRect();
            mouseRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            mouseRef.current.y = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
          }}
          style={{ width: "100%", height: "100%", display: "block" }}
        >
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>
      <div
        className="font-mono text-[10px] tracking-[0.14em] uppercase"
        style={{ color: "var(--tf-text-dim)" }}
      >
        Overview
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex flex-col gap-1">
          <div className="flex justify-between">
            <span className="text-[11.5px]" style={{ color: "var(--tf-text-muted)" }}>
              Completed
            </span>
            <span className="font-mono text-[11px]" style={{ color: "var(--tf-text)" }}>
              {doneC}/{total}
            </span>
          </div>
          <div className="h-[3px] rounded-sm overflow-hidden" style={{ background: "var(--tf-surface3)" }}>
            <div className="h-full rounded-sm transition-[width] duration-500" style={{ width: `${dp}%`, background: "#6bfac0" }} />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex justify-between">
            <span className="text-[11.5px]" style={{ color: "var(--tf-text-muted)" }}>
              In progress
            </span>
            <span className="font-mono text-[11px]" style={{ color: "var(--tf-text)" }}>
              {progC}
            </span>
          </div>
          <div className="h-[3px] rounded-sm overflow-hidden" style={{ background: "var(--tf-surface3)" }}>
            <div className="h-full rounded-sm transition-[width] duration-500" style={{ width: `${pp}%`, background: "#f5a623" }} />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex justify-between">
            <span className="text-[11.5px]" style={{ color: "var(--tf-text-muted)" }}>
              To do
            </span>
            <span className="font-mono text-[11px]" style={{ color: "var(--tf-text)" }}>
              {todoC}
            </span>
          </div>
          <div className="h-[3px] rounded-sm overflow-hidden" style={{ background: "var(--tf-surface3)" }}>
            <div className="h-full rounded-sm transition-[width] duration-500" style={{ width: `${tp}%`, background: "#7c6bfa" }} />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex justify-between">
            <span className="text-[11.5px]" style={{ color: "var(--tf-text-muted)" }}>
              Completion
            </span>
            <span className="font-mono text-[11px]" style={{ color: "#6bfac0" }}>
              {dp}%
            </span>
          </div>
          <div className="h-[3px] rounded-sm overflow-hidden" style={{ background: "var(--tf-surface3)" }}>
            <div
              className="h-full rounded-sm transition-[width] duration-500"
              style={{ width: `${dp}%`, background: "linear-gradient(90deg,#7c6bfa,#6bfac0)" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
