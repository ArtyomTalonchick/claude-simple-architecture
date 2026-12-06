type PollOptions<T> = {
  load: () => Promise<T>;
  everyMs: number;
  onResult: (result: T) => void;
};

export const pollWhileVisible = <T>({ load, everyMs, onResult }: PollOptions<T>) => {
  let timer: ReturnType<typeof setInterval> | undefined;
  let stopped = false;

  const run = async () => {
    try {
      const result = await load();
      if (!stopped) onResult(result);
    } catch {
      // the last result stays until a later call succeeds
    }
  };
  const start = () => {
    run();
    timer = setInterval(run, everyMs);
  };
  const pause = () => clearInterval(timer);
  const onVisibilityChange = () => (document.hidden ? pause() : start());

  document.addEventListener('visibilitychange', onVisibilityChange);
  if (!document.hidden) start();
  return () => {
    stopped = true;
    pause();
    document.removeEventListener('visibilitychange', onVisibilityChange);
  };
};
