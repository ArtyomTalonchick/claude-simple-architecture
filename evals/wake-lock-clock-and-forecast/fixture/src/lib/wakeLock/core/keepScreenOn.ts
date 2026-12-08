export const keepScreenOn = () => {
  let lock: WakeLockSentinel | null = null;
  let released = false;
  navigator.wakeLock?.request('screen').then((sentinel) => {
    if (released) sentinel.release();
    else lock = sentinel;
  });
  return () => {
    released = true;
    lock?.release();
  };
};
