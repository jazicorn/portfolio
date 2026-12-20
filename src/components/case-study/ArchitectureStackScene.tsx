import { Edges, OrbitControls } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import { Group, MathUtils } from 'three';
import { computeArchitectureStackLayout, type ArchitectureSlabPose } from '../../lib/threeStages';
import { STUDIO_COLORS, STUDIO_DPR, STUDIO_GL_OPTIONS } from '../three/studioConfig';
import { StudioLighting } from '../three/StudioLighting';

export interface ArchitectureStackSceneProps {
  readonly stageCount: number;
  readonly activeIndex: number;
  readonly isPlaying: boolean;
  readonly onSelectIndex: (index: number) => void;
}

const SLAB_DIMENSIONS: [number, number, number] = [2.65, 0.14, 1.85];

/**
 * Lazy-loaded isometric 3D layer stack for CaseStudyArchitecture,
 * separating and highlighting the active architecture layer in brushed chrome.
 */
export default function ArchitectureStackScene({
  stageCount,
  activeIndex,
  isPlaying,
  onSelectIndex,
}: ArchitectureStackSceneProps) {
  const poses = computeArchitectureStackLayout(stageCount, activeIndex);

  useEffect(() => {
    return () => {
      document.body.style.cursor = '';
    };
  }, []);

  return (
    <Canvas
      camera={{ fov: 30, position: [4.3, 3.2, 4.5] }}
      dpr={STUDIO_DPR}
      frameloop={isPlaying ? 'always' : 'demand'}
      gl={STUDIO_GL_OPTIONS}
    >
      <StudioLighting intensity={0.95} />
      <StackGroup isPlaying={isPlaying} onSelectIndex={onSelectIndex} poses={poses} />
      <OrbitControls
        dampingFactor={0.07}
        enableDamping
        enablePan={false}
        enableZoom={false}
        maxPolarAngle={Math.PI / 2.15}
        minPolarAngle={Math.PI / 4.2}
      />
    </Canvas>
  );
}

interface StackGroupProps {
  readonly poses: readonly ArchitectureSlabPose[];
  readonly isPlaying: boolean;
  readonly onSelectIndex: (index: number) => void;
}

function StackGroup({ poses, isPlaying, onSelectIndex }: StackGroupProps) {
  const rootRef = useRef<Group | null>(null);

  useFrame((state, delta) => {
    if (!isPlaying || !rootRef.current) {
      return;
    }

    const clampedDelta = Math.min(delta, 0.05);
    rootRef.current.rotation.y += clampedDelta * 0.09;
    rootRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.85) * 0.04;
  });

  return (
    <group ref={rootRef}>
      {poses.map((pose) => (
        <ArchitectureSlab
          isPlaying={isPlaying}
          key={pose.index}
          onSelect={() => onSelectIndex(pose.index)}
          pose={pose}
        />
      ))}
    </group>
  );
}

interface ArchitectureSlabProps {
  readonly pose: ArchitectureSlabPose;
  readonly isPlaying: boolean;
  readonly onSelect: () => void;
}

function ArchitectureSlab({ pose, isPlaying, onSelect }: ArchitectureSlabProps) {
  const slabRef = useRef<Group | null>(null);

  useFrame(() => {
    if (!slabRef.current) {
      return;
    }

    const lerpRate = isPlaying ? 0.14 : 1;
    slabRef.current.position.y = MathUtils.lerp(slabRef.current.position.y, pose.y, lerpRate);
    slabRef.current.position.z = MathUtils.lerp(slabRef.current.position.z, pose.z, lerpRate);
    const nextScale = MathUtils.lerp(slabRef.current.scale.x, pose.scale, lerpRate);
    slabRef.current.scale.set(nextScale, 1, nextScale);
  });

  return (
    <group
      onClick={(event) => {
        event.stopPropagation();
        onSelect();
      }}
      onPointerOut={() => {
        document.body.style.cursor = '';
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      position={[0, pose.y, pose.z]}
      ref={slabRef}
    >
      <mesh>
        <boxGeometry args={SLAB_DIMENSIONS} />
        {pose.isActive ? (
          <meshStandardMaterial
            color={STUDIO_COLORS.chrome}
            envMapIntensity={1.55}
            metalness={0.9}
            roughness={0.18}
          />
        ) : (
          <meshStandardMaterial
            color={STUDIO_COLORS.slateSlab}
            envMapIntensity={0.65}
            metalness={0.42}
            roughness={0.46}
          />
        )}
        <Edges
          color={pose.isActive ? STUDIO_COLORS.signalSakura : STUDIO_COLORS.wireMuted}
          scale={1.003}
          threshold={15}
        />
      </mesh>

      {pose.isActive ? (
        <mesh position={[1.18, 0.1, 0.78]}>
          <boxGeometry args={[0.09, 0.04, 0.09]} />
          <meshBasicMaterial color={STUDIO_COLORS.signalSakura} />
        </mesh>
      ) : null}
    </group>
  );
}
