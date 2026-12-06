// 相机命令的可独立验证适配层：从显示状态重定向，每条动作只执行一次。
import type { CameraControlsImpl } from '@react-three/drei';
import { cameraPose, type CameraPresetId } from './cameraPresets';

export interface CameraRequest {
  id: CameraPresetId;
  sequence: number;
  command?: 'left' | 'right' | 'in' | 'out';
}
export function createCameraDriver() {
  let previous: { id: CameraPresetId; sequence: number; aspect: number } | null = null;
  return (
    current: CameraControlsImpl,
    request: CameraRequest,
    aspect: number,
    reducedMotion: boolean,
  ) => {
    const initialOverview =
      previous === null && request.id === 'overview' && request.sequence === 0;
    const animate = !reducedMotion && !initialOverview;
    const resized = previous !== null && previous.aspect !== aspect;
    const newCommand =
      previous === null || previous.sequence !== request.sequence || previous.id !== request.id;
    // setLookAt 会直接替换目标。stop() 会推到旧终点，不能用于平滑重定向。
    if (resized || (!request.command && newCommand)) {
      const pose = cameraPose(request.id, aspect);
      void current.setLookAt(...pose.position, ...pose.target, animate);
      // 完整环绕会累加方位角；先设置新终点再归一化，使镜头走最近方向，避免退绕旧圈数。
      current.normalizeRotations();
    } else if (newCommand && (request.command === 'left' || request.command === 'right')) {
      void current.rotate(request.command === 'left' ? -0.2 : 0.2, 0, animate);
    } else if (newCommand && (request.command === 'in' || request.command === 'out')) {
      void current.dolly(request.command === 'in' ? 1.1 : -1.1, animate);
    }
    previous = { id: request.id, sequence: request.sequence, aspect };
  };
}
