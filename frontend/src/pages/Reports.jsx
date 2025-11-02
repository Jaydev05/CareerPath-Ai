import React from 'react';
import { motion } from 'framer-motion';
import { Award, Download, TrendingUp, Target, Brain, BookOpen } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import Sidebar from '@/components/layout/Sidebar';
import Navbar from '@/components/layout/Navbar';
import useExamStore from '@/store/examStore';
import { analyzeDomain } from '@/utils/helpers';

const Reports = () => {
  const { academicMarks, aptitudeResult, level1Result, level2Result, level3Result, completedStages } = useExamStore();

  const suggestedDomains = Object.keys(academicMarks).length > 0 ? analyzeDomain(academicMarks) : [];

  const handleDownloadPDF = () => {
    alert('Generating PDF report... This is a mock download.');
  };

  const overallProgress = (completedStages.length / 4) * 100;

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
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-orange-500 flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Performance Report</h2>
                  <p className="text-gray-600">Comprehensive analysis of your journey</p>
                </div>
              </div>
              <Button onClick={handleDownloadPDF}>
                <Download className="mr-2 w-4 h-4" />
                Download PDF
              </Button>
            </div>
          </motion.div>

          {/* Overall Progress */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
              <CardHeader>
                <CardTitle className="text-white">Overall Progress</CardTitle>
                <CardDescription className="text-blue-100">
                  {completedStages.length} of 4 stages completed
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Completion</span>
                      <span className="text-sm font-bold">{Math.round(overallProgress)}%</span>
                    </div>
                    <Progress value={overallProgress} className="h-3 bg-blue-300" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Suggested Domains */}
          {suggestedDomains.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <Card className="border-blue-200 bg-blue-50">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Target className="w-6 h-6 text-blue-600" />
                    <div>
                      <CardTitle className="text-blue-900">Recommended Career Domains</CardTitle>
                      <CardDescription className="text-blue-700">
                        Based on your academic performance and assessments
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {suggestedDomains.map((domain, index) => (
                      <div key={index} className="bg-white p-4 rounded-lg border border-blue-200">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">{domain}</h4>
                            <p className="text-xs text-gray-600">Primary recommendation</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Stage Results */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Stage 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle>Stage 1: Academic Marks</CardTitle>
                      <CardDescription>28 subjects analyzed</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {Object.keys(academicMarks).length > 0 ? (
                    <div>
                      <div className="mb-4">
                        <p className="text-3xl font-bold text-blue-600">
                          {(Object.values(academicMarks).reduce((a, b) => parseFloat(a) + parseFloat(b), 0) / Object.keys(academicMarks).length).toFixed(2)}%
                        </p>
                        <p className="text-sm text-gray-600">Average Score</p>
                      </div>
                      <Badge variant="success">Completed</Badge>
                    </div>
                  ) : (
                    <p className="text-gray-500">Not attempted yet</p>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Stage 1.5 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center">
                      <Brain className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle>Stage 1.5: Aptitude Test</CardTitle>
                      <CardDescription>30 MCQs in 45 minutes</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {aptitudeResult ? (
                    <div>
                      <div className="mb-4">
                        <p className="text-3xl font-bold text-purple-600">{aptitudeResult.percentage}%</p>
                        <p className="text-sm text-gray-600">Score - Grade {aptitudeResult.grade}</p>
                      </div>
                      <div className="flex gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Correct</p>
                          <p className="font-semibold text-green-600">{aptitudeResult.correct}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Incorrect</p>
                          <p className="font-semibold text-red-600">{aptitudeResult.incorrect}</p>
                        </div>
                      </div>
                      <Badge variant="success" className="mt-4">Completed</Badge>
                    </div>
                  ) : (
                    <p className="text-gray-500">Not attempted yet</p>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Level 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Level 1 - Foundation</CardTitle>
                  <CardDescription>Technical foundation exam</CardDescription>
                </CardHeader>
                <CardContent>
                  {level1Result ? (
                    <div>
                      <p className="text-3xl font-bold text-green-600 mb-2">{level1Result.percentage.toFixed(1)}%</p>
                      <p className="text-sm text-gray-600">Grade {level1Result.grade}</p>
                      <Badge variant="success" className="mt-4">Completed</Badge>
                    </div>
                  ) : (
                    <p className="text-gray-500">Not attempted yet</p>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Level 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Level 2 - Intermediate</CardTitle>
                  <CardDescription>Intermediate technical exam</CardDescription>
                </CardHeader>
                <CardContent>
                  {level2Result ? (
                    <div>
                      <p className="text-3xl font-bold text-green-600 mb-2">{level2Result.percentage.toFixed(1)}%</p>
                      <p className="text-sm text-gray-600">Grade {level2Result.grade}</p>
                      <Badge variant="success" className="mt-4">Completed</Badge>
                    </div>
                  ) : (
                    <p className="text-gray-500">Not attempted yet</p>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Level 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Level 3 - Advanced</CardTitle>
                  <CardDescription>Advanced technical exam</CardDescription>
                </CardHeader>
                <CardContent>
                  {level3Result ? (
                    <div>
                      <p className="text-3xl font-bold text-green-600 mb-2">{level3Result.percentage.toFixed(1)}%</p>
                      <p className="text-sm text-gray-600">Grade {level3Result.grade}</p>
                      <Badge variant="success" className="mt-4">Completed</Badge>
                    </div>
                  ) : (
                    <p className="text-gray-500">Not attempted yet</p>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
