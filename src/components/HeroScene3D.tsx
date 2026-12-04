"use no memo";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import type { Theme } from "../context/ThemeContext";

interface HeroScene3DProps {
  theme: Theme;
  antialias?: boolean;
  onContextError?: () => void;
}

interface Palette {
  coreColor: string;
  coreEmissive: string;
  wireColor: string;
  ringPrimary: string;
  ringSecondary: string;
  particleColor: string;
  sparkleColor: string;
  keyLight: string;
  rimLight: string;
}

const THEME_PALETTES: Record<Theme, Palette> = {
  dark: {
    coreColor: "#312E81",
    coreEmissive: "#22D3EE",
    wireColor: "#22D3EE",
    ringPrimary: "#818CF8",
    ringSecondary: "#A855F7",
    particleColor: "#67E8F9",
    sparkleColor: "#A5B4FC",
    keyLight: "#38BDF8",
    rimLight: "#A855F7",
  },
  light: {
    coreColor: "#6366F1",
    coreEmissive: "#0891B2",
    wireColor: "#4F46E5",
    ringPrimary: "#0891B2",
    ringSecondary: "#7C3AED",
    particleColor: "#4338CA",
    sparkleColor: "#0891B2",
    keyLight: "#4F46E5",
    rimLight: "#06B6D4",
  },
};

function seededUnit(index: number, salt: number): number {
  const n = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

function createSphericalCloud(count: number, minRadius: number, spread: number, saltOffset: number) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const theta = seededUnit(i, 1 + saltOffset) * Math.PI * 2;
    const phi = Math.acos(2 * seededUnit(i, 2 + saltOffset) - 1);
    const radius = minRadius + seededUnit(i, 3 + saltOffset) * spread;

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }
  return positions;
}

function NeuralVoiceMesh({ palette, isDark }: { palette: Palette; isDark: boolean }) {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const cloudRef = useRef<THREE.Points>(null);
  const accentCloudRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => createSphericalCloud(180, 2.0, 1.35, 0), []);
  const accentPositions = useMemo(() => createSphericalCloud(48, 2.1, 1.75, 10), []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const targetX = state.pointer.y * 0.28;
    const targetY = state.pointer.x * 0.38;

    if (rootRef.current) {
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetX, 0.05);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetY, 0.05);
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.28;
      coreRef.current.rotation.x = Math.sin(t * 0.45) * 0.16;
    }

    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.18;
      wireRef.current.rotation.z += delta * 0.1;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.24;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.2;
    }

    if (cloudRef.current) {
      cloudRef.current.rotation.y += delta * 0.08;
    }

    if (accentCloudRef.current) {
      accentCloudRef.current.rotation.y -= delta * 0.05;
      accentCloudRef.current.rotation.x = Math.sin(t * 0.3) * 0.08;
    }
  });

  return (
    <group ref={rootRef}>
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.55}>
        {/* Inner luminous geometric core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color={palette.coreColor}
            emissive={palette.coreEmissive}
            emissiveIntensity={isDark ? 0.45 : 0.22}
            roughness={0.22}
            metalness={0.78}
            transparent
            opacity={isDark ? 0.84 : 0.72}
          />
        </mesh>

        {/* Outer neural wireframe shell */}
        <mesh ref={wireRef} scale={1.34}>
          <icosahedronGeometry args={[1.05, 2]} />
          <meshBasicMaterial
            color={palette.wireColor}
            wireframe
            transparent
            opacity={isDark ? 0.36 : 0.32}
          />
        </mesh>

        {/* Orbital voice-signal rings */}
        <mesh ref={ringARef} rotation={[Math.PI / 3, 0.4, 0]}>
          <torusGeometry args={[1.85, 0.018, 16, 100]} />
          <meshBasicMaterial
            color={palette.ringPrimary}
            transparent
            opacity={isDark ? 0.65 : 0.55}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[-Math.PI / 3.2, -0.5, 0.4]}>
          <torusGeometry args={[2.12, 0.014, 16, 100]} />
          <meshBasicMaterial
            color={palette.ringSecondary}
            transparent
            opacity={isDark ? 0.52 : 0.44}
          />
        </mesh>
      </Float>

      {/* Orbiting node particle network */}
      <points ref={cloudRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={palette.particleColor}
          size={0.045}
          sizeAttenuation
          transparent
          depthWrite={false}
          opacity={isDark ? 0.85 : 0.75}
        />
      </points>

      {/* Secondary accent particles (driver-safe standard PointsMaterial) */}
      <points ref={accentCloudRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[accentPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={palette.sparkleColor}
          size={0.075}
          sizeAttenuation
          transparent
          depthWrite={false}
          opacity={isDark ? 0.6 : 0.48}
        />
      </points>
    </group>
  );
}

export default function HeroScene3D({
  theme,
  antialias = true,
  onContextError,
}: HeroScene3DProps) {
  const palette = THEME_PALETTES[theme];
  const isDark = theme === "dark";
  const canvasElRef = useRef<HTMLCanvasElement | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 5.6], fov: 44 }}
      dpr={[1, 1.5]}
      gl={{ antialias, alpha: true, powerPreference: "default" }}
      style={{ width: "100%", height: "100%" }}
      onCreated={({ gl }) => {
        const domEl = gl.domElement;
        if (canvasElRef.current === domEl) return;

        cleanupRef.current?.();
        canvasElRef.current = domEl;

        const handleContextLost = (event: Event) => {
          event.preventDefault();
          onContextError?.();
        };

        const handleContextCreationError = () => {
          onContextError?.();
        };

        domEl.addEventListener("webglcontextlost", handleContextLost);
        domEl.addEventListener("webglcontextcreationerror", handleContextCreationError);

        cleanupRef.current = () => {
          domEl.removeEventListener("webglcontextlost", handleContextLost);
          domEl.removeEventListener("webglcontextcreationerror", handleContextCreationError);
        };
      }}
    >
      <ambientLight intensity={isDark ? 0.65 : 1.15} />
      <directionalLight position={[4, 4, 5]} intensity={isDark ? 1.8 : 1.6} color={palette.keyLight} />
      <pointLight position={[-4, -3, -2]} intensity={isDark ? 2.4 : 1.4} color={palette.rimLight} />
      <NeuralVoiceMesh palette={palette} isDark={isDark} />
    </Canvas>
  );
}
