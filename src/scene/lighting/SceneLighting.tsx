// 光照独立于几何与相机，便于后续时段、天气和室内灯光的连续联动。
import { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import type { DirectionalLight } from 'three';
import { lightingConfig as light } from '../config/lightingConfig';
import { palette } from '../config/palette';
import { sceneQuality } from '../config/sceneConfig';

export function SceneLighting({ cacheSunShadow }: { cacheSunShadow: boolean }) {
  const sun = useRef<DirectionalLight>(null);
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    if (!cacheSunShadow || !sun.current) return;
    // Reuse the room's shadow map while the gallery camera and small exhibits move.
    sun.current.shadow.needsUpdate = true;
    invalidate();
  }, [cacheSunShadow, invalidate]);

  return (
    <>
      <color attach="background" args={[palette.background]} />
      <ambientLight intensity={light.ambient} />
      <hemisphereLight args={[palette.cream, palette.hill, light.hemisphere]} />
      <directionalLight
        ref={sun}
        position={light.sun.position}
        intensity={light.sun.intensity}
        color={palette.amber}
        castShadow
        shadow-autoUpdate={!cacheSunShadow}
        shadow-mapSize={[sceneQuality.shadowMap, sceneQuality.shadowMap]}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={8}
        shadow-camera-bottom={-6}
        shadow-normalBias={0.04}
        shadow-bias={-0.0002}
      />
      <pointLight
        position={light.interior.position}
        intensity={light.interior.intensity}
        color={palette.amber}
        distance={light.interior.distance}
      />
    </>
  );
}
