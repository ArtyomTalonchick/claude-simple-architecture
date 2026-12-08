import { useEffect } from 'react';
import { onAccessTokenRefreshed, setAccessToken } from '../../../lib/api';
import { useSessionStore } from '../../_stores/useSessionStore';

export const usePresenter = () => {
  const accessToken = useSessionStore((state) => state.accessToken);
  const saveAccessToken = useSessionStore((state) => state.setAccessToken);
  useEffect(() => onAccessTokenRefreshed(saveAccessToken), [saveAccessToken]);
  useEffect(() => {
    setAccessToken(accessToken);
  }, [accessToken]);
};
