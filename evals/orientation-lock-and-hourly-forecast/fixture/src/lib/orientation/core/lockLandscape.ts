export const lockLandscape = async () => {
  await document.documentElement.requestFullscreen();
  await screen.orientation.lock('landscape');
};
