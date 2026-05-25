import { CurrencyCode, formatMoney } from '../utils/currency';
import { formatDuration } from '../utils/time';
import { SaltedFish } from './SaltedFish';

interface SlackingPanelProps {
  isRunning: boolean;
  showPicker: boolean;
  selectedMinutes: number;
  customMinutes: number;
  remainingSeconds: number;
  slackingEarnedCNY: number;
  currency: CurrencyCode;
  onOpenPicker: () => void;
  onSelectMinutes: (minutes: number) => void;
  onCustomMinutesChange: (minutes: number) => void;
  onConfirmStart: () => void;
  onCancelPicker: () => void;
  onStop: () => void;
}

const quickDurations = [5, 10, 15, 30];

export function SlackingPanel({
  isRunning,
  showPicker,
  selectedMinutes,
  customMinutes,
  remainingSeconds,
  slackingEarnedCNY,
  currency,
  onOpenPicker,
  onSelectMinutes,
  onCustomMinutesChange,
  onConfirmStart,
  onCancelPicker,
  onStop,
}: SlackingPanelProps) {
  return (
    <section className="panel slacking-panel" aria-labelledby="slacking-title">
      <div className="section-heading">
        <p className="eyebrow">摸鱼专区</p>
        <h2 id="slacking-title">老板不在，快乐开摆</h2>
      </div>

      {!isRunning && !showPicker && (
        <>
          {slackingEarnedCNY > 0 && (
            <div className="last-slacking-earned">
              <span>上次摸鱼赚到</span>
              <strong>{formatMoney(slackingEarnedCNY, currency)}</strong>
            </div>
          )}
          <button className="fish-button" type="button" onClick={onOpenPicker}>
            开始摸鱼
          </button>
        </>
      )}

      {showPicker && !isRunning && (
        <div className="duration-picker" aria-label="选择摸鱼时长">
          <div className="duration-options">
            {quickDurations.map((minutes) => (
              <button
                className={selectedMinutes === minutes ? 'duration-chip active' : 'duration-chip'}
                type="button"
                key={minutes}
                onClick={() => onSelectMinutes(minutes)}
              >
                {minutes} 分钟
              </button>
            ))}
          </div>

          <label className="field custom-duration">
            <span>自定义分钟数</span>
            <input
              type="number"
              min="1"
              max="240"
              value={customMinutes}
              onChange={(event) => onCustomMinutesChange(Number(event.target.value))}
            />
          </label>

          <div className="action-row">
            <button className="primary-button" type="button" onClick={onConfirmStart}>
              确认开摸
            </button>
            <button className="ghost-button" type="button" onClick={onCancelPicker}>
              先忍忍
            </button>
          </div>
        </div>
      )}

      {isRunning && (
        <div className="slacking-live">
          <SaltedFish />
          <div className="countdown">
            <span>摸鱼倒计时</span>
            <strong>{formatDuration(remainingSeconds)}</strong>
          </div>
          <div className="slacking-earned">
            <span>摸鱼期间已赚</span>
            <strong>{formatMoney(slackingEarnedCNY, currency)}</strong>
          </div>
          <button className="danger-button" type="button" onClick={onStop}>
            主动结束摸鱼
          </button>
        </div>
      )}
    </section>
  );
}
