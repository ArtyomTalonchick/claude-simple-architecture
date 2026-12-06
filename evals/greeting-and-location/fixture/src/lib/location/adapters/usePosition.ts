import { useEffect, useState } from 'react';
import { watchPosition, type RawPosition } from '../core/watchPosition';

export const usePosition = () => {
  const [position, setPosition] = useState<RawPosition | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(
    () =>
      watchPosition(
        (next) => {
          setPosition(next);
          setError(null);
        },
        setError,
      ),
    [],
  );
  return { position, error };
};
