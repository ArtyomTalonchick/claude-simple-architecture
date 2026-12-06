import { sendEvent } from '../../../../lib/analytics';
import { getProfile } from '../../../../lib/api';

export const loadProfile = async () => {
  const profile = await getProfile();
  sendEvent('profile-viewed');
  return profile;
};
