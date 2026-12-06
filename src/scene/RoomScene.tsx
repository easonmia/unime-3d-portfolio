// R3F 只负责几何与光照；相机和对象交互使用固定 ID，内容仍由 HTML 页面管理。
import { useEffect, useMemo } from 'react';
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { createRoomObjects } from './model/createRoomModel';
import { disposeObjects } from './model/kit';
import { modelAssets, type SceneObjectId } from './config/sceneConfig';
import { ModelSlot } from './ModelSlot';
import { pickHotspot } from './interaction/pickHotspot';
import { bookForHotspot, type HotspotId } from './interaction/hotspots';
import type { LibraryBookId } from './config/libraryBooks';
import { animateLibraryBooks } from './interaction/bookAnimation';
import { ReadingVolume } from './objects/ReadingVolume';
import { GalleryExhibits } from './objects/GalleryExhibits';
import { isGalleryFrameId, type GalleryFrameId } from './config/galleryFrames';

export function RoomScene({
  book,
  interactive = true,
  reading = false,
  readingBook = null,
  hovered,
  reducedMotion,
  exhibitHover,
  onExhibitHover,
  onInspect,
  onHover,
}: {
  book: LibraryBookId | null;
  interactive?: boolean;
  reading?: boolean;
  readingBook?: LibraryBookId | null;
  hovered: HotspotId | null;
  reducedMotion: boolean;
  exhibitHover: GalleryFrameId | null;
  onExhibitHover: (id: GalleryFrameId | null) => void;
  onInspect: (id: HotspotId) => void;
  onHover: (id: HotspotId | null) => void;
}) {
  const objects = useMemo(() => createRoomObjects(), []);
  useEffect(() => () => disposeObjects(objects), [objects]);
  const invalidate = useThree((state) => state.invalidate);
  const shelf = objects.find((object) => object.name === 'bookshelf');
  const hoveredBook = hovered ? bookForHotspot(hovered) : null;
  useEffect(() => invalidate(), [book, hoveredBook, reducedMotion, invalidate]);
  useFrame((_, delta) => {
    if (shelf && animateLibraryBooks(shelf, book, hoveredBook, delta, reducedMotion)) invalidate();
  });
  function inspect(event: ThreeEvent<MouseEvent>) {
    if (!interactive) return;
    // 最近的可见表面阻止穿透；拖动结束不能误触后方物件。
    event.stopPropagation();
    if (event.delta > 4) return;
    const id = pickHotspot(event.object);
    if (id) {
      event.stopPropagation();
      onInspect(id);
    }
  }
  const source = shelf?.getObjectByName(`library-book-${readingBook ?? 'sections'}`);
  return (
    <>
      <group
        name="my-digital-room"
        onClick={inspect}
        onPointerMove={(event) => {
          if (!interactive) return;
          const id = pickHotspot(event.object);
          event.stopPropagation();
          onHover(id ?? null);
          const parent = event.object.parent;
          const frame = parent?.name || parent?.parent?.name;
          onExhibitHover(id === 'project-wall' && isGalleryFrameId(frame) ? frame : null);
        }}
        onPointerOut={() => {
          if (!interactive) return;
          onHover(null);
          onExhibitHover(null);
        }}
      >
        <GalleryExhibits hover={exhibitHover} reducedMotion={reducedMotion} />
        {objects.map((object) => (
          <ModelSlot
            key={object.name}
            object={object}
            url={modelAssets[object.name as SceneObjectId]}
          />
        ))}
      </group>
      {source && (
        <ReadingVolume
          key={readingBook ?? 'sections'}
          category={readingBook ?? 'sections'}
          active={reading}
          source={source}
          reducedMotion={reducedMotion}
        />
      )}
    </>
  );
}
