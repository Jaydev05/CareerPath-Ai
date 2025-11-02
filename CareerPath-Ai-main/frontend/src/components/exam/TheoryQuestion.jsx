import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';

const TheoryQuestion = ({ question, answer, onChange, questionNumber, type = 'short' }) => {
  return (
    <Card className="mb-6">
      <CardContent className="p-6">
        <div className="mb-4">
          <span className="text-sm text-gray-500">
            {type === 'short' ? 'Short Answer' : 'Long Answer'} Question {questionNumber}
          </span>
          <h3 className="text-lg font-medium text-gray-900 mt-2">{question}</h3>
        </div>

        <div>
          <Label className="text-sm text-gray-600 mb-2 block">
            Your Answer ({type === 'short' ? '50-100 words' : '200-300 words'})
          </Label>
          <textarea
            value={answer || ''}
            onChange={(e) => onChange(e.target.value)}
            className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent resize-none"
            rows={type === 'short' ? 4 : 8}
            placeholder="Type your answer here..."
            data-testid={`theory-answer-${questionNumber}`}
          />
          <p className="text-xs text-gray-500 mt-2">
            {answer?.split(' ').filter(Boolean).length || 0} words
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default TheoryQuestion;
