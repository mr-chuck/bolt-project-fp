import React, { useState } from 'react';
import { FinancialData } from '../types';
import * as Progress from '@radix-ui/react-progress';
import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import clsx from 'clsx';

interface QuestionnaireProps {
  onComplete: (data: FinancialData) => void;
}

export default function Questionnaire({ onComplete }: QuestionnaireProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 6;

  const [formData, setFormData] = useState<FinancialData>({
    age: 30,
    retirementAge: 65,
    annualIncome: 75000,
    monthlyExpenses: 3000,
    currentSavings: 50000,
    monthlySavings: 1000,
    riskTolerance: 'Moderate',
    hasEmergencyFund: false,
    hasDebt: false,
    goals: ['Retirement']
  });

  const [name, setName] = useState('');
  const [graduationYear, setGraduationYear] = useState(2025);
  const [financialKnowledge, setFinancialKnowledge] = useState('Beginner');

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return name && formData.age && formData.retirementAge;
      case 2:
        return formData.annualIncome && formData.monthlySavings;
      case 3:
        return formData.riskTolerance;
      case 4:
        return formData.currentSavings !== undefined;
      case 5:
        return formData.goals.length > 0;
      case 6:
        return formData.hasEmergencyFund !== undefined && formData.hasDebt !== undefined;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
      } else {
        onComplete(formData);
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-800">Personal Information</h3>
      
      <div>
        <label className="block text-sm font-medium text-gray-700">Your Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-burgundy focus:ring focus:ring-burgundy focus:ring-opacity-50"
          placeholder="Enter your name"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Current Age</label>
          <input
            type="number"
            value={formData.age}
            onChange={(e) => setFormData({...formData, age: parseInt(e.target.value)})}
            min={18}
            max={100}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-burgundy focus:ring focus:ring-burgundy focus:ring-opacity-50"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Target Retirement Age</label>
          <input
            type="number"
            value={formData.retirementAge}
            onChange={(e) => setFormData({...formData, retirementAge: parseInt(e.target.value)})}
            min={formData.age + 1}
            max={100}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-burgundy focus:ring focus:ring-burgundy focus:ring-opacity-50"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Financial Knowledge</label>
        <select
          value={financialKnowledge}
          onChange={(e) => setFinancialKnowledge(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-burgundy focus:ring focus:ring-burgundy focus:ring-opacity-50"
        >
          <option value="Beginner">Beginner</option>
          <option value="Somewhat familiar">Somewhat familiar</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
          <option value="Expert">Expert</option>
        </select>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-800">Income and Savings</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Annual Income (CAD)</label>
          <input
            type="number"
            value={formData.annualIncome}
            onChange={(e) => setFormData({...formData, annualIncome: parseInt(e.target.value)})}
            min={0}
            step={1000}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-burgundy focus:ring focus:ring-burgundy focus:ring-opacity-50"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Monthly Savings (CAD)</label>
          <input
            type="number"
            value={formData.monthlySavings}
            onChange={(e) => setFormData({...formData, monthlySavings: parseInt(e.target.value)})}
            min={0}
            step={100}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-burgundy focus:ring focus:ring-burgundy focus:ring-opacity-50"
          />
        </div>
      </div>

      {formData.annualIncome > 0 && (
        <div className="bg-gray-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600">
            Your annual savings rate: {((formData.monthlySavings * 12 / formData.annualIncome) * 100).toFixed(1)}%
          </p>
        </div>
      )}
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-800">Risk Tolerance</h3>
      
      <div className="space-y-4">
        <label className="block text-sm font-medium text-gray-700">
          How would you describe your risk tolerance?
        </label>
        
        {['Conservative', 'Moderate', 'Aggressive'].map((risk) => (
          <div
            key={risk}
            className={clsx(
              'p-4 rounded-lg border cursor-pointer transition-colors',
              formData.riskTolerance === risk
                ? 'border-burgundy bg-burgundy bg-opacity-5'
                : 'border-gray-200 hover:border-burgundy'
            )}
            onClick={() => setFormData({...formData, riskTolerance: risk as 'Conservative' | 'Moderate' | 'Aggressive'})}
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-900">{risk}</h4>
                <p className="text-sm text-gray-500">
                  {risk === 'Conservative' && 'Prefer stability and lower risk'}
                  {risk === 'Moderate' && 'Balance between growth and stability'}
                  {risk === 'Aggressive' && 'Seek maximum growth potential'}
                </p>
              </div>
              {formData.riskTolerance === risk && (
                <CheckCircle className="text-burgundy" size={24} />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-800">Current Investments</h3>
      
      <div>
        <label className="block text-sm font-medium text-gray-700">Current Savings (CAD)</label>
        <input
          type="number"
          value={formData.currentSavings}
          onChange={(e) => setFormData({...formData, currentSavings: parseInt(e.target.value)})}
          min={0}
          step={1000}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-burgundy focus:ring focus:ring-burgundy focus:ring-opacity-50"
        />
      </div>

      <div className="bg-gray-50 p-4 rounded-lg">
        <p className="text-sm text-gray-600">
          {formData.currentSavings > 0
            ? `Your current investment portfolio is valued at $${formData.currentSavings.toLocaleString()}`
            : 'No current investments entered. This plan will help you start your investment journey.'}
        </p>
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-800">Financial Goals</h3>
      
      <div className="space-y-4">
        {[
          'Retirement',
          'Home purchase',
          'Education funding',
          'Wealth building',
          'Income generation',
          'Legacy planning'
        ].map((goal) => (
          <div
            key={goal}
            className={clsx(
              'p-4 rounded-lg border cursor-pointer transition-colors',
              formData.goals.includes(goal)
                ? 'border-burgundy bg-burgundy bg-opacity-5'
                : 'border-gray-200 hover:border-burgundy'
            )}
            onClick={() => {
              const newGoals = formData.goals.includes(goal)
                ? formData.goals.filter(g => g !== goal)
                : [...formData.goals, goal];
              setFormData({...formData, goals: newGoals});
            }}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium text-gray-900">{goal}</span>
              {formData.goals.includes(goal) && (
                <CheckCircle className="text-burgundy" size={24} />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderStep6 = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-800">Emergency Fund and Debt</h3>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-4">
            Do you have an emergency fund to cover 3-6 months of expenses?
          </label>
          <div className="grid grid-cols-2 gap-4">
            {['Yes', 'No'].map((option) => (
              <div
                key={option}
                className={clsx(
                  'p-4 rounded-lg border cursor-pointer transition-colors text-center',
                  (option === 'Yes' ? formData.hasEmergencyFund : !formData.hasEmergencyFund)
                    ? 'border-burgundy bg-burgundy bg-opacity-5'
                    : 'border-gray-200 hover:border-burgundy'
                )}
                onClick={() => setFormData({...formData, hasEmergencyFund: option === 'Yes'})}
              >
                {option}
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-4">
            Do you have high-interest debt (credit cards, loans, etc.)?
          </label>
          <div className="grid grid-cols-2 gap-4">
            {['Yes', 'No'].map((option) => (
              <div
                key={option}
                className={clsx(
                  'p-4 rounded-lg border cursor-pointer transition-colors text-center',
                  (option === 'Yes' ? formData.hasDebt : !formData.hasDebt)
                    ? 'border-burgundy bg-burgundy bg-opacity-5'
                    : 'border-gray-200 hover:border-burgundy'
                )}
                onClick={() => setFormData({...formData, hasDebt: option === 'Yes'})}
              >
                {option}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return renderStep1();
      case 2:
        return renderStep2();
      case 3:
        return renderStep3();
      case 4:
        return renderStep4();
      case 5:
        return renderStep5();
      case 6:
        return renderStep6();
      default:
        return null;
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="mb-8">
        <Progress.Root
          className="relative overflow-hidden bg-gray-200 rounded-full w-full h-2"
          value={(currentStep / totalSteps) * 100}
        >
          <Progress.Indicator
            className="bg-burgundy w-full h-full transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${100 - ((currentStep / totalSteps) * 100)}%)` }}
          />
        </Progress.Root>
        <div className="mt-2 text-sm text-gray-600">
          Step {currentStep} of {totalSteps}
        </div>
      </div>

      {renderCurrentStep()}

      <div className="mt-8 flex justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentStep === 1}
          className={clsx(
            'flex items-center px-4 py-2 rounded-md transition-colors',
            currentStep === 1
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          )}
        >
          <ChevronLeft size={20} className="mr-2" />
          Previous
        </button>

        <button
          onClick={handleNext}
          className="flex items-center px-4 py-2 bg-burgundy text-white rounded-md hover:bg-burgundy-dark transition-colors"
        >
          {currentStep === totalSteps ? 'Complete' : 'Next'}
          <ChevronRight size={20} className="ml-2" />
        </button>
      </div>
    </div>
  );
}