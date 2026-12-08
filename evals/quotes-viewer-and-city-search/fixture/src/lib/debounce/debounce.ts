export const debounce = <Args extends unknown[]>(run: (...args: Args) => unknown, delay: number) => {
  let timer: ReturnType<typeof setTimeout> | undefined;
  return (...args: Args) => {
    clearTimeout(timer);
    timer = setTimeout(() => run(...args), delay);
  };
};
