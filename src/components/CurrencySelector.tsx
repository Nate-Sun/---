import { CurrencyCode, currencyMeta, currencyOptions } from '../utils/currency';

interface CurrencySelectorProps {
  value: CurrencyCode;
  onChange: (currency: CurrencyCode) => void;
}

export function CurrencySelector({ value, onChange }: CurrencySelectorProps) {
  return (
    <label className="field currency-field">
      <span>当前货币</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as CurrencyCode)}
        aria-label="选择货币"
      >
        {currencyOptions.map((currency) => (
          <option key={currency} value={currency}>
            {currencyMeta[currency].label}
          </option>
        ))}
      </select>
    </label>
  );
}
