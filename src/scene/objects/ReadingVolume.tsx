import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { MathUtils, PerspectiveCamera, Quaternion, Vector3, type Object3D } from 'three';
import { createKit, disposeObjects } from '../model/kit';
import { readingPose } from '../interaction/readingPose';
import { libraryBook, type LibraryBookId } from '../config/libraryBooks';

// Expanded variant of the selected Sections volume. Only that source book is hidden during handoff.
export function ReadingVolume({
  active,
  category,
  source,
  reducedMotion,
}: {
  active: boolean;
  category: LibraryBookId;
  source: Object3D;
  reducedMotion: boolean;
}) {
  const volume = useMemo(() => {
    const k = createKit();
    const root = k.group('expanded-sections-volume');
    const color = libraryBook(category).color;
    k.box(root, 'reading-cover-left', [0.5, 1, 0.025], [-0.25, 0, -0.02], color);
    k.box(root, 'reading-cover-right', [0.5, 1, 0.025], [0.25, 0, -0.02], color);
    k.box(root, 'reading-pages-left', [0.478, 0.954, 0.047], [-0.245, 0, 0.016], 'cream');
    k.box(root, 'reading-pages-right', [0.478, 0.954, 0.047], [0.245, 0, 0.016], 'cream');
    k.box(root, 'reading-gutter', [0.012, 0.95, 0.04], [0, 0, 0.008], 'rug');
    for (let i = 0; i < 4; i++)
      k.box(
        root,
        'reading-page-edge',
        [0.965, 0.001, 0.038],
        [0, -0.478 + i * 0.003, 0.012],
        'rugLine',
        { shadow: false },
      );
    root.visible = false;
    return root;
  }, [category]);
  const progress = useRef(0);
  const sourceRef = useRef(source);
  const volumeRef = useRef(volume);
  const vectors = useMemo(() => ({ position: new Vector3(), rotation: new Quaternion() }), []);
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    invalidate();
  }, [active, reducedMotion, invalidate]);
  useEffect(
    () => () => {
      source.visible = true;
      disposeObjects([volume]);
    },
    [source, volume],
  );
  useFrame(({ camera }, delta) => {
    const source = sourceRef.current;
    const volume = volumeRef.current;
    if (!(camera instanceof PerspectiveCamera)) return;
    const target = active ? 1 : 0;
    progress.current = reducedMotion
      ? target
      : MathUtils.damp(progress.current, target, 9, Math.min(delta, 0.05));
    if (Math.abs(progress.current - target) < 0.001) progress.current = target;
    const p = progress.current;
    const visible = active || p > 0;
    source.visible = !visible;
    volume.visible = visible;
    if (!visible) return;
    source.updateWorldMatrix(true, false);
    source.getWorldPosition(vectors.position);
    source.getWorldQuaternion(vectors.rotation);
    const pose = readingPose(camera);
    volume.position.lerpVectors(vectors.position, pose.position, p);
    volume.quaternion.copy(vectors.rotation).slerp(camera.quaternion, p);
    volume.scale.set(MathUtils.lerp(0.18, pose.width, p), MathUtils.lerp(0.45, pose.height, p), 1);
    if (p !== target) invalidate();
  });
  return (
    <primitive
      object={volume}
      onPointerDown={(event: ThreeEvent<PointerEvent>) => event.stopPropagation()}
    />
  );
}
