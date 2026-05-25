export interface SalaryInputs {
  monthlySalaryCNY: number;
  workDaysPerMonth: number;
  workHoursPerDay: number;
}

export interface SalaryRates {
  hourlySalaryCNY: number;
  secondlySalaryCNY: number;
  minutelySalaryCNY: number;
}

export function calculateSalaryRates(inputs: SalaryInputs): SalaryRates {
  const safeWorkDays = Math.max(inputs.workDaysPerMonth, 1);
  const safeWorkHours = Math.max(inputs.workHoursPerDay, 1);
  const safeMonthlySalary = Math.max(inputs.monthlySalaryCNY, 0);
  const hourlySalaryCNY = safeMonthlySalary / safeWorkDays / safeWorkHours;
  const secondlySalaryCNY = hourlySalaryCNY / 3600;

  return {
    hourlySalaryCNY,
    secondlySalaryCNY,
    minutelySalaryCNY: secondlySalaryCNY * 60,
  };
}

export function calculateEarnedCNY(secondlySalaryCNY: number, elapsedSeconds: number): number {
  return secondlySalaryCNY * Math.max(elapsedSeconds, 0);
}
