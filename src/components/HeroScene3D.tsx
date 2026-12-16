"use no memo";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { AdditiveBlending, type Group } from "three";

// Connected rings in multiple orbital planes, drawn as one line-segment buffer.
function Strands({ onContextError }: { onContextError: () => void }) {
  const root = useRef<Group>(null);
  const gl = useThree(state => state.gl);
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", onContextError);
    return () => canvas.removeEventListener("webglcontextlost", onContextError);
  }, [gl, onContextError]);

  const vertices = useMemo(() => {
    const positions: number[] = [];
    for (let ring = 0; ring < 32; ring++) {
      const tilt = Math.floor(ring / 4) * 1.12 + ring * .012;
      for (let step = 0; step < 180; step++) {
        for (const offset of [0, 1]) {
          const angle = (step + offset) * Math.PI / 90;
          const radius = 1 + .065 * Math.cos(3 * angle + tilt + ring * .09);
          const x = radius * Math.cos(angle);
          const y = radius * Math.sin(angle);
          positions.push(x * Math.cos(tilt), y, x * Math.sin(tilt));
        }
      }
    }
    return new Float32Array(positions);
  }, []);

  useFrame((_, delta) => {
    if (!root.current) return;
    const dt = Math.min(delta, .04);
    root.current.rotation.y += dt * .13;
    root.current.rotation.z += dt * .07;
  });

  return (
    <Float speed={1.1} floatIntensity={.25} rotationIntensity={.4}>
      <group ref={root} rotation={[.2, 0, .8]}>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[vertices, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color="#91adff" transparent opacity={.125} blending={AdditiveBlending} depthWrite={false} />
        </lineSegments>
      </group>
    </Float>
  );
}

export default function HeroScene3D({ active, onContextError }: {
  active: boolean;
  onContextError: () => void;
}) {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 37 }} dpr={[1, 1.25]}
      gl={{ alpha: true, antialias: true }} frameloop={active ? "always" : "never"}>
      <Strands onContextError={onContextError} />
    </Canvas>
  );
}
