import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { ExtrudeGeometry, Group, MathUtils, Shape } from 'three';
import { computeAstroidContourPoints } from '../../lib/threeStages';
import { STUDIO_COLORS, STUDIO_DPR, STUDIO_GL_OPTIONS } from '../three/studioConfig';
import { StudioLighting } from '../three/StudioLighting';

export interface ManifestoChromeSceneProps {
  readonly isPlaying: boolean;
  readonly pointerX: number;
  readonly pointerY: number;
}

const ASTROID_RADIUS = 1.08;
const ASTROID_SEGMENTS = 72;
const EXTRUDE_SETTINGS = {
  depth: 0.22,
  bevelEnabled: true,
  bevelThickness: 0.08,
  bevelSize: 0.06,
  bevelSegments: 5,
  curveSegments: 24,
} as const;

/**
 * Lazy-loaded brushed-chrome 4-point Astroid Star sculpture and precision
 * hairline aperture ring for the obsidian Home Manifesto section.
 */
export default function ManifestoChromeScene({
  isPlaying,
  pointerX,
  pointerY,
}: ManifestoChromeSceneProps) {
  return (
    <Canvas
      camera={{ fov: 34, position: [0, 0, 4.35] }}
      dpr={STUDIO_DPR}
      frameloop={isPlaying ? 'always' : 'never'}
      gl={STUDIO_GL_OPTIONS}
    >
      <StudioLighting intensity={1.05} />
      <AstroidSculpture isPlaying={isPlaying} pointerX={pointerX} pointerY={pointerY} />
    </Canvas>
  );
}

interface AstroidSculptureProps {
  readonly isPlaying: boolean;
  readonly pointerX: number;
  readonly pointerY: number;
}

function AstroidSculpture({ isPlaying, pointerX, pointerY }: AstroidSculptureProps) {
  const groupRef = useRef<Group | null>(null);
  const ringRef = useRef<Group | null>(null);
  const spinRef = useRef(0);

  const geometry = useMemo(() => {
    const contour = computeAstroidContourPoints(ASTROID_SEGMENTS, ASTROID_RADIUS);
    const shape = new Shape();

    contour.forEach((point, index) => {
      if (index === 0) {
        shape.moveTo(point.x, point.y);
      } else {
        shape.lineTo(point.x, point.y);
      }
    });
    shape.closePath();

    const extruded = new ExtrudeGeometry(shape, EXTRUDE_SETTINGS);
    extruded.center();
    return extruded;
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_, delta) => {
    if (!isPlaying) {
      return;
    }

    const clampedDelta = Math.min(delta, 0.05);
    spinRef.current += clampedDelta * 0.42;

    if (groupRef.current) {
      const targetRotX = pointerY * 0.34;
      const targetRotY = spinRef.current + pointerX * 0.45;
      groupRef.current.rotation.x = MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.08);
      groupRef.current.rotation.y = MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.12);
    }

    if (ringRef.current) {
      ringRef.current.rotation.z -= clampedDelta * 0.18;
      ringRef.current.rotation.x = MathUtils.lerp(
        ringRef.current.rotation.x,
        0.55 - pointerY * 0.25,
        0.08,
      );
    }
  });

  return (
    <group>
      <group ref={groupRef}>
        <mesh geometry={geometry}>
          <meshStandardMaterial
            color={STUDIO_COLORS.chrome}
            envMapIntensity={1.6}
            metalness={0.96}
            roughness={0.14}
          />
        </mesh>
      </group>

      <group ref={ringRef} rotation={[0.55, 0.25, 0]}>
        <mesh>
          <torusGeometry args={[1.38, 0.012, 16, 96]} />
          <meshStandardMaterial
            color={STUDIO_COLORS.chromeBright}
            envMapIntensity={1.4}
            metalness={0.9}
            roughness={0.22}
          />
        </mesh>
      </group>
    </group>
  );
}
