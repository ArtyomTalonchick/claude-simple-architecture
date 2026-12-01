export const waitForResize = (timeout: number) =>
  new Promise<void>((resolve) => {
    const done = () => {
      window.removeEventListener('resize', done);
      clearTimeout(timer);
      resolve();
    };
    const timer = setTimeout(done, timeout);
    window.addEventListener('resize', done);
  });
