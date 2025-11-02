import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ArrowRight, Save } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Sidebar from '@/components/layout/Sidebar';
import Navbar from '@/components/layout/Navbar';
import useExamStore from '@/store/examStore';
import { subjects, groupedSubjects } from '@/data/subjects';
import { analyzeDomain } from '@/utils/helpers';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

const Stage1 = () => {
  const navigate = useNavigate();
  const { academicMarks, setAcademicMarks, markStageComplete } = useExamStore();
  const [marks, setMarks] = useState(academicMarks || {});
  const [suggestedDomains, setSuggestedDomains] = useState([]);

  const handleMarkChange = (subjectId, value) => {
    const numValue = parseFloat(value);
    if (value === '' || (numValue >= 0 && numValue <= 100)) {
      setMarks({ ...marks, [subjectId]: value });
    }
  };

  const handleAnalyze = () => {
    const allFilled = subjects.every(subject => marks[subject.id] && parseFloat(marks[subject.id]) >= 0);
    
    if (!allFilled) {
      alert('Please fill all subject marks before analyzing');
      return;
    }

    const domains = analyzeDomain(marks);
    setSuggestedDomains(domains);
  };

  const handleSubmit = () => {
    const allFilled = subjects.every(subject => marks[subject.id] && parseFloat(marks[subject.id]) >= 0);
    
    if (!allFilled) {
      alert('Please fill all subject marks');
      return;
    }

    setAcademicMarks(marks);
    markStageComplete('stage1');
    navigate('/stage1.5');
  };

  const totalMarks = Object.values(marks).reduce((sum, mark) => sum + (parseFloat(mark) || 0), 0);
  const averageMarks = totalMarks / subjects.length || 0;
  const progress = (Object.keys(marks).filter(key => marks[key] !== '').length / subjects.length) * 100;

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
              <div className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Stage 1: Academic Marks Entry</h2>
                <p className="text-gray-600">Enter your marks for all 28 subjects</p>
              </div>
            </div>
          </motion.div>

          {/* Progress Card */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Progress</p>
                  <p className="text-2xl font-bold text-blue-600">{Math.round(progress)}%</p>
                  <p className="text-xs text-gray-500">{Object.keys(marks).filter(k => marks[k]).length}/{subjects.length} subjects</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Average Marks</p>
                  <p className="text-2xl font-bold text-green-600">{averageMarks.toFixed(2)}</p>
                  <p className="text-xs text-gray-500">Out of 100</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Marks</p>
                  <p className="text-2xl font-bold text-purple-600">{totalMarks.toFixed(0)}</p>
                  <p className="text-xs text-gray-500">Out of {subjects.length * 100}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Subjects by Semester */}
          {Object.keys(groupedSubjects).sort().map((semester) => (
            <motion.div
              key={semester}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: parseInt(semester) * 0.1 }}
              className="mb-6"
            >
              <Card>
                <CardHeader>
                  <CardTitle>Semester {semester}</CardTitle>
                  <CardDescription>
                    {groupedSubjects[semester].length} subjects
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {groupedSubjects[semester].map((subject) => (
                      <div key={subject.id}>
                        <Label htmlFor={subject.id}>{subject.name}</Label>
                        <Input
                          id={subject.id}
                          type="number"
                          min="0"
                          max="100"
                          placeholder="Enter marks (0-100)"
                          value={marks[subject.id] || ''}
                          onChange={(e) => handleMarkChange(subject.id, e.target.value)}
                          className="mt-1"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}

          {/* Analysis Section */}
          {suggestedDomains.length > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-6"
            >
              <Card className="border-blue-200 bg-blue-50">
                <CardHeader>
                  <CardTitle className="text-blue-900">Predicted Career Domains</CardTitle>
                  <CardDescription className="text-blue-700">
                    Based on your academic performance
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-3">
                    {suggestedDomains.map((domain, index) => (
                      <Badge key={index} variant="default" className="text-base px-4 py-2">
                        {index + 1}. {domain}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-sm text-blue-700 mt-4">
                    These are preliminary suggestions. Complete all stages for accurate recommendations.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button
              onClick={handleAnalyze}
              variant="outline"
              disabled={progress < 100}
              className="flex-1"
            >
              <Save className="mr-2 w-4 h-4" />
              Analyze Marks
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={progress < 100}
              className="flex-1"
              data-testid="submit-stage1-btn"
            >
              Continue to Aptitude Test
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stage1;
