import React from 'react';
import ExamTemplate from '@/components/exam/ExamTemplate';
import { level1Questions } from '@/data/examQuestions';
import useExamStore from '@/store/examStore';

const Level1 = () => {
  const { setLevel1Result, markStageComplete } = useExamStore();

  const handleComplete = (result) => {
    setLevel1Result(result);
  };

  return (
    <ExamTemplate
      level={1}
      title="Level 1 - Foundation Exam"
      description="Test your foundational knowledge in computer science"
      questions={level1Questions}
      onComplete={handleComplete}
    />
  );
};

export default Level1;
