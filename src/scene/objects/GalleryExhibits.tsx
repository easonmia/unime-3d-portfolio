import { useFrame, useLoader, useThree } from '@react-three/fiber';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Group, MathUtils, SRGBColorSpace, TextureLoader } from 'three';
import { getProject, projectMediaUrl } from '../../data/projects';
import { exhibitPose, galleryFrames, type GalleryFrameId } from '../config/galleryFrames';
import { palette } from '../config/palette';
import { SceneBoundary } from '../SceneBoundary';

type Frame = (typeof galleryFrames)[number];

function Photograph({ src, width, height }: { src: string; width: number; height: number }) {
  const source = useLoader(TextureLoader, src);
  const texture = useMemo(() => {
    const image = source.image as HTMLImageElement;
    const scale = Math.max(width / image.width, height / image.height);
    const copy = source.clone();
    copy.colorSpace = SRGBColorSpace;
    copy.repeat.set(width / (image.width * scale), height / (image.height * scale));
    copy.offset.copy(copy.repeat).multiplyScalar(-0.5).addScalar(0.5);
    return copy;
  }, [source, width, height]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <mesh>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

function Exhibit({
  frame,
  hover,
  reducedMotion,
}: {
  frame: Frame;
  hover: GalleryFrameId | null;
  reducedMotion: boolean;
}) {
  const { id, base, width, height } = frame;
  const mesh = useRef<Group>(null);
  const project = getProject(id);
  const src = projectMediaUrl(project?.cover ?? project?.images[0].src);
  const initial = exhibitPose(id, null);
  const { scale: target, lift } = exhibitPose(id, hover);
  useFrame(({ invalidate }, delta) => {
    const group = mesh.current;
    if (!group) return;
    // A demand-driven canvas includes idle time in the first frame's delta.
    const step = Math.min(delta, 1 / 30);
    const next = reducedMotion ? target : MathUtils.damp(group.scale.x, target, 5, step);
    const depth = reducedMotion ? lift : MathUtils.damp(group.position.z, lift, 5, step);
    const moving = Math.abs(next - target) + Math.abs(depth - lift) > 0.001;
    group.scale.setScalar(moving ? next : target);
    group.position.z = moving ? depth : lift;
    if (moving) invalidate();
  });
  return (
    <group position={base} name="project-wall">
      <group name={id} ref={mesh} scale={initial.scale} position-z={initial.lift}>
        <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[width, height, 0.054]} />
          <meshStandardMaterial color={palette.oakDark} roughness={0.82} />
        </mesh>
        <mesh position={[0, height / 2, 0.028]}>
          <planeGeometry args={[width - 0.024, height - 0.024]} />
          <meshStandardMaterial color={palette.oakLight} />
        </mesh>
        <mesh position={[0, height / 2, 0.03]}>
          <planeGeometry args={[width - 0.044, height - 0.044]} />
          <meshStandardMaterial color={palette.cream} />
        </mesh>
        {src && (
          <group position={[0, (height + 0.072) / 2, 0.032]}>
            <SceneBoundary key={src} fallback={null}>
              <Suspense fallback={null}>
                <Photograph src={src} width={width - 0.092} height={height - 0.158} />
              </Suspense>
            </SceneBoundary>
          </group>
        )}
      </group>
    </group>
  );
}

export function GalleryExhibits({
  hover,
  reducedMotion,
}: {
  hover: GalleryFrameId | null;
  reducedMotion: boolean;
}) {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => invalidate(), [hover, reducedMotion, invalidate]);

  return galleryFrames.map((frame) => (
    <Exhibit key={frame.id} frame={frame} hover={hover} reducedMotion={reducedMotion} />
  ));
}
