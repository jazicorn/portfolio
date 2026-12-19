import { Canvas, useFrame, useThree, type RootState } from '@react-three/fiber';
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import {
  HERO_STAGE_CONFIG,
  computeTargetTilt,
  dampValue,
  normalizePointerToStage,
  resolveActiveSequenceStep,
  type StagePointerVector,
} from '../../motion/heroStageMath';
import {
  buildMascotAnimationActions,
  computeGltfFitTransform,
  crossFadeToExpression,
  disposeGltfSceneResources,
} from './heroMascotGltf';
import styles from './HeroMascotStage.module.css';

const BASE_STANCE_YAW_RAD = -0.32;

const STUDIO_LIGHT_COLORS = {
  ambient: '#ffffff',
  key: '#ffffff',
  rimSakura: '#f5cbe9',
  rimSky: '#bbd8f2',
} as const;

export interface HeroMascotStageProps {
  readonly modelUrl: string;
  readonly isPlaying: boolean;
  readonly pointerX: number;
  readonly pointerY: number;
  readonly staticFallback: ReactNode;
  readonly onError: () => void;
}

/**
 * Lazy-loaded React Three Fiber `.glb` stage rendering the rigged Option B mascot
 * with skeletal `AnimationMixer` crossfades (`rest -> listening -> rest -> dancing
 * -> rest -> mirror`), neutral vinyl studio lighting, and grounded pointer reaction.
 */
export function HeroMascotStage({
  modelUrl,
  isPlaying,
  pointerX,
  pointerY,
  staticFallback,
  onError,
}: HeroMascotStageProps) {
  const gltf = useMascotGltf(modelUrl, onError);
  const [canvasElement, setCanvasElement] = useState<HTMLCanvasElement | null>(null);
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
    if (!canvasElement) {
      return;
    }

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      onError();
    };

    canvasElement.addEventListener('webglcontextlost', handleContextLost, false);

    return () => {
      canvasElement.removeEventListener('webglcontextlost', handleContextLost, false);
    };
  }, [canvasElement, onError]);

  const handleCreated = useCallback((state: RootState) => {
    setCanvasElement(state.gl.domElement);
  }, []);

  if (!gltf) {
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
        <StudioEnvironment />
        <ambientLight color={STUDIO_LIGHT_COLORS.ambient} intensity={0.95} />
        <directionalLight color={STUDIO_LIGHT_COLORS.key} intensity={1.35} position={[3, 5, 4]} />
        <directionalLight
          color={STUDIO_LIGHT_COLORS.rimSakura}
          intensity={0.55}
          position={[-3.5, 2.5, -2]}
        />
        <directionalLight
          color={STUDIO_LIGHT_COLORS.rimSky}
          intensity={0.45}
          position={[3.5, 1.5, -2.5]}
        />
        <RiggedMascotScene gltf={gltf} isPlaying={isPlaying} pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
}

export default HeroMascotStage;

function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const roomEnvironment = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnvironment, 0.04);

    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.85;

    return () => {
      scene.environment = null;
      envTarget.dispose();
      roomEnvironment.dispose();
      pmremGenerator.dispose();
    };
  }, [gl, scene]);

  return null;
}

interface RiggedMascotSceneProps {
  readonly gltf: GLTF;
  readonly isPlaying: boolean;
  readonly pointerRef: { readonly current: StagePointerVector };
}

function RiggedMascotScene({ gltf, isPlaying, pointerRef }: RiggedMascotSceneProps) {
  const pivotRef = useRef<THREE.Group | null>(null);
  const elapsedRef = useRef(0);
  const activeStepRef = useRef(-1);
  const activeActionRef = useRef<THREE.AnimationAction | null>(null);
  const smoothedPointerRef = useRef({ x: 0, y: 0 });

  const fit = useMemo(() => computeGltfFitTransform(gltf.scene), [gltf.scene]);

  const { mixer, actionsByExpression } = useMemo(
    () => buildMascotAnimationActions(gltf.scene, gltf.animations),
    [gltf.scene, gltf.animations],
  );

  useEffect(() => {
    const initialAction = actionsByExpression.rest ?? Object.values(actionsByExpression)[0] ?? null;

    if (initialAction) {
      initialAction.reset().play();
      activeActionRef.current = initialAction;
      activeStepRef.current = 0;
    }

    return () => {
      mixer.stopAllAction();
      mixer.uncacheRoot(gltf.scene);
      activeActionRef.current = null;
      activeStepRef.current = -1;
    };
  }, [gltf.scene, mixer, actionsByExpression]);

  useFrame((_, delta) => {
    if (!isPlaying) {
      return;
    }

    const safeDelta = Math.min(HERO_STAGE_CONFIG.maxDeltaSec, Math.max(0, delta));
    elapsedRef.current += safeDelta;

    const nextStep = resolveActiveSequenceStep(elapsedRef.current);

    if (nextStep.stepIndex !== activeStepRef.current) {
      activeStepRef.current = nextStep.stepIndex;
      activeActionRef.current = crossFadeToExpression(
        activeActionRef.current,
        actionsByExpression[nextStep.expression] ?? actionsByExpression.rest ?? null,
      );
    }

    mixer.update(safeDelta);

    const pivot = pivotRef.current;

    if (!pivot) {
      return;
    }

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

    const targetTilt = computeTargetTilt(smoothedPointerRef.current);
    pivot.rotation.x = dampValue(
      pivot.rotation.x,
      targetTilt.rotationX,
      HERO_STAGE_CONFIG.tiltDampLambda,
      safeDelta,
    );
    pivot.rotation.y = dampValue(
      pivot.rotation.y,
      BASE_STANCE_YAW_RAD + targetTilt.rotationY,
      HERO_STAGE_CONFIG.tiltDampLambda,
      safeDelta,
    );
  });

  return (
    <group ref={pivotRef} rotation={[0, BASE_STANCE_YAW_RAD, 0]}>
      <group
        position={[fit.offset.x, fit.offset.y, fit.offset.z]}
        scale={[fit.scale, fit.scale, fit.scale]}
      >
        <primitive object={gltf.scene} />
      </group>
    </group>
  );
}

function useMascotGltf(modelUrl: string, onError: () => void): GLTF | null {
  const [gltf, setGltf] = useState<GLTF | null>(null);

  useEffect(() => {
    let isDisposed = false;
    let loadedGltf: GLTF | null = null;
    const loader = new GLTFLoader();

    loader.load(
      modelUrl,
      (nextGltf) => {
        if (isDisposed) {
          disposeGltfSceneResources(nextGltf.scene);
          return;
        }

        loadedGltf = nextGltf;
        setGltf(nextGltf);
      },
      undefined,
      (error) => {
        if (!isDisposed) {
          console.error(`Failed to load Hero mascot .glb (${modelUrl}); falling back.`, error);
          onError();
        }
      },
    );

    return () => {
      isDisposed = true;
      if (loadedGltf) {
        disposeGltfSceneResources(loadedGltf.scene);
      }
    };
  }, [modelUrl, onError]);

  return gltf;
}
