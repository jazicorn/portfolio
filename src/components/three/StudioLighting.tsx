import { Environment, Lightformer } from '@react-three/drei';
import { STUDIO_COLORS } from './studioConfig';

export interface StudioLightingProps {
  readonly intensity?: number;
}

/**
 * Procedural chrome studio lighting rig using zero external HDRI fetches.
 * Combines monochrome overhead softboxes with whisper Cool Sakura and Powder Sky
 * rim reflections matching the Jazicorn palette.
 */
export function StudioLighting({ intensity = 1 }: StudioLightingProps) {
  return (
    <>
      <ambientLight intensity={0.28 * intensity} />
      <directionalLight
        color={STUDIO_COLORS.chromeBright}
        intensity={1.35 * intensity}
        position={[4, 6, 5]}
      />
      <directionalLight
        color={STUDIO_COLORS.rimSakura}
        intensity={0.55 * intensity}
        position={[-5, 2, 3]}
      />
      <directionalLight
        color={STUDIO_COLORS.rimSky}
        intensity={0.5 * intensity}
        position={[4, -3, -4]}
      />

      <Environment resolution={256}>
        <Lightformer
          color={STUDIO_COLORS.chromeBright}
          form="rect"
          intensity={3.2 * intensity}
          position={[0, 5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 3, 1]}
        />
        <Lightformer
          color={STUDIO_COLORS.rimSakura}
          form="rect"
          intensity={1.9 * intensity}
          position={[-5, 1, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[5, 4, 1]}
        />
        <Lightformer
          color={STUDIO_COLORS.rimSky}
          form="rect"
          intensity={1.9 * intensity}
          position={[5, -1, 2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[5, 4, 1]}
        />
        <Lightformer
          color={STUDIO_COLORS.chromeBright}
          form="ring"
          intensity={1.5 * intensity}
          position={[0, 0, -5]}
          scale={5}
        />
      </Environment>
    </>
  );
}
