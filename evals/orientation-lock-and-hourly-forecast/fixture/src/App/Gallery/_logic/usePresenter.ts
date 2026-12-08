import { lockLandscape } from '../../../lib/orientation';

const PHOTOS = ['/photos/lake.jpg', '/photos/forest.jpg', '/photos/hills.jpg'];

export const usePresenter = () => ({
  photos: PHOTOS,
  enterFullScreen: () => {
    lockLandscape();
  },
});
