import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Brain, ArrowRight, ArrowLeft, CheckCircle, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Sidebar from '@/components/layout/Sidebar';
import Navbar from '@/components/layout/Navbar';
import MCQCard from '@/components/exam/MCQCard';
import Timer from '@/components/ui/timer';
import useExamStore from '@/store/examStore';
import { aptitudeQuestions, shuffleQuestions } from '@/data/aptitudeQuestions';
import { calculatePercentage, getGrade } from '@/utils/helpers';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const Stage15 = () => {
  const navigate = useNavigate();
  const { setAptitudeResult, markStageComplete } = useExamStore();
  const [examStarted, setExamStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState(null);

  const EXAM_DURATION = 45 * 60; // 45 minutes in seconds

  const startExam = () => {
    const shuffled = shuffleQuestions(aptitudeQuestions);
    setQuestions(shuffled);
    setExamStarted(true);
  };

  const handleAnswer = (questionId, answerIndex) => {
    setAnswers({ ...answers, [questionId]: answerIndex });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    // Calculate score
    let correct = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correct++;
      }
    });

    const percentage = calculatePercentage(correct, questions.length);
    const grade = getGrade(percentage);

    const resultData = {
      total: questions.length,
      correct,
      incorrect: questions.length - correct,
      percentage,
      grade,
      timestamp: new Date().toISOString()
    };

    setResult(resultData);
    setAptitudeResult(resultData);
    setShowResult(true);
  };

  const handleTimeUp = () => {
    if (!showResult) {
      handleSubmit();
    }
  };

  const handleContinue = () => {
    markStageComplete('stage1.5');
    navigate('/stage2');
  };

  const progress = (Object.keys(answers).length / questions.length) * 100;

  // Intro Screen
  if (!examStarted) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1">
          <Navbar />
          <div className="p-6 max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-lg bg-purple-500 flex items-center justify-center">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">Stage 1.5: Aptitude Test</CardTitle>
                      <CardDescription>Logical Reasoning & Problem Solving</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                      <h3 className="font-semibold text-blue-900 mb-4">Test Instructions</h3>
                      <ul className="space-y-2 text-blue-800">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                          <span><strong>30 questions</strong> - 10 Easy, 15 Medium, 5 Hard</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Clock className="w-5 h-5 mt-0.5 flex-shrink-0" />
                          <span><strong>45 minutes</strong> total duration</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                          <span>Questions are <strong>shuffled randomly</strong></span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                          <span>You can navigate between questions</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                          <span>Submit when you're ready or time will auto-submit</span>
                        </li>
                      </ul>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <Card className="border-green-200 bg-green-50">
                        <CardContent className="p-4 text-center">
                          <p className="text-3xl font-bold text-green-700">10</p>
                          <p className="text-sm text-green-600">Easy Questions</p>
                        </CardContent>
                      </Card>
                      <Card className="border-yellow-200 bg-yellow-50">
                        <CardContent className="p-4 text-center">
                          <p className="text-3xl font-bold text-yellow-700">15</p>
                          <p className="text-sm text-yellow-600">Medium Questions</p>
                        </CardContent>
                      </Card>
                      <Card className="border-red-200 bg-red-50">
                        <CardContent className="p-4 text-center">
                          <p className="text-3xl font-bold text-red-700">5</p>
                          <p className="text-sm text-red-600">Hard Questions</p>
                        </CardContent>
                      </Card>
                    </div>

                    <Button onClick={startExam} className="w-full" size="lg" data-testid="start-aptitude-btn">
                      Start Aptitude Test
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  // Result Screen
  if (showResult && result) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1">
          <Navbar />
          <div className="p-6 max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <Card>
                <CardHeader className="text-center">
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <CardTitle className="text-3xl">Test Completed!</CardTitle>
                  <CardDescription>Here are your results</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="text-center">
                      <p className="text-6xl font-bold text-blue-600 mb-2">{result.percentage}%</p>
                      <Badge variant="default" className="text-lg px-4 py-2">Grade: {result.grade}</Badge>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <Card className="bg-gray-50">
                        <CardContent className="p-4 text-center">
                          <p className="text-3xl font-bold text-gray-900">{result.total}</p>
                          <p className="text-sm text-gray-600">Total Questions</p>
                        </CardContent>
                      </Card>
                      <Card className="bg-green-50">
                        <CardContent className="p-4 text-center">
                          <p className="text-3xl font-bold text-green-700">{result.correct}</p>
                          <p className="text-sm text-green-600">Correct Answers</p>
                        </CardContent>
                      </Card>
                      <Card className="bg-red-50">
                        <CardContent className="p-4 text-center">
                          <p className="text-3xl font-bold text-red-700">{result.incorrect}</p>
                          <p className="text-sm text-red-600">Incorrect Answers</p>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
                      <p className="text-blue-900">
                        Great job! Your aptitude assessment is complete. Continue to Stage 2 for technical exams.
                      </p>
                    </div>

                    <Button onClick={handleContinue} className="w-full" size="lg">
                      Continue to Stage 2
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  // Exam Screen
  const currentQ = questions[currentQuestion];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <div className="p-6 max-w-4xl mx-auto">
          {/* Header with Timer */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Aptitude Test</h2>
              <p className="text-sm text-gray-600">Answer all questions carefully</p>
            </div>
            <Timer duration={EXAM_DURATION} onTimeUp={handleTimeUp} />
          </div>

          {/* Progress */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Progress: {Object.keys(answers).length}/{questions.length} answered
                </span>
                <span className="text-sm font-medium text-blue-600">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} />
            </CardContent>
          </Card>

          {/* Question */}
          {currentQ && (
            <MCQCard
              question={currentQ.question}
              options={currentQ.options}
              selectedAnswer={answers[currentQ.id]}
              onSelect={(index) => handleAnswer(currentQ.id, index)}
              questionNumber={currentQuestion + 1}
              total={questions.length}
            />
          )}

          {/* Navigation */}
          <div className="flex gap-4">
            <Button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              variant="outline"
              className="flex-1"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Previous
            </Button>
            
            {currentQuestion === questions.length - 1 ? (
              <Button
                onClick={handleSubmit}
                className="flex-1"
                data-testid="submit-aptitude-btn"
              >
                Submit Test
                <CheckCircle className="ml-2 w-4 h-4" />
              </Button>
            ) : (
              <Button onClick={handleNext} className="flex-1">
                Next
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stage15;
