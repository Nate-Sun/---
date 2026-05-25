import { SalaryInputs } from '../utils/salary';

interface SalaryInputProps {
  values: SalaryInputs;
  isRunning: boolean;
  onChange: (nextValues: SalaryInputs) => void;
  onStart: () => void;
  onReset: () => void;
}

const inputMeta: Array<{
  key: keyof SalaryInputs;
  label: string;
  min: number;
  step: number;
  suffix: string;
}> = [
  { key: 'monthlySalaryCNY', label: '月薪', min: 0, step: 100, suffix: 'CNY' },
  { key: 'workDaysPerMonth', label: '每月工作天数', min: 1, step: 1, suffix: '天' },
  { key: 'workHoursPerDay', label: '每天工作小时数', min: 1, step: 0.5, suffix: '小时' },
];

export function SalaryInput({ values, isRunning, onChange, onStart, onReset }: SalaryInputProps) {
  const updateValue = (key: keyof SalaryInputs, value: number) => {
    onChange({
      ...values,
      [key]: Number.isFinite(value) ? value : 0,
    });
  };

  return (
    <section className="panel input-panel" aria-labelledby="salary-input-title">
      <div className="section-heading">
        <p className="eyebrow">打工人参数</p>
        <h2 id="salary-input-title">先把工资交代清楚</h2>
      </div>

      <div className="input-grid">
        {inputMeta.map((item) => (
          <label className="field" key={item.key}>
            <span>{item.label}</span>
            <div className="input-with-suffix">
              <input
                type="number"
                min={item.min}
                step={item.step}
                value={values[item.key]}
                onChange={(event) => updateValue(item.key, Number(event.target.value))}
              />
              <b>{item.suffix}</b>
            </div>
          </label>
        ))}
      </div>

      <div className="action-row">
        <button className="primary-button" type="button" onClick={onStart}>
          {isRunning ? '计时中' : '开始计时'}
        </button>
        <button className="ghost-button" type="button" onClick={onReset}>
          重置
        </button>
      </div>
    </section>
  );
}
