import { postCharge } from '../../../../lib/platform';

export const chargeCard = (total: number) => postCharge(total);
