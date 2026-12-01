import { decreaseZoomInStore, increaseZoomInStore } from '../_stores/zoomStore/index';
import { useZoom } from '../_stores/zoomStore/reads';

export const usePresenter = () => {
  const zoom = useZoom();
  return { label: `${zoom}%`, zoomOut: decreaseZoomInStore, zoomIn: increaseZoomInStore };
};
