export type RawPosition = { latitude: number; longitude: number };

export const watchPosition = (onPosition: (position: RawPosition) => void, onError: (message: string) => void) => {
  const id = navigator.geolocation.watchPosition(
    ({ coords }) => onPosition({ latitude: coords.latitude, longitude: coords.longitude }),
    (error) => onError(error.message),
  );
  return () => navigator.geolocation.clearWatch(id);
};
