import { STATUS_COLORS } from '../../constants';

export const swatches = () => Object.entries(STATUS_COLORS).map(([name, color]) => ({ name, color }));
