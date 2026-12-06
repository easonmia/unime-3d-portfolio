// 真正的 WebGL 画布；不加载概念图、外部 HDRI、字体或其他远程图像。
import { useEffect, type RefObject } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { SceneLighting } from './lighting/SceneLighting';
import { roomCameraFov, sceneQuality } from './config/sceneConfig';
import { GalleryPlaqueProjection, GalleryProjection } from './camera/GalleryProjection';
import type { LibraryBookId } from './config/libraryBooks';
import type { HotspotId } from './interaction/hotspots';
import { CameraController, type CameraRequest } from './camera/CameraController';
import { cameraPose } from './camera/cameraPresets';
import { RoomScene } from './RoomScene';
import type { GalleryFrameId } from './config/galleryFrames';

function ContextMonitor({ onFailure }: { onFailure: () => void }) {
  const gl = useThree((state) => state.gl);
  useEffect(() => {
    const canvas = gl.domElement;
    function lost(event: Event) {
      event.preventDefault();
      onFailure();
    }
    canvas.addEventListener('webglcontextlost', lost);
    return () => canvas.removeEventListener('webglcontextlost', lost);
  }, [gl, onFailure]);
  return null;
}

interface Props {
  galleryPlaque: RefObject<HTMLSpanElement | null>;
  wall: boolean;
  exhibitHover: GalleryFrameId | null;
  onExhibitHover: (id: GalleryFrameId | null) => void;
  galleryPanel?: RefObject<HTMLDivElement | null>;
  reading?: boolean;
  readingBook?: LibraryBookId | null;
  book: LibraryBookId | null;
  hovered: HotspotId | null;
  request: CameraRequest;
  reducedMotion: boolean;
  onInspect: (id: HotspotId) => void;
  onHover: (id: HotspotId | null) => void;
  onFailure: () => void;
}
export default function RoomCanvas({
  book,
  galleryPanel,
  exhibitHover,
  onExhibitHover,
  galleryPlaque,
  wall,
  reading = false,
  readingBook = null,
  hovered,
  request,
  reducedMotion,
  onInspect,
  onHover,
  onFailure,
}: Props) {
  const initial = cameraPose('overview', 1.7);
  return (
    <Canvas
      shadows="percentage"
      frameloop="demand"
      dpr={sceneQuality.dpr}
      camera={{ position: initial.position, fov: roomCameraFov, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ touchAction: 'none' }}
    >
      <SceneLighting cacheSunShadow={!!galleryPanel} />
      <RoomScene
        // Projected HTML owns gallery input; a canvas pointer-out must not cancel its hover.
        interactive={!galleryPanel}
        reading={reading}
        readingBook={readingBook}
        book={book}
        hovered={hovered}
        reducedMotion={reducedMotion}
        exhibitHover={exhibitHover}
        onExhibitHover={onExhibitHover}
        onInspect={onInspect}
        onHover={onHover}
      />
      <CameraController request={request} reducedMotion={reducedMotion} locked={!!galleryPanel} />
      <GalleryPlaqueProjection plaque={galleryPlaque} />
      {galleryPanel && <GalleryProjection panel={galleryPanel} wall={wall} />}
      <ContextMonitor onFailure={onFailure} />
    </Canvas>
  );
}
