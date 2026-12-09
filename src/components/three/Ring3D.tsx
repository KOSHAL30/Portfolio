"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Image } from "@react-three/drei";
import type { MotionValue } from "framer-motion";
import { Suspense, useRef, useState } from "react";
import * as THREE from "three";
import { siteData } from "@/data/siteData";

type Project = (typeof siteData.projects)[number];

const RADIUS = 4.6;
const W = 3.7;
const H = W * (9 / 16);
const damp = THREE.MathUtils.damp;
const texOf = (image: string) => image.replace("/projects/", "/projects/tex/").replace(".png", ".webp");

type ImageMat = THREE.ShaderMaterial & { zoom: number; opacity: number; grayscale: number };

function Panel({ project, angle }: { project: Project; angle: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const [hover, setHover] = useState(false);
  const world = useRef(new THREE.Vector3());

  useFrame((_, dt) => {
    const mesh = ref.current;
    if (!mesh) return;
    const mat = mesh.material as ImageMat;
    // Screens face inward: the far wall reads clearly, and a screen fades out
    // as it swings round to the side and turns away.
    mesh.getWorldPosition(world.current);
    const facing = THREE.MathUtils.smoothstep(-world.current.z / RADIUS, -0.15, 0.55);
    mat.opacity = damp(mat.opacity, facing, 8, dt);
    mat.grayscale = damp(mat.grayscale, (1 - facing) * 0.7, 8, dt);
    mat.zoom = damp(mat.zoom, hover ? 1.12 : 1, 6, dt);
  });

  return (
    // drei Image is a WebGL plane, not an <img>; the canvas carries the label.
    // eslint-disable-next-line jsx-a11y/alt-text
    <Image
      ref={ref}
      url={texOf(project.image)}
      position={[Math.sin(angle) * RADIUS, 0, Math.cos(angle) * RADIUS]}
      rotation={[0, angle + Math.PI, 0]}
      scale={[W, H]}
      radius={0.07}
      transparent
      side={THREE.FrontSide}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
        document.body.dataset.cursor = "open";
      }}
      onPointerOut={() => {
        setHover(false);
        delete document.body.dataset.cursor;
      }}
      onClick={(e) => {
        e.stopPropagation();
        window.open(project.link, "_blank", "noopener,noreferrer");
      }}
    />
  );
}

function Ring({ progress, still }: { progress: MotionValue<number>; still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef(0);
  const projects = siteData.projects;

  useFrame((state, dt) => {
    const { camera, pointer, size } = state;
    // Phones: stand further back and look lower, so the ring sits above the headline.
    const narrow = size.width < size.height;
    const baseZ = narrow ? 17 : 9.6;
    const lookY = narrow ? -0.6 : 1.5;
    const g = group.current;
    if (!g) return;
    // The camera move uses the first two thirds of the pinned scroll.
    const p = Math.min(progress.get() / 0.65, 1);
    if (!still) spin.current += dt * 0.1;
    // Scroll turns the ring and dollies the camera in among the screens;
    // the pointer tilts the whole room a little.
    g.rotation.y = damp(g.rotation.y, spin.current + p * Math.PI * 0.75, 5, dt);
    g.rotation.x = damp(g.rotation.x, pointer.y * -0.06, 3, dt);
    g.rotation.z = damp(g.rotation.z, pointer.x * -0.03, 3, dt);
    camera.position.z = damp(camera.position.z, baseZ - p * (baseZ - 1.2), 5, dt);
    camera.position.y = damp(camera.position.y, 1.0 + p * 0.4, 5, dt);
    camera.lookAt(0, lookY + p * (1.5 - lookY), 0);
  });

  return (
    <group ref={group} position={[0, 1.75, 0]}>
      {projects.map((project, i) => (
        <Panel key={project.id} project={project} angle={(i / projects.length) * Math.PI * 2} />
      ))}
    </group>
  );
}

export default function Ring3D({ progress, still = false }: { progress: MotionValue<number>; still?: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.0, 9.6], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-label="Six recent websites on a turning ring. Click a panel to open that site."
      role="img"
    >
      <Suspense fallback={null}>
        <Ring progress={progress} still={still} />
      </Suspense>
    </Canvas>
  );
}
