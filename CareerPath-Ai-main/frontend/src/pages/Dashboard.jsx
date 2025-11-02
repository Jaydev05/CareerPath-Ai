import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Brain, FileText, Award, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import Sidebar from '@/components/layout/Sidebar';
import Navbar from '@/components/layout/Navbar';
import useExamStore from '@/store/examStore';

const Dashboard = () => {
  const navigate = useNavigate();
  const { completedStages, academicMarks, aptitudeResult, level1Result, level2Result, level3Result } = useExamStore();

  const stages = [
    {
      id: 'stage1',
      icon: BookOpen,
      title: 'Stage 1: Academic Marks',
      description: 'Enter marks from 28 subjects',
      path: '/stage1',
      isCompleted: completedStages.includes('stage1'),
      color: 'bg-blue-500',
      progress: Object.keys(academicMarks).length > 0 ? 100 : 0
    },
    {
      id: 'stage1.5',
      icon: Brain,
      title: 'Stage 1.5: Aptitude Test',
      description: '30 MCQs in 45 minutes',
      path: '/stage1.5',
      isCompleted: completedStages.includes('stage1.5'),
      color: 'bg-purple-500',
      progress: aptitudeResult ? 100 : 0
    },
    {
      id: 'stage2',
      icon: FileText,
      title: 'Stage 2: Technical Exams',
      description: '3 progressive exam levels',
      path: '/stage2',
      isCompleted: completedStages.includes('stage2'),
      color: 'bg-green-500',
      progress: (level1Result ? 33 : 0) + (level2Result ? 33 : 0) + (level3Result ? 34 : 0)
    },
    {
      id: 'stage3',
      icon: Award,
      title: 'Stage 3: AI Interview',
      description: 'Final assessment & report',
      path: '/stage3',
      isCompleted: completedStages.includes('stage3'),
      color: 'bg-orange-500',
      progress: 0
    }
  ];

  const overallProgress = (completedStages.length / stages.length) * 100;

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1">
        <Navbar />
        
        <div className="p-6" data-testid="student-dashboard">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Learning Journey</h2>
            <p className="text-gray-600">Complete all stages to discover your perfect career domain</p>
          </motion.div>

          {/* Overall Progress */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="mb-8">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Overall Progress</CardTitle>
                    <CardDescription>Track your journey through all stages</CardDescription>
                  </div>
                  <div className="text-4xl font-bold text-blue-600">
                    {Math.round(overallProgress)}%
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Progress value={overallProgress} className="h-3" />
                <div className="flex items-center justify-between mt-4">
                  <span className="text-sm text-gray-600">
                    {completedStages.length} of {stages.length} stages completed
                  </span>
                  <Badge variant={overallProgress === 100 ? 'success' : 'default'}>
                    {overallProgress === 100 ? 'All Complete!' : 'In Progress'}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Stage Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {stages.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 rounded-lg ${stage.color} flex items-center justify-center flex-shrink-0`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-xl">{stage.title}</CardTitle>
                            <CardDescription className="mt-1">{stage.description}</CardDescription>
                          </div>
                        </div>
                        {stage.isCompleted && (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Progress value={stage.progress} className="mb-4" />
                      <Button
                        onClick={() => navigate(stage.path)}
                        className="w-full"
                        variant={stage.isCompleted ? 'outline' : 'default'}
                        data-testid={`${stage.id}-btn`}
                      >
                        {stage.isCompleted ? 'Review' : 'Start Stage'}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid md:grid-cols-3 gap-6"
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{completedStages.length}</p>
                    <p className="text-sm text-gray-600">Stages Completed</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{stages.length - completedStages.length}</p>
                    <p className="text-sm text-gray-600">Remaining</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                    <Award className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{Math.round(overallProgress)}%</p>
                    <p className="text-sm text-gray-600">Overall Score</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
