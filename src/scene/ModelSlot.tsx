// 本地 GLB 可按对象逐个替换；不存在/加载失败时保持原几何和对象 ID。
import { Suspense, useMemo } from 'react';
import { useLoader } from '@react-three/fiber';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import type { Group } from 'three';
import { SceneBoundary } from './SceneBoundary';

function GltfObject({ url, fallback }: { url: string; fallback: Group }) {
  const gltf = useLoader(GLTFLoader, url);
  const instance = useMemo(() => gltf.scene.clone(true), [gltf.scene]);
  return (
    <group
      name={fallback.name}
      position={fallback.position}
      rotation={fallback.rotation}
      scale={fallback.scale}
    >
      <primitive object={instance} />
    </group>
  );
}
export function ModelSlot({ object, url }: { object: Group; url?: string }) {
  const fallback = <primitive object={object} />;
  if (!url) return fallback;
  return (
    <SceneBoundary key={url} fallback={fallback}>
      <Suspense fallback={fallback}>
        <GltfObject url={url} fallback={object} />
      </Suspense>
    </SceneBoundary>
  );
}
