import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';

const ProblemSolving = ({ question, answer, onChange, questionNumber }) => {
  return (
    <Card className="mb-6">
      <CardContent className="p-6">
        <div className="mb-4">
          <span className="text-sm text-gray-500">Problem Solving Question {questionNumber}</span>
          <h3 className="text-lg font-medium text-gray-900 mt-2">{question}</h3>
        </div>

        <div>
          <Label className="text-sm text-gray-600 mb-2 block">
            Your Solution (Include algorithm, code, and explanation)
          </Label>
          <textarea
            value={answer || ''}
            onChange={(e) => onChange(e.target.value)}
            className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent resize-none font-mono text-sm"
            rows={12}
            placeholder="Write your solution here...\n\nExample:\n1. Algorithm/Approach:\n2. Code:\n3. Time Complexity:\n4. Space Complexity:"
            data-testid={`problem-answer-${questionNumber}`}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default ProblemSolving;
