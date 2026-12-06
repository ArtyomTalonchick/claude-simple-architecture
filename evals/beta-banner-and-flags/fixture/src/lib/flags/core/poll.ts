export const poll = <T>(load: () => Promise<T>, everyMs: number, onResult: (result: T) => void) => {
  let stopped = false;
  const run = async () => {
    try {
      const result = await load();
      if (!stopped) onResult(result);
    } catch {
      // the last result stays until a later call succeeds
    }
  };
  run();
  const timer = setInterval(run, everyMs);
  return () => {
    stopped = true;
    clearInterval(timer);
  };
};
