import { FinancialData, InvestmentStrategy, RetirementProjection } from '../types';

export function calculateInvestmentGrowth(
  initialAmount: number,
  monthlyContribution: number,
  annualReturnRate: number,
  years: number
): number[] {
  const monthlyReturnRate = Math.pow(1 + annualReturnRate, 1/12) - 1;
  const numMonths = years * 12;
  const balances: number[] = [initialAmount];

  for (let i = 1; i <= numMonths; i++) {
    const previousBalance = balances[i-1];
    const newBalance = (previousBalance * (1 + monthlyReturnRate)) + monthlyContribution;
    if (i % 12 === 0) {
      balances.push(newBalance);
    }
  }

  return balances;
}

export function generateInvestmentStrategy(data: FinancialData): Record<string, InvestmentStrategy> {
  const yearsToRetirement = data.retirementAge - data.age;
  
  // Default allocation percentages
  let conservativeEquity = 30;
  let balancedEquity = 50;
  let growthEquity = 70;

  // Adjust based on time horizon
  if (yearsToRetirement < 10) {
    conservativeEquity = 20;
    balancedEquity = 30;
    growthEquity = 40;
  } else if (yearsToRetirement > 20) {
    conservativeEquity = 40;
    balancedEquity = 60;
    growthEquity = 80;
  }

  // Adjust based on risk tolerance
  if (data.riskTolerance === 'Conservative') {
    conservativeEquity = Math.max(conservativeEquity - 10, 10);
    balancedEquity = Math.max(balancedEquity - 10, 20);
    growthEquity = Math.max(growthEquity - 10, 30);
  } else if (data.riskTolerance === 'Aggressive') {
    conservativeEquity = Math.min(conservativeEquity + 10, 50);
    balancedEquity = Math.min(balancedEquity + 10, 70);
    growthEquity = Math.min(growthEquity + 10, 90);
  }

  // Create allocation dictionaries
  const conservative: InvestmentStrategy = {
    allocation: {
      'Canadian Equities': Math.round(conservativeEquity * 0.3),
      'US Equities': Math.round(conservativeEquity * 0.3),
      'International Equities': Math.round(conservativeEquity * 0.2),
      'Real Estate': 10,
      'Fixed Income': 85 - conservativeEquity,
      'Life Insurance': 5
    },
    expectedReturn: 0.04,
    volatility: 'Low',
    description: 'This conservative strategy prioritizes capital preservation while still providing some growth potential.',
    features: [
      'Lower volatility with focus on capital preservation',
      'Higher allocation to fixed income for stability',
      'Strategic real estate allocation for inflation protection',
      'Life insurance component for wealth protection',
      'Suitable for near-term goals or conservative investors'
    ]
  };

  const balanced: InvestmentStrategy = {
    allocation: {
      'Canadian Equities': Math.round(balancedEquity * 0.3),
      'US Equities': Math.round(balancedEquity * 0.3),
      'International Equities': Math.round(balancedEquity * 0.2),
      'Real Estate': 15,
      'Fixed Income': 80 - balancedEquity,
      'Life Insurance': 5
    },
    expectedReturn: 0.06,
    volatility: 'Medium',
    description: 'This balanced strategy aims to provide a mix of growth and income, with moderate volatility.',
    features: [
      'Moderate growth potential with reasonable stability',
      'Diversified across traditional and alternative assets',
      'Enhanced real estate exposure for growth and income',
      'Life insurance for estate planning',
      'Suitable for medium-term goals'
    ]
  };

  const growth: InvestmentStrategy = {
    allocation: {
      'Canadian Equities': Math.round(growthEquity * 0.3),
      'US Equities': Math.round(growthEquity * 0.3),
      'International Equities': Math.round(growthEquity * 0.2),
      'Real Estate': 20,
      'Fixed Income': 75 - growthEquity,
      'Life Insurance': 5
    },
    expectedReturn: 0.08,
    volatility: 'High',
    description: 'This growth-oriented strategy focuses on maximizing long-term returns through greater equity exposure.',
    features: [
      'Higher long-term growth potential',
      'Significant real estate allocation',
      'Greater equity exposure for market participation',
      'Life insurance for tax-advantaged accumulation',
      'Suitable for long-term goals'
    ]
  };

  // Map risk tolerance to strategy
  const strategies: Record<string, InvestmentStrategy> = {
    conservative,
    moderate: balanced,
    aggressive: growth
  };

  // Return strategies with a default fallback
  return {
    conservative,
    balanced,
    growth,
    [data.riskTolerance.toLowerCase()]: strategies[data.riskTolerance.toLowerCase()] || balanced
  };
}

export function calculateRetirementNeeds(data: FinancialData): RetirementProjection {
  const annualRetirementIncome = data.annualIncome * 0.7;
  const monthlyExpenses = annualRetirementIncome / 12;
  const yearsInRetirement = 90 - data.retirementAge;
  const retirementSavingsTarget = annualRetirementIncome * 25;

  return {
    monthlyExpenses,
    annualRetirementIncome,
    yearsInRetirement,
    retirementSavingsTarget
  };
}