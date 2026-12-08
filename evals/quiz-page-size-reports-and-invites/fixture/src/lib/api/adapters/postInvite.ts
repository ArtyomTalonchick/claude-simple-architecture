import { request } from '../core/request';

type InviteRequest = { email: string; subject: string; note: string };

export const postInvite = async (params: InviteRequest) => {
  await request('/api/invites', { method: 'POST', body: JSON.stringify(params) });
};
