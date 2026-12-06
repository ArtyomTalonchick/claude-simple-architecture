type Position = { latitude: number; longitude: number };

export const createPositionStore = (refreshMs: number) => {
  let position: Position | null = null;
  let stopRefreshing: (() => void) | null = null;
  const listeners = new Set<() => void>();

  const setPosition = (next: Position) => {
    position = next;
    listeners.forEach((listener) => listener());
  };

  const startRefreshing = () => {
    let timer: ReturnType<typeof setInterval> | undefined;
    const read = () =>
      navigator.geolocation.getCurrentPosition(({ coords }) =>
        setPosition({ latitude: coords.latitude, longitude: coords.longitude }),
      );
    const start = () => {
      read();
      timer = setInterval(read, refreshMs);
    };
    const pause = () => clearInterval(timer);
    const onVisibilityChange = () => (document.hidden ? pause() : start());

    document.addEventListener('visibilitychange', onVisibilityChange);
    if (!document.hidden) start();
    return () => {
      pause();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  };

  return {
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      if (listeners.size === 1) stopRefreshing = startRefreshing();
      return () => {
        listeners.delete(listener);
        if (listeners.size > 0) return;
        stopRefreshing?.();
        stopRefreshing = null;
      };
    },
    getSnapshot: () => position,
  };
};
