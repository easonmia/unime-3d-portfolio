import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { CameraPresetId } from '../camera/cameraPresets';
import type { LibraryBookId } from '../config/libraryBooks';
import {
  bookForHotspot,
  dispatchHotspotAction,
  hotspots,
  type HotspotId,
  type PanelId,
} from './hotspots';

// WebGL 使用先靠近、再操作的空间状态；普通浏览保留可读面板。
export function useRoomInteraction(focusCamera: (id: CameraPresetId) => void, spatial = false) {
  const [panel, setPanel] = useState<PanelId | null>(null);
  const [inspected, setInspected] = useState<HotspotId | null>(null);
  const [book, setBook] = useState<LibraryBookId | null>(null);
  const navigate = useNavigate();
  const activate = useCallback(
    (id: HotspotId) => {
      const hotspot = hotspots[id];
      focusCamera(hotspot.camera);
      if (spatial) {
        const nextBook = bookForHotspot(id);
        setPanel(null);
        setInspected(nextBook ? 'bookshelf' : id);
        setBook(nextBook);
      } else {
        dispatchHotspotAction(hotspot.action, { openPanel: setPanel, navigate });
      }
    },
    [focusCamera, navigate, spatial],
  );
  const exitInspection = useCallback(() => {
    setPanel(null);
    setInspected(null);
    setBook(null);
    focusCamera('overview');
  }, [focusCamera]);
  const returnToShelf = useCallback(() => {
    setBook(null);
    focusCamera('bookshelf');
  }, [focusCamera]);
  return {
    panel,
    inspected,
    book,
    activate,
    dismiss: exitInspection,
    exitInspection,
    returnToShelf,
  };
}
