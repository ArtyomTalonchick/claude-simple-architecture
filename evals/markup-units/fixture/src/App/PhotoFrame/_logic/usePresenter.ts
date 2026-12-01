import { useState } from 'react';

export type PhotoFrameProps = { src: string };

export const usePresenter = ({ src }: PhotoFrameProps) => {
  const [isBroken, setIsBroken] = useState(false);
  const imageSrc = isBroken ? undefined : src;
  const markBroken = () => setIsBroken(true);
  return { imageSrc, hasImage: imageSrc !== undefined, markBroken };
};
