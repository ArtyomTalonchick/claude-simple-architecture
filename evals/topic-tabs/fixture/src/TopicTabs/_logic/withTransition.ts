export const withTransition = (change: () => void) => {
  document.startViewTransition(change);
};
