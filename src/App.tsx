import React, { useState } from 'react';
import { FinancialData } from './types';
import Questionnaire from './components/Questionnaire';
import Results from './components/Results';
import { generateInvestmentStrategy, calculateRetirementNeeds } from './utils/calculations';
import { Coins } from 'lucide-react';

function App() {
  const [financialData, setFinancialData] = useState<FinancialData | null>(null);

  const handleQuestionnaireComplete = (data: FinancialData) => {
    setFinancialData(data);
  };

  const handleReset = () => {
    setFinancialData(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-burgundy text-white py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center space-x-2">
            <Coins size={32} />
            <h1 className="text-2xl font-bold">Financial Planner</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {!financialData ? (
          <Questionnaire onComplete={handleQuestionnaireComplete} />
        ) : (
          <Results
            financialData={financialData}
            strategies={generateInvestmentStrategy(financialData)}
            retirementProjection={calculateRetirementNeeds(financialData)}
            onReset={handleReset}
          />
        )}
      </main>
    </div>
  );
}

export default App;