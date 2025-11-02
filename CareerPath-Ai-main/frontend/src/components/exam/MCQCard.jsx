import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { cn } from '@/utils/cn';

const MCQCard = ({ question, options, selectedAnswer, onSelect, questionNumber, total }) => {
  return (
    <Card className="mb-6">
      <CardContent className="p-6">
        <div className="mb-4">
          <span className="text-sm text-gray-500">Question {questionNumber} of {total}</span>
          <h3 className="text-lg font-medium text-gray-900 mt-2">{question}</h3>
        </div>

        <div className="space-y-3">
          {options.map((option, index) => (
            <div
              key={index}
              onClick={() => onSelect(index)}
              className={cn(
                "flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all",
                selectedAnswer === index
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
              )}
              data-testid={`mcq-option-${index}`}
            >
              <div
                className={cn(
                  "w-6 h-6 rounded-full border-2 flex items-center justify-center mr-3 flex-shrink-0",
                  selectedAnswer === index
                    ? "border-blue-600 bg-blue-600"
                    : "border-gray-300"
                )}
              >
                {selectedAnswer === index && (
                  <div className="w-2 h-2 bg-white rounded-full" />
                )}
              </div>
              <Label className="cursor-pointer flex-1">{option}</Label>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default MCQCard;
