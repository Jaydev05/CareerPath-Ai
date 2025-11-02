import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Sidebar from '@/components/layout/Sidebar';
import Navbar from '@/components/layout/Navbar';
import ExamLevelCard from '@/components/exam/ExamLevelCard';
import useExamStore from '@/store/examStore';

const Stage2 = () => {
  const navigate = useNavigate();
  const { level1Result, level2Result, level3Result, completedStages } = useExamStore();

  const levels = [
    {
      level: 1,
      title: 'Level 1 - Foundation',
      description: 'Basic concepts: 20 MCQs, 3 Short Theory, 2 Problem Solving, 1 Personal Response',
      duration: 90,
      isUnlocked: true,
      isCompleted: !!level1Result,
      score: level1Result?.percentage,
      path: '/stage2/level1'
    },
    {
      level: 2,
      title: 'Level 2 - Intermediate',
      description: '25 MCQs, 2 Short + 1 Long Theory, 3 Aptitude, 2 Personal Response',
      duration: 90,
      isUnlocked: !!level1Result,
      isCompleted: !!level2Result,
      score: level2Result?.percentage,
      path: '/stage2/level2'
    },
    {
      level: 3,
      title: 'Level 3 - Advanced',
      description: '30 MCQs, 2 Long Theory, 5 Problem Solving, 3 Personal Response',
      duration: 90,
      isUnlocked: !!level2Result,
      isCompleted: !!level3Result,
      score: level3Result?.percentage,
      path: '/stage2/level3'
    }
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1">
        <Navbar />
        
        <div className="p-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-lg bg-green-500 flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Stage 2: Technical Exams</h2>
                <p className="text-gray-600">Three progressive levels to test your technical knowledge</p>
              </div>
            </div>
          </motion.div>

          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-900">Exam Structure</CardTitle>
                <CardDescription className="text-blue-700">
                  Each level builds upon the previous one. Complete Level 1 to unlock Level 2, and Level 2 to unlock Level 3.
                  Each exam has a 90-minute duration with a mix of MCQs, theory questions, problem-solving, and personal responses.
                </CardDescription>
              </CardHeader>
            </Card>
          </motion.div>

          {/* Level Cards */}
          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6">
            {levels.map((level, index) => (
              <motion.div
                key={level.level}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <ExamLevelCard
                  {...level}
                  onClick={() => level.isUnlocked && navigate(level.path)}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stage2;
