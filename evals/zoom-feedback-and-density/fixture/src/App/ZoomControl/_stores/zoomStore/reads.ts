import { useStore } from 'zustand';
import { zoomStore, type ZoomState } from './zoomStore';

// the zoom of the page, in percent
const zoom = (state: ZoomState) => state.zoom;
export const getZoom = () => zoom(zoomStore.getState());
export const useZoom = () => useStore(zoomStore, zoom);
