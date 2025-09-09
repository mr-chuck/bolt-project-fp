export interface FinancialData {
  age: number;
  retirementAge: number;
  annualIncome: number;
  monthlyExpenses: number;
  currentSavings: number;
  monthlySavings: number;
  riskTolerance: 'Conservative' | 'Moderate' | 'Aggressive';
  hasEmergencyFund: boolean;
  hasDebt: boolean;
  goals: string[];
}

export interface InvestmentStrategy {
  allocation: Record<string, number>;
  expectedReturn: number;
  volatility: string;
  description: string;
  features: string[];
}

export interface RetirementProjection {
  monthlyExpenses: number;
  annualRetirementIncome: number;
  yearsInRetirement: number;
  retirementSavingsTarget: number;
}