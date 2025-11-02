import React from 'react';
import ExamTemplate from '@/components/exam/ExamTemplate';
import { level3Questions } from '@/data/examQuestions';
import useExamStore from '@/store/examStore';

const Level3 = () => {
  const { setLevel3Result, markStageComplete } = useExamStore();

  const handleComplete = (result) => {
    setLevel3Result(result);
    markStageComplete('stage2');
  };

  return (
    <ExamTemplate
      level={3}
      title="Level 3 - Advanced Exam"
      description="Advanced technical concepts and system design"
      questions={level3Questions}
      onComplete={handleComplete}
    />
  );
};

export default Level3;
