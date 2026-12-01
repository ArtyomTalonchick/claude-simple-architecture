import { usePresenter, type PhotoFrameProps } from './_logic/usePresenter';

export type { PhotoFrameProps } from './_logic/usePresenter';

export const PhotoFrame = (props: PhotoFrameProps) => {
  const { imageSrc, hasImage, markBroken } = usePresenter(props);
  return <figure>{hasImage ? <img src={imageSrc} alt="" onError={markBroken} /> : <p>No photo</p>}</figure>;
};
