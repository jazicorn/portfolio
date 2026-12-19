import { Canvas, useFrame, type RootState } from '@react-three/fiber';
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import * as THREE from 'three';
import { SITE_ASSETS } from '../../config/site';
import {
  HERO_STAGE_CONFIG,
  computeBreathOffset,
  computeTargetTilt,
  dampValue,
  normalizePointerToStage,
  type StagePointerVector,
} from '../../motion/heroStageMath';
import {
  HERO_MASCOT_FRAGMENT_SHADER,
  HERO_MASCOT_VERTEX_SHADER,
  HERO_SHADER_PALETTE,
} from './heroMascotShader';
import styles from './HeroMascotStage.module.css';

export interface HeroMascotStageProps {
  readonly isPlaying: boolean;
  readonly pointerX: number;
  readonly pointerY: number;
  readonly staticFallback: ReactNode;
  readonly onError: () => void;
}

/**
 * Lazy-loaded WebGL 2 hero stage rendering the Option B vinyl mascot through
 * a pointer-reactive GLSL iridescence & aperture shader inside React Three Fiber.
 */
export function HeroMascotStage({
  isPlaying,
  pointerX,
  pointerY,
  staticFallback,
  onError,
}: HeroMascotStageProps) {
  const texture = useMascotTexture(SITE_ASSETS.mascotStandingHero, onError);
  const canvasElementRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<StagePointerVector>({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    pointerRef.current = normalizePointerToStage(
      pointerX,
      pointerY,
      window.innerWidth,
      window.innerHeight,
    );
  }, [pointerX, pointerY]);

  useEffect(() => {
    const canvas = canvasElementRef.current;

    if (!canvas) {
      return;
    }

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      onError();
    };

    canvas.addEventListener('webglcontextlost', handleContextLost, false);

    return () => {
      canvas.removeEventListener('webglcontextlost', handleContextLost, false);
    };
  }, [texture, onError]);

  const handleCreated = useCallback((state: RootState) => {
    canvasElementRef.current = state.gl.domElement;
  }, []);

  if (!texture) {
    return <>{staticFallback}</>;
  }

  return (
    <div className={styles.canvasWrap}>
      <Canvas
        camera={{
          fov: HERO_STAGE_CONFIG.cameraFovDeg,
          position: [0, 0, HERO_STAGE_CONFIG.cameraDistance],
        }}
        dpr={HERO_STAGE_CONFIG.dprRange}
        frameloop={isPlaying ? 'always' : 'demand'}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        onCreated={handleCreated}
      >
        <MascotShaderPlane isPlaying={isPlaying} pointerRef={pointerRef} texture={texture} />
      </Canvas>
    </div>
  );
}

export default HeroMascotStage;

interface MascotShaderPlaneProps {
  readonly isPlaying: boolean;
  readonly pointerRef: { readonly current: StagePointerVector };
  readonly texture: THREE.Texture;
}

function MascotShaderPlane({ isPlaying, pointerRef, texture }: MascotShaderPlaneProps) {
  const meshRef = useRef<THREE.Mesh | null>(null);
  const elapsedRef = useRef(0);
  const smoothedPointerRef = useRef({ x: 0, y: 0 });

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        vertexShader: HERO_MASCOT_VERTEX_SHADER,
        fragmentShader: HERO_MASCOT_FRAGMENT_SHADER,
        uniforms: {
          uTexture: { value: texture },
          uTime: { value: 0 },
          uPointer: { value: new THREE.Vector2(0, 0) },
          uSakura: { value: new THREE.Color(...HERO_SHADER_PALETTE.sakura) },
          uSky: { value: new THREE.Color(...HERO_SHADER_PALETTE.sky) },
          uLilac: { value: new THREE.Color(...HERO_SHADER_PALETTE.lilac) },
        },
      }),
    [texture],
  );

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  useFrame((_, delta) => {
    if (!isPlaying) {
      return;
    }

    const safeDelta = Math.min(HERO_STAGE_CONFIG.maxDeltaSec, Math.max(0, delta));
    elapsedRef.current += safeDelta;

    const targetPointer = pointerRef.current;
    smoothedPointerRef.current.x = dampValue(
      smoothedPointerRef.current.x,
      targetPointer.x,
      HERO_STAGE_CONFIG.pointerDampLambda,
      safeDelta,
    );
    smoothedPointerRef.current.y = dampValue(
      smoothedPointerRef.current.y,
      targetPointer.y,
      HERO_STAGE_CONFIG.pointerDampLambda,
      safeDelta,
    );

    const timeUniform = material.uniforms.uTime;
    const pointerUniform = material.uniforms.uPointer;

    if (timeUniform) {
      timeUniform.value = elapsedRef.current;
    }

    if (pointerUniform && pointerUniform.value instanceof THREE.Vector2) {
      pointerUniform.value.set(smoothedPointerRef.current.x, smoothedPointerRef.current.y);
    }

    const mesh = meshRef.current;

    if (!mesh) {
      return;
    }

    const targetTilt = computeTargetTilt(smoothedPointerRef.current);
    mesh.rotation.x = dampValue(
      mesh.rotation.x,
      targetTilt.rotationX,
      HERO_STAGE_CONFIG.tiltDampLambda,
      safeDelta,
    );
    mesh.rotation.y = dampValue(
      mesh.rotation.y,
      targetTilt.rotationY,
      HERO_STAGE_CONFIG.tiltDampLambda,
      safeDelta,
    );
    mesh.position.y = computeBreathOffset(elapsedRef.current);
  });

  return (
    <mesh material={material} ref={meshRef}>
      <planeGeometry
        args={[
          HERO_STAGE_CONFIG.planeSize,
          HERO_STAGE_CONFIG.planeSize,
          HERO_STAGE_CONFIG.planeSegments,
          HERO_STAGE_CONFIG.planeSegments,
        ]}
      />
    </mesh>
  );
}

function useMascotTexture(src: string, onError: () => void): THREE.Texture | null {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let isDisposed = false;
    let loadedTexture: THREE.Texture | null = null;
    const loader = new THREE.TextureLoader();

    loader.load(
      src,
      (nextTexture) => {
        if (isDisposed) {
          nextTexture.dispose();
          return;
        }

        nextTexture.colorSpace = THREE.SRGBColorSpace;
        nextTexture.anisotropy = 4;
        loadedTexture = nextTexture;
        setTexture(nextTexture);
      },
      undefined,
      (error) => {
        if (!isDisposed) {
          console.error(
            'Failed to load Hero WebGL mascot texture; falling back to static image.',
            error,
          );
          onError();
        }
      },
    );

    return () => {
      isDisposed = true;
      loadedTexture?.dispose();
    };
  }, [src, onError]);

  return texture;
}
