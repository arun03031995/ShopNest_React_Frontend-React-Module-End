const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

export const formatPrice = (n) => currency.format(n);
export const capitalize = (s = '') => s.charAt(0).toUpperCase() + s.slice(1);
