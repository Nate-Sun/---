export type CurrencyCode = 'CNY' | 'USD' | 'EUR' | 'JPY' | 'KRW' | 'XAU' | 'ZWL';

export const exchangeRatesFromCNY: Record<CurrencyCode, number> = {
  CNY: 1,
  USD: 0.14,
  EUR: 0.13,
  JPY: 22,
  KRW: 190,
  ZWL: 45,
  XAU: 0.0000045,
};

export const currencyMeta: Record<
  CurrencyCode,
  {
    label: string;
    symbol: string;
    precision: number;
    compactPrecision: number;
  }
> = {
  CNY: { label: '人民币 CNY', symbol: '¥', precision: 2, compactPrecision: 4 },
  USD: { label: '美元 USD', symbol: '$', precision: 2, compactPrecision: 4 },
  EUR: { label: '欧元 EUR', symbol: '€', precision: 2, compactPrecision: 4 },
  JPY: { label: '日元 JPY', symbol: '¥', precision: 0, compactPrecision: 3 },
  KRW: { label: '韩元 KRW', symbol: '₩', precision: 0, compactPrecision: 3 },
  ZWL: { label: '津巴布韦元 ZWL', symbol: 'ZWL ', precision: 2, compactPrecision: 4 },
  XAU: { label: '黄金 XAU', symbol: '', precision: 4, compactPrecision: 8 },
};

export const currencyOptions = Object.keys(exchangeRatesFromCNY) as CurrencyCode[];

export function convertFromCNY(amountCNY: number, currency: CurrencyCode): number {
  return amountCNY * exchangeRatesFromCNY[currency];
}

export function formatMoney(amountCNY: number, currency: CurrencyCode): string {
  const convertedAmount = convertFromCNY(amountCNY, currency);
  const meta = currencyMeta[currency];

  if (currency === 'XAU') {
    const precision =
      Math.abs(convertedAmount) > 0 && Math.abs(convertedAmount) < 0.0001
        ? meta.compactPrecision
        : meta.precision;
    return `${convertedAmount.toFixed(precision)} g gold`;
  }

  const precision =
    Math.abs(convertedAmount) > 0 && Math.abs(convertedAmount) < 1
      ? meta.compactPrecision
      : meta.precision;

  return `${meta.symbol}${convertedAmount.toLocaleString('zh-CN', {
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  })}`;
}
