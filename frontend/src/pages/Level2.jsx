import React from 'react';
import ExamTemplate from '@/components/exam/ExamTemplate';
import { level2Questions } from '@/data/examQuestions';
import useExamStore from '@/store/examStore';

const Level2 = () => {
  const { setLevel2Result } = useExamStore();

  const handleComplete = (result) => {
    setLevel2Result(result);
  };

  return (
    <ExamTemplate
      level={2}
      title="Level 2 - Intermediate Exam"
      description="Intermediate level technical assessment"
      questions={level2Questions}
      onComplete={handleComplete}
    />
  );
};

export default Level2;
