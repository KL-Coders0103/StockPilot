import React from 'react';
import { Check } from 'lucide-react';

export interface StepItem {
  label: string;
  description?: string;
}

export interface StepperProps {
  steps: StepItem[];
  currentStep: number;
  className?: string;
}

export const Stepper: React.FC<StepperProps> = ({
  steps,
  currentStep,
  className = '',
}) => (
  <div className={`sp-stepper ${className}`} aria-label="Progress steps">
    {steps.map((step, index) => {
      const isComplete = index < currentStep;
      const isCurrent = index === currentStep;
      return (
        <div key={step.label} className="sp-stepper__item">
          <span
            className={`sp-stepper__circle ${
              isComplete
                ? 'sp-stepper__circle--complete'
                : isCurrent
                ? 'sp-stepper__circle--current'
                : ''
            }`}
            aria-current={isCurrent ? 'step' : undefined}
          >
            {isComplete ? <Check size={14} /> : index + 1}
          </span>
          <span
            className={`sp-stepper__label ${
              isComplete
                ? 'sp-stepper__label--complete'
                : isCurrent
                ? 'sp-stepper__label--current'
                : ''
            }`}
          >
            {step.label}
          </span>
          {index < steps.length - 1 && (
            <span
              className={`sp-stepper__line ${isComplete ? 'sp-stepper__line--complete' : ''}`}
              aria-hidden="true"
            />
          )}
        </div>
      );
    })}
  </div>
);

export default Stepper;
