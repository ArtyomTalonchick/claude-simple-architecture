import { useState } from 'react';

export const lampState = () => {
  const [isOn, setIsOn] = useState(false);
  const flip = () => setIsOn(!isOn);
  return { isOn, flip };
};
