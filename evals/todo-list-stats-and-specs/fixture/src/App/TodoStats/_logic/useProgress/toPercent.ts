export const toPercent = (part: number, whole: number) => (whole === 0 ? 0 : Math.round((part / whole) * 100));
