import { formatMoney } from '../../../shop-utils/money/formatMoney';

const PRODUCT = { name: 'Tea', cents: 450 };

export const usePresenter = () => ({ name: PRODUCT.name, price: formatMoney(PRODUCT.cents) });
