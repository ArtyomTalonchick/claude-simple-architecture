export const formatPhone = (digits: string) => digits.replace(/(\d{3})(?=\d)/g, '$1 ');
