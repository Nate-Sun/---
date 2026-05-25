import { useEffect, useMemo, useState } from 'react';
import { CurrencySelector } from './components/CurrencySelector';
import { SalaryDisplay } from './components/SalaryDisplay';
import { SalaryInput } from './components/SalaryInput';
import { SlackingPanel } from './components/SlackingPanel';
import { TodoList } from './components/TodoList';
import { CurrencyCode } from './utils/currency';
import { calculateEarnedCNY, calculateSalaryRates, SalaryInputs } from './utils/salary';
import { millisecondsToSeconds } from './utils/time';

const defaultSalaryInputs: SalaryInputs = {
  monthlySalaryCNY: 12000,
  workDaysPerMonth: 22,
  workHoursPerDay: 8,
};

interface SlackingSession {
  startedAt: number;
  durationSeconds: number;
}

function App() {
  const [salaryInputs, setSalaryInputs] = useState<SalaryInputs>(defaultSalaryInputs);
  const [currency, setCurrency] = useState<CurrencyCode>('CNY');
  const [workStartedAt, setWorkStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const [showSlackingPicker, setShowSlackingPicker] = useState(false);
  const [selectedMinutes, setSelectedMinutes] = useState(10);
  const [customMinutes, setCustomMinutes] = useState(10);
  const [slackingSession, setSlackingSession] = useState<SlackingSession | null>(null);
  const [lastSlackingEarnedCNY, setLastSlackingEarnedCNY] = useState(0);
  const [finishMessage, setFinishMessage] = useState('');

  const isWorking = workStartedAt !== null;
  const isSlacking = slackingSession !== null;
  const salaryRates = useMemo(() => calculateSalaryRates(salaryInputs), [salaryInputs]);
  const elapsedWorkingSeconds = workStartedAt ? millisecondsToSeconds(now - workStartedAt) : 0;
  const earnedCNY = calculateEarnedCNY(salaryRates.secondlySalaryCNY, elapsedWorkingSeconds);
  const slackingElapsedSeconds = slackingSession
    ? Math.min(millisecondsToSeconds(now - slackingSession.startedAt), slackingSession.durationSeconds)
    : 0;
  const remainingSlackingSeconds = slackingSession
    ? Math.max(slackingSession.durationSeconds - slackingElapsedSeconds, 0)
    : 0;
  const currentSlackingEarnedCNY = calculateEarnedCNY(
    salaryRates.secondlySalaryCNY,
    slackingElapsedSeconds,
  );
  const visibleSlackingEarnedCNY = isSlacking ? currentSlackingEarnedCNY : lastSlackingEarnedCNY;

  useEffect(() => {
    const tickerId = window.setInterval(() => {
      setNow(Date.now());
    }, 250);

    return () => window.clearInterval(tickerId);
  }, []);

  useEffect(() => {
    if (!slackingSession) {
      return;
    }

    const elapsedSeconds = millisecondsToSeconds(now - slackingSession.startedAt);

    if (elapsedSeconds >= slackingSession.durationSeconds) {
      const finalEarned = calculateEarnedCNY(
        salaryRates.secondlySalaryCNY,
        slackingSession.durationSeconds,
      );
      setLastSlackingEarnedCNY(finalEarned);
      setSlackingSession(null);
      setFinishMessage('划水结束，小心被发现！');
    }
  }, [now, salaryRates.secondlySalaryCNY, slackingSession]);

  const startWork = () => {
    if (!workStartedAt) {
      setWorkStartedAt(Date.now());
      setFinishMessage('');
    }
  };

  const resetWork = () => {
    setWorkStartedAt(null);
    setShowSlackingPicker(false);
    setSlackingSession(null);
    setLastSlackingEarnedCNY(0);
    setFinishMessage('');
  };

  const openSlackingPicker = () => {
    setShowSlackingPicker(true);
    setFinishMessage('');
  };

  const selectMinutes = (minutes: number) => {
    setSelectedMinutes(minutes);
    setCustomMinutes(minutes);
  };

  const startSlacking = () => {
    const durationMinutes = Math.max(customMinutes || selectedMinutes, 1);
    if (!workStartedAt) {
      setWorkStartedAt(Date.now());
    }

    setLastSlackingEarnedCNY(0);
    setFinishMessage('');
    setShowSlackingPicker(false);
    setSlackingSession({
      startedAt: Date.now(),
      durationSeconds: durationMinutes * 60,
    });
  };

  const stopSlacking = () => {
    // 主动结束时保留本次摸鱼收益，让用户能马上看到“刚刚摸到了多少”。
    setLastSlackingEarnedCNY(currentSlackingEarnedCNY);
    setSlackingSession(null);
    setFinishMessage('');
  };

  return (
    <main className={isSlacking ? 'app slacking-theme' : 'app'}>
      <div className="page-shell">
        <header className="hero">
          <div>
            <p className="eyebrow">Salary Ticker</p>
            <h1>工资计时器</h1>
            <p>看看你每一秒都在赚多少钱，顺便优雅记录每一次摸鱼。</p>
          </div>
          <div className="status-pill">{isSlacking ? '摸鱼模式中' : isWorking ? '正在计时' : '尚未开工'}</div>
        </header>

        {finishMessage && <div className="notice-banner">{finishMessage}</div>}

        <div className="workspace-grid">
          <div className="todo-column">
            <TodoList />
          </div>

          <div className="salary-column">
            <SalaryInput
              values={salaryInputs}
              isRunning={isWorking}
              onChange={setSalaryInputs}
              onStart={startWork}
              onReset={resetWork}
            />
            <SalaryDisplay
              currency={currency}
              secondlySalaryCNY={salaryRates.secondlySalaryCNY}
              minutelySalaryCNY={salaryRates.minutelySalaryCNY}
              earnedCNY={earnedCNY}
              elapsedSeconds={elapsedWorkingSeconds}
              currencySelector={<CurrencySelector value={currency} onChange={setCurrency} />}
            />
            <SlackingPanel
              isRunning={isSlacking}
              showPicker={showSlackingPicker}
              selectedMinutes={selectedMinutes}
              customMinutes={customMinutes}
              remainingSeconds={remainingSlackingSeconds}
              slackingEarnedCNY={visibleSlackingEarnedCNY}
              currency={currency}
              onOpenPicker={openSlackingPicker}
              onSelectMinutes={selectMinutes}
              onCustomMinutesChange={(minutes) =>
                setCustomMinutes(Number.isFinite(minutes) ? Math.max(minutes, 1) : 1)
              }
              onConfirmStart={startSlacking}
              onCancelPicker={() => setShowSlackingPicker(false)}
              onStop={stopSlacking}
            />
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
