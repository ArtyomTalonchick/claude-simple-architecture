const UNIT_PRICE = 12.5;

export const roundPrice = (value: number) => Math.round(value * 100) / 100;

export const orderTotal = (quantity: number) => roundPrice(quantity * UNIT_PRICE);
