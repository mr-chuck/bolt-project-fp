import React from 'react';
import { FinancialData, InvestmentStrategy, RetirementProjection } from '../types';
import { Line, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

interface ResultsProps {
  financialData: FinancialData;
  strategies: Record<string, InvestmentStrategy>;
  retirementProjection: RetirementProjection;
  onReset: () => void;
}

export default function Results({
  financialData,
  strategies,
  retirementProjection,
  onReset
}: ResultsProps) {
  const selectedStrategy = strategies[financialData.riskTolerance.toLowerCase()];
  const years = financialData.retirementAge - financialData.age;

  const allocationData = {
    labels: Object.keys(selectedStrategy.allocation),
    datasets: [
      {
        data: Object.values(selectedStrategy.allocation),
        backgroundColor: [
          '#800020',
          '#A52A2A',
          '#C41E3A',
          '#D70040',
          '#7B3F00',
          '#B38B6D'
        ]
      }
    ]
  };

  const projectionData = {
    labels: Array.from({ length: years + 1 }, (_, i) => i.toString()),
    datasets: [
      {
        label: 'Portfolio Value',
        data: calculateGrowth(
          financialData.currentSavings,
          financialData.monthlySavings,
          selectedStrategy.expectedReturn,
          years
        ),
        borderColor: '#800020',
        tension: 0.1
      }
    ]
  };

  function calculateGrowth(
    initial: number,
    monthly: number,
    return_rate: number,
    years: number
  ): number[] {
    const values = [initial];
    for (let i = 1; i <= years; i++) {
      const previous = values[i - 1];
      values.push(previous * (1 + return_rate) + monthly * 12);
    }
    return values;
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-burgundy mb-8">Your Financial Plan</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-semibold mb-4">Investment Strategy</h3>
          <div className="h-64">
            <Pie data={allocationData} />
          </div>
          <div className="mt-4">
            <p className="text-gray-700">{selectedStrategy.description}</p>
            <ul className="mt-4 space-y-2">
              {selectedStrategy.features.map((feature, index) => (
                <li key={index} className="flex items-center text-gray-600">
                  <span className="w-2 h-2 bg-burgundy rounded-full mr-2"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-semibold mb-4">Retirement Projection</h3>
          <div className="h-64">
            <Line data={projectionData} />
          </div>
          <div className="mt-4 space-y-2">
            <p className="text-gray-700">
              Monthly Retirement Income Need:{' '}
              <span className="font-semibold">
                ${retirementProjection.monthlyExpenses.toLocaleString()}
              </span>
            </p>
            <p className="text-gray-700">
              Target Retirement Savings:{' '}
              <span className="font-semibold">
                ${retirementProjection.retirementSavingsTarget.toLocaleString()}
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-lg mb-8">
        <h3 className="text-xl font-semibold mb-4">Next Steps</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 border border-burgundy rounded-lg">
            <h4 className="font-semibold text-burgundy mb-2">1. Start Saving</h4>
            <p className="text-gray-600">
              Begin with your target monthly savings of ${financialData.monthlySavings.toLocaleString()}
            </p>
          </div>
          <div className="p-4 border border-burgundy rounded-lg">
            <h4 className="font-semibold text-burgundy mb-2">2. Implement Strategy</h4>
            <p className="text-gray-600">
              Follow the recommended asset allocation for your {financialData.riskTolerance.toLowerCase()} portfolio
            </p>
          </div>
          <div className="p-4 border border-burgundy rounded-lg">
            <h4 className="font-semibold text-burgundy mb-2">3. Regular Review</h4>
            <p className="text-gray-600">
              Review and rebalance your portfolio annually
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={onReset}
          className="bg-burgundy text-white py-2 px-6 rounded-md hover:bg-burgundy-dark focus:outline-none focus:ring-2 focus:ring-burgundy focus:ring-opacity-50"
        >
          Start Over
        </button>
      </div>
    </div>
  );
}