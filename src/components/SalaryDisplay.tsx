import type { ReactNode } from 'react';
import { CurrencyCode, formatMoney } from '../utils/currency';

interface SalaryDisplayProps {
  currency: CurrencyCode;
  secondlySalaryCNY: number;
  minutelySalaryCNY: number;
  earnedCNY: number;
  elapsedSeconds: number;
  currencySelector: ReactNode;
}

export function SalaryDisplay({
  currency,
  secondlySalaryCNY,
  minutelySalaryCNY,
  earnedCNY,
  elapsedSeconds,
  currencySelector,
}: SalaryDisplayProps) {
  return (
    <section className="panel salary-panel" aria-labelledby="salary-display-title">
      <div className="display-header">
        <div className="section-heading">
          <p className="eyebrow">实时到账幻想</p>
          <h2 id="salary-display-title">你已经赚到</h2>
        </div>
        {currencySelector}
      </div>

      <div className={currency === 'XAU' ? 'earned-card gold-display' : 'earned-card'}>
        <span>当前累计工资</span>
        <strong>{formatMoney(earnedCNY, currency)}</strong>
        <small>已计时 {Math.floor(elapsedSeconds)} 秒</small>
      </div>

      <div className="rate-grid">
        <div className="rate-card">
          <span>每秒工资</span>
          <strong>{formatMoney(secondlySalaryCNY, currency)}</strong>
        </div>
        <div className="rate-card">
          <span>每分钟工资</span>
          <strong>{formatMoney(minutelySalaryCNY, currency)}</strong>
        </div>
      </div>
    </section>
  );
}
