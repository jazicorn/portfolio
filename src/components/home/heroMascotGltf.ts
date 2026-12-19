import * as THREE from 'three';
import {
  HERO_STAGE_CONFIG,
  computeModelFitTransform,
  resolveMascotClipMap,
  type HeroMascotExpression,
  type ModelFitTransform,
} from '../../motion/heroStageMath';

export interface MascotAnimationBundle {
  readonly mixer: THREE.AnimationMixer;
  readonly actionsByExpression: Partial<Record<HeroMascotExpression, THREE.AnimationAction>>;
}

/**
 * Builds a Three.js `AnimationMixer` and looping actions mapped to canonical
 * Hero mascot expression slots (`rest`, `listening`, `dancing`, `mirror`).
 */
export function buildMascotAnimationActions(
  root: THREE.Object3D,
  clips: readonly THREE.AnimationClip[],
): MascotAnimationBundle {
  const mixer = new THREE.AnimationMixer(root);
  const clipMap = resolveMascotClipMap(clips.map((clip) => clip.name));
  const actionsByExpression: Partial<Record<HeroMascotExpression, THREE.AnimationAction>> = {};
  const entries = Object.entries(clipMap) as [HeroMascotExpression, string][];

  for (const [expression, clipName] of entries) {
    const clip = clips.find((candidate) => candidate.name === clipName);

    if (clip) {
      const action = mixer.clipAction(clip);
      action.setLoop(THREE.LoopRepeat, Number.POSITIVE_INFINITY);
      actionsByExpression[expression] = action;
    }
  }

  return { mixer, actionsByExpression };
}

/**
 * Smoothly crossfades a Three.js skeletal `AnimationAction` into the target expression clip.
 */
export function crossFadeToExpression(
  previousAction: THREE.AnimationAction | null,
  nextAction: THREE.AnimationAction | null,
): THREE.AnimationAction | null {
  if (!nextAction || nextAction === previousAction) {
    return previousAction;
  }

  nextAction.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play();

  if (previousAction) {
    previousAction.crossFadeTo(nextAction, HERO_STAGE_CONFIG.crossFadeDurationSec, false);
  }

  return nextAction;
}

/**
 * Computes uniform centering and scale so an imported `.glb` scene fits cleanly
 * inside the Home Hero stage frame.
 */
export function computeGltfFitTransform(scene: THREE.Object3D): ModelFitTransform {
  const box = new THREE.Box3().setFromObject(scene);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  return computeModelFitTransform(size, center);
}

/**
 * Disposes geometries, materials, and textures owned by a loaded `.glb` scene graph.
 */
export function disposeGltfSceneResources(root: THREE.Object3D): void {
  root.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) {
      return;
    }

    node.geometry.dispose();
    const materials = Array.isArray(node.material) ? node.material : [node.material];

    for (const material of materials) {
      disposeMaterialTextures(material);
      material.dispose();
    }
  });
}

function disposeMaterialTextures(material: THREE.Material): void {
  for (const value of Object.values(material)) {
    if (value instanceof THREE.Texture) {
      value.dispose();
    }
  }
}
