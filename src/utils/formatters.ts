export const formatCurrency = (amount: number, currency = 'USD'): string =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount)

export const formatNumber = (n: number): string =>
  new Intl.NumberFormat('en-US').format(n)

export const formatKg = (kg: number): string =>
  `${formatNumber(kg)} kg`

export const formatLitres = (l: number): string =>
  `${formatNumber(l)} L`
