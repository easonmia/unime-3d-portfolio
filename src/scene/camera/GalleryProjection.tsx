import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MathUtils, Matrix4, Vector3 } from 'three';
import { cameraPose } from './cameraPresets';
import { galleryFrames, type GalleryFrameId } from '../config/galleryFrames';
import { gallerySurface, placements } from '../config/sceneConfig';

// Project the real board aperture into the separate, readable HTML layer.
// The conservative inscribed rectangle stays clear of the wood border under perspective.
const [x, y, z] = placements['project-wall'];
const corners = (
  [
    [-1, 1],
    [1, 1],
    [-1, -1],
    [1, -1],
  ] as const
).map(
  ([sx, sy]) =>
    new Vector3(
      x + (sx * gallerySurface.width) / 2,
      y + (sy * gallerySurface.height) / 2,
      z + gallerySurface.depth,
    ),
);

const frameCorners = new Map<GalleryFrameId, readonly [Vector3, Vector3]>(
  galleryFrames.map(({ id, base: [fx, fy, fz], hitWidth, hitHeight }) => [
    id,
    [
      new Vector3(fx - hitWidth / 2, fy + hitHeight, fz + 0.032),
      new Vector3(fx + hitWidth / 2, fy, fz + 0.032),
    ],
  ]),
);

function setProjectedPixels(element: HTMLElement, property: string, pixels: number) {
  // Camera damping can still change the matrix by sub-pixel amounts after settling.
  const value = `${pixels.toFixed(2)}px`;
  if (element.style.getPropertyValue(property) !== value) {
    element.style.setProperty(property, value);
  }
}

export function GalleryProjection({
  panel,
  wall,
}: {
  panel: RefObject<HTMLDivElement | null>;
  wall: boolean;
}) {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => invalidate(), [invalidate, wall]);
  const { projected, position, start, end } = useMemo(
    () => ({
      projected: [new Vector3(), new Vector3(), new Vector3(), new Vector3()] as const,
      position: new Vector3(),
      start: new Vector3(),
      end: new Vector3(),
    }),
    [],
  );
  const lastProjection = useRef({
    element: null as HTMLDivElement | null,
    cameraMatrix: new Matrix4(),
    projectionMatrix: new Matrix4(),
    width: 0,
    height: 0,
    wall: false,
  });
  useFrame(({ camera, size }) => {
    const element = panel.current;
    if (!element || size.width <= 0 || size.height <= 0) return;
    const pose = cameraPose('gallery', size.width / size.height);
    // Wait until the camera has nearly reached the wall before revealing its text.
    if (camera.position.distanceToSquared(position.set(...pose.position)) > 0.045) return;
    camera.updateMatrixWorld();
    const projection = lastProjection.current;
    if (
      projection.element === element &&
      projection.width === size.width &&
      projection.height === size.height &&
      // The wall links remount after a detail or filter.
      projection.wall === wall &&
      projection.cameraMatrix.equals(camera.matrixWorld) &&
      projection.projectionMatrix.equals(camera.projectionMatrix)
    )
      return;
    projection.element = element;
    projection.width = size.width;
    projection.height = size.height;
    projection.wall = wall;
    projection.cameraMatrix.copy(camera.matrixWorld);
    projection.projectionMatrix.copy(camera.projectionMatrix);
    corners.forEach((corner, i) => projected[i]?.copy(corner).project(camera));
    const [tl, tr, bl, br] = projected;
    const left = ((1 + Math.max(tl.x, bl.x)) * size.width) / 2;
    const right = ((1 + Math.min(tr.x, br.x)) * size.width) / 2;
    const top = ((1 - Math.min(tl.y, tr.y)) * size.height) / 2;
    const bottom = ((1 - Math.max(bl.y, br.y)) * size.height) / 2;
    const originX = Math.max(0, left);
    const originY = Math.max(0, top);
    setProjectedPixels(element, '--gallery-left', originX);
    setProjectedPixels(element, '--gallery-top', originY);
    setProjectedPixels(element, '--gallery-width', Math.min(size.width, right) - originX);
    setProjectedPixels(element, '--gallery-height', Math.min(size.height, bottom) - originY);
    // Fixed hit zones avoid hover flicker while the physical frames grow around them.
    for (const [id, [topLeft, bottomRight]] of frameCorners) {
      const link = element.querySelector<HTMLElement>(`[data-exhibit="${id}"]`);
      if (!link) continue;
      start.copy(topLeft).project(camera);
      end.copy(bottomRight).project(camera);
      setProjectedPixels(link, '--exhibit-left', ((1 + start.x) * size.width) / 2 - originX);
      setProjectedPixels(link, '--exhibit-top', ((1 - start.y) * size.height) / 2 - originY);
      setProjectedPixels(link, '--exhibit-width', ((end.x - start.x) * size.width) / 2);
      setProjectedPixels(link, '--exhibit-height', ((start.y - end.y) * size.height) / 2);
    }
    if (!element.hasAttribute('data-anchored')) element.setAttribute('data-anchored', 'true');
  });
  return null;
}

const plaqueCenter = new Vector3(x, y + 0.99, z + 0.27);
const plaqueEdge = new Vector3(x + 0.42, plaqueCenter.y, plaqueCenter.z);

export function GalleryPlaqueProjection({ plaque }: { plaque: RefObject<HTMLSpanElement | null> }) {
  const [center, edge] = useMemo(() => [new Vector3(), new Vector3()], []);
  useFrame(({ camera, size }) => {
    const element = plaque.current;
    if (!element) return;
    center.copy(plaqueCenter).project(camera);
    if (
      camera.position.z <= plaqueCenter.z ||
      Math.abs(center.x) >= 1 ||
      Math.abs(center.y) >= 1 ||
      Math.abs(center.z) >= 1
    ) {
      if (element.style.visibility !== 'hidden') element.style.setProperty('visibility', 'hidden');
      return;
    }
    edge.copy(plaqueEdge).project(camera);
    const left = ((1 + center.x) * size.width) / 2;
    const top = ((1 - center.y) * size.height) / 2;
    const scale = MathUtils.clamp(((edge.x - center.x) * size.width) / 148, 0.36, 1.15);
    const transform = `translate(${left.toFixed(2)}px, ${top.toFixed(2)}px) translate(-50%, -50%) scale(${scale.toFixed(4)})`;
    if (element.style.visibility !== 'visible') element.style.setProperty('visibility', 'visible');
    if (element.style.transform !== transform) element.style.setProperty('transform', transform);
  });
  return null;
}
