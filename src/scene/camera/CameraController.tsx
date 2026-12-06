// 统一控制旋转、缩放和可打断的预设聚焦；相机不写入业务路由状态。
import { useEffect, useMemo, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import { CameraControls, CameraControlsImpl } from '@react-three/drei';
import { createCameraDriver, type CameraRequest } from './cameraCommands';
import { cameraPose } from './cameraPresets';
export type { CameraRequest } from './cameraCommands';

class RoomCameraControls extends CameraControlsImpl {
  override update(delta: number) {
    return super.update(Math.min(delta, 1 / 30));
  }
}

export function CameraController({
  request,
  reducedMotion,
  locked = false,
}: {
  request: CameraRequest;
  reducedMotion: boolean;
  locked?: boolean;
}) {
  const controls = useRef<CameraControlsImpl>(null);
  const apply = useMemo(() => createCameraDriver(), []);
  const aspect = useThree((state) => state.size.width / state.size.height);
  const overview = cameraPose('overview', aspect);
  const overviewDistance = Math.hypot(
    overview.position[0] - overview.target[0],
    overview.position[1] - overview.target[1],
    overview.position[2] - overview.target[2],
  );
  useEffect(() => {
    const current = controls.current;
    if (!current) return;
    apply(current, request, aspect, reducedMotion);
  }, [request, aspect, reducedMotion, apply]);
  return (
    <CameraControls
      impl={RoomCameraControls}
      ref={controls}
      makeDefault
      enabled={!locked}
      minDistance={0.8}
      maxDistance={Math.max(40, overviewDistance * 1.12)}
      minPolarAngle={0.12}
      maxPolarAngle={Math.PI / 2 - 0.025}
      smoothTime={reducedMotion ? 0.001 : 0.28}
      draggingSmoothTime={reducedMotion ? 0.001 : 0.06}
      mouseButtons={{
        left: CameraControlsImpl.ACTION.ROTATE,
        middle: CameraControlsImpl.ACTION.DOLLY,
        right: CameraControlsImpl.ACTION.TRUCK,
        wheel: CameraControlsImpl.ACTION.DOLLY,
      }}
      touches={{
        one: CameraControlsImpl.ACTION.TOUCH_ROTATE,
        two: CameraControlsImpl.ACTION.TOUCH_DOLLY_TRUCK,
        three: CameraControlsImpl.ACTION.NONE,
      }}
    />
  );
}
