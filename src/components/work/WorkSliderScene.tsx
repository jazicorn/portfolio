import { Edges } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { Group, MathUtils } from 'three';
import { computeRibbonSlidePose, type RibbonSlidePose } from '../../lib/threeStages';
import { STUDIO_COLORS, STUDIO_DPR, STUDIO_GL_OPTIONS } from '../three/studioConfig';
import { StudioLighting } from '../three/StudioLighting';

export interface WorkSliderSceneProps {
  readonly slideCount: number;
  readonly activeIndex: number;
  readonly dragOffset: number;
  readonly isPlaying: boolean;
  readonly onSelectIndex: (index: number) => void;
}

const PLATE_DIMENSIONS: [number, number, number] = [2.15, 1.38, 0.08];
const RELIEF_BAR_Y_OFFSETS: readonly number[] = [-0.28, -0.09, 0.1, 0.29];

/**
 * Lazy-loaded 3D curved exhibition ribbon for WorkArchiveSlider with
 * velocity-responsive tilt, brushed-chrome frame bevels, and click selection.
 */
export default function WorkSliderScene({
  slideCount,
  activeIndex,
  dragOffset,
  isPlaying,
  onSelectIndex,
}: WorkSliderSceneProps) {
  const poses = Array.from({ length: slideCount }, (_, index) =>
    computeRibbonSlidePose(index, activeIndex, slideCount, dragOffset),
  );

  return (
    <Canvas
      camera={{ fov: 36, position: [0, 0.12, 4.6] }}
      dpr={STUDIO_DPR}
      frameloop={isPlaying ? 'always' : 'demand'}
      gl={STUDIO_GL_OPTIONS}
    >
      <StudioLighting intensity={0.9} />
      <group>
        {poses.map((pose) =>
          pose.isVisible ? (
            <ExhibitionPlate
              isActive={pose.index === activeIndex}
              isPlaying={isPlaying}
              key={pose.index}
              onSelect={() => onSelectIndex(pose.index)}
              pose={pose}
            />
          ) : null,
        )}
      </group>
    </Canvas>
  );
}

interface ExhibitionPlateProps {
  readonly pose: RibbonSlidePose;
  readonly isActive: boolean;
  readonly isPlaying: boolean;
  readonly onSelect: () => void;
}

function ExhibitionPlate({ pose, isActive, isPlaying, onSelect }: ExhibitionPlateProps) {
  const groupRef = useRef<Group | null>(null);

  useFrame((state) => {
    if (!groupRef.current) {
      return;
    }

    const lerpRate = isPlaying ? 0.14 : 1;
    const subtleFloat = isActive && isPlaying ? Math.sin(state.clock.elapsedTime * 1.1) * 0.035 : 0;

    groupRef.current.position.x = MathUtils.lerp(groupRef.current.position.x, pose.x, lerpRate);
    groupRef.current.position.y = MathUtils.lerp(
      groupRef.current.position.y,
      pose.y + subtleFloat,
      lerpRate,
    );
    groupRef.current.position.z = MathUtils.lerp(groupRef.current.position.z, pose.z, lerpRate);
    groupRef.current.rotation.y = MathUtils.lerp(
      groupRef.current.rotation.y,
      pose.rotationY,
      lerpRate,
    );

    const nextScale = MathUtils.lerp(groupRef.current.scale.x, pose.scale, lerpRate);
    groupRef.current.scale.setScalar(nextScale);
  });

  return (
    <group
      onClick={(event) => {
        if (!isActive) {
          event.stopPropagation();
          onSelect();
        }
      }}
      position={[pose.x, pose.y, pose.z]}
      ref={groupRef}
      rotation={[0, pose.rotationY, 0]}
      scale={pose.scale}
    >
      <mesh>
        <boxGeometry args={PLATE_DIMENSIONS} />
        <meshStandardMaterial
          color={isActive ? STUDIO_COLORS.slateSlab : STUDIO_COLORS.obsidianElevated}
          envMapIntensity={isActive ? 1.25 : 0.6}
          metalness={isActive ? 0.68 : 0.42}
          opacity={pose.opacity}
          roughness={isActive ? 0.28 : 0.55}
          transparent
        />
        <Edges
          color={isActive ? STUDIO_COLORS.chrome : STUDIO_COLORS.wireMuted}
          scale={1.004}
          threshold={15}
        />
      </mesh>

      {RELIEF_BAR_Y_OFFSETS.map((yOffset, barIndex) => {
        const barWidth = 1.48 - ((pose.index + barIndex) % 3) * 0.24;

        return (
          <mesh key={yOffset} position={[0, yOffset, 0.055]}>
            <boxGeometry args={[barWidth, 0.018, 0.014]} />
            <meshStandardMaterial
              color={
                isActive && barIndex === 0 ? STUDIO_COLORS.signalSakura : STUDIO_COLORS.chromeBright
              }
              envMapIntensity={1.4}
              metalness={0.92}
              opacity={pose.opacity * (isActive ? 0.85 : 0.35)}
              roughness={0.2}
              transparent
            />
          </mesh>
        );
      })}
    </group>
  );
}
