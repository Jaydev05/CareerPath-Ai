import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Clock, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import Sidebar from '@/components/layout/Sidebar';
import Navbar from '@/components/layout/Navbar';
import MCQCard from '@/components/exam/MCQCard';
import TheoryQuestion from '@/components/exam/TheoryQuestion';
import ProblemSolving from '@/components/exam/ProblemSolving';
import Timer from '@/components/ui/timer';
import useExamStore from '@/store/examStore';
import { shuffleArray } from '@/data/examQuestions';
import { calculatePercentage, getGrade } from '@/utils/helpers';

const ExamTemplate = ({ level, questions, title, description, onComplete }) => {
  const navigate = useNavigate();
  const [examStarted, setExamStarted] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [currentTab, setCurrentTab] = useState('mcqs');
  
  const [mcqAnswers, setMcqAnswers] = useState({});
  const [theoryAnswers, setTheoryAnswers] = useState({});
  const [problemAnswers, setProblemAnswers] = useState({});
  const [personalAnswers, setPersonalAnswers] = useState({});
  const [result, setResult] = useState(null);

  const EXAM_DURATION = 90 * 60; // 90 minutes

  const handleStartExam = () => {
    setExamStarted(true);
  };

  const handleMCQAnswer = (questionId, answerIndex) => {
    setMcqAnswers({ ...mcqAnswers, [questionId]: answerIndex });
  };

  const handleTheoryAnswer = (questionId, answer) => {
    setTheoryAnswers({ ...theoryAnswers, [questionId]: answer });
  };

  const handleProblemAnswer = (questionId, answer) => {
    setProblemAnswers({ ...problemAnswers, [questionId]: answer });
  };

  const handlePersonalAnswer = (questionId, answer) => {
    setPersonalAnswers({ ...personalAnswers, [questionId]: answer });
  };

  const handleSubmit = () => {
    // Calculate MCQ score
    let correctMCQs = 0;
    questions.mcqs.forEach(q => {
      if (mcqAnswers[q.id] === q.correctAnswer) {
        correctMCQs++;
      }
    });

    const mcqPercentage = calculatePercentage(correctMCQs, questions.mcqs.length);
    
    // Calculate overall completion
    const theoryCompleted = questions.shortTheory?.every(q => theoryAnswers[q.id]) || true;
    const longTheoryCompleted = questions.longTheory?.every(q => theoryAnswers[q.id]) || true;
    const problemCompleted = questions.problemSolving?.every(q => problemAnswers[q.id]) || true;
    const aptitudeCompleted = questions.aptitude?.every(q => mcqAnswers[q.id] !== undefined) || true;
    const personalCompleted = questions.personal?.every(q => personalAnswers[q.id]) || true;

    const totalAnswered = [
      theoryCompleted,
      longTheoryCompleted,
      problemCompleted,
      aptitudeCompleted,
      personalCompleted
    ].filter(Boolean).length;

    // Simplified scoring: MCQs are 70%, completion is 30%
    const completionScore = (totalAnswered / 5) * 100;
    const finalPercentage = (mcqPercentage * 0.7) + (completionScore * 0.3);
    const grade = getGrade(finalPercentage);

    const resultData = {
      mcqCorrect: correctMCQs,
      mcqTotal: questions.mcqs.length,
      mcqPercentage,
      percentage: finalPercentage,
      grade,
      timestamp: new Date().toISOString()
    };

    setResult(resultData);
    onComplete(resultData);
    setShowResult(true);
  };

  const handleTimeUp = () => {
    if (!showResult) {
      handleSubmit();
    }
  };

  const totalQuestions = 
    questions.mcqs.length +
    (questions.shortTheory?.length || 0) +
    (questions.longTheory?.length || 0) +
    (questions.problemSolving?.length || 0) +
    (questions.aptitude?.length || 0) +
    (questions.personal?.length || 0);

  const answeredQuestions = 
    Object.keys(mcqAnswers).length +
    Object.keys(theoryAnswers).length +
    Object.keys(problemAnswers).length +
    Object.keys(personalAnswers).length;

  const progress = (answeredQuestions / totalQuestions) * 100;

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
                  <CardTitle className="text-2xl">{title}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                      <h3 className="font-semibold text-blue-900 mb-4">Exam Structure</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-blue-600" />
                          <span className="text-blue-800">{questions.mcqs.length} MCQs</span>
                        </div>
                        {questions.shortTheory && (
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-blue-600" />
                            <span className="text-blue-800">{questions.shortTheory.length} Short Theory</span>
                          </div>
                        )}
                        {questions.longTheory && (
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-blue-600" />
                            <span className="text-blue-800">{questions.longTheory.length} Long Theory</span>
                          </div>
                        )}
                        {questions.problemSolving && (
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-blue-600" />
                            <span className="text-blue-800">{questions.problemSolving.length} Problem Solving</span>
                          </div>
                        )}
                        {questions.aptitude && (
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-blue-600" />
                            <span className="text-blue-800">{questions.aptitude.length} Aptitude</span>
                          </div>
                        )}
                        {questions.personal && (
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-blue-600" />
                            <span className="text-blue-800">{questions.personal.length} Personal Response</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2">
                          <Clock className="w-5 h-5 text-blue-600" />
                          <span className="text-blue-800">90 minutes duration</span>
                        </div>
                      </div>
                    </div>

                    <Button onClick={handleStartExam} className="w-full" size="lg">
                      Start Exam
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
                  <CardTitle className="text-3xl">Exam Completed!</CardTitle>
                  <CardDescription>Level {level} Results</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="text-center">
                      <p className="text-6xl font-bold text-blue-600 mb-2">{result.percentage.toFixed(1)}%</p>
                      <Badge variant="default" className="text-lg px-4 py-2">Grade: {result.grade}</Badge>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <Card className="bg-blue-50">
                        <CardContent className="p-4 text-center">
                          <p className="text-3xl font-bold text-blue-700">{result.mcqCorrect}/{result.mcqTotal}</p>
                          <p className="text-sm text-blue-600">MCQs Correct</p>
                        </CardContent>
                      </Card>
                      <Card className="bg-green-50">
                        <CardContent className="p-4 text-center">
                          <p className="text-3xl font-bold text-green-700">{result.mcqPercentage.toFixed(1)}%</p>
                          <p className="text-sm text-green-600">MCQ Score</p>
                        </CardContent>
                      </Card>
                    </div>

                    <Button onClick={() => navigate('/stage2')} className="w-full" size="lg">
                      Back to Stage 2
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
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <div className="p-6">
          {/* Header with Timer */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
              <p className="text-sm text-gray-600">Complete all sections</p>
            </div>
            <Timer duration={EXAM_DURATION} onTimeUp={handleTimeUp} />
          </div>

          {/* Progress */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Progress: {answeredQuestions}/{totalQuestions} questions
                </span>
                <span className="text-sm font-medium text-blue-600">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} />
            </CardContent>
          </Card>

          {/* Exam Tabs */}
          <Tabs value={currentTab} onValueChange={setCurrentTab}>
            <TabsList className="mb-6">
              <TabsTrigger value="mcqs">MCQs ({questions.mcqs.length})</TabsTrigger>
              {questions.shortTheory && <TabsTrigger value="theory">Theory</TabsTrigger>}
              {questions.longTheory && <TabsTrigger value="longTheory">Long Theory</TabsTrigger>}
              {questions.problemSolving && <TabsTrigger value="problem">Problem Solving</TabsTrigger>}
              {questions.aptitude && <TabsTrigger value="aptitude">Aptitude</TabsTrigger>}
              {questions.personal && <TabsTrigger value="personal">Personal</TabsTrigger>}
            </TabsList>

            <TabsContent value="mcqs">
              <div className="space-y-4">
                {questions.mcqs.map((q, index) => (
                  <MCQCard
                    key={q.id}
                    question={q.question}
                    options={q.options}
                    selectedAnswer={mcqAnswers[q.id]}
                    onSelect={(answer) => handleMCQAnswer(q.id, answer)}
                    questionNumber={index + 1}
                    total={questions.mcqs.length}
                  />
                ))}
              </div>
            </TabsContent>

            {questions.shortTheory && (
              <TabsContent value="theory">
                <div className="space-y-4">
                  {questions.shortTheory.map((q, index) => (
                    <TheoryQuestion
                      key={q.id}
                      question={q.question}
                      answer={theoryAnswers[q.id]}
                      onChange={(answer) => handleTheoryAnswer(q.id, answer)}
                      questionNumber={index + 1}
                      type="short"
                    />
                  ))}
                </div>
              </TabsContent>
            )}

            {questions.longTheory && (
              <TabsContent value="longTheory">
                <div className="space-y-4">
                  {questions.longTheory.map((q, index) => (
                    <TheoryQuestion
                      key={q.id}
                      question={q.question}
                      answer={theoryAnswers[q.id]}
                      onChange={(answer) => handleTheoryAnswer(q.id, answer)}
                      questionNumber={index + 1}
                      type="long"
                    />
                  ))}
                </div>
              </TabsContent>
            )}

            {questions.problemSolving && (
              <TabsContent value="problem">
                <div className="space-y-4">
                  {questions.problemSolving.map((q, index) => (
                    <ProblemSolving
                      key={q.id}
                      question={q.question}
                      answer={problemAnswers[q.id]}
                      onChange={(answer) => handleProblemAnswer(q.id, answer)}
                      questionNumber={index + 1}
                    />
                  ))}
                </div>
              </TabsContent>
            )}

            {questions.aptitude && (
              <TabsContent value="aptitude">
                <div className="space-y-4">
                  {questions.aptitude.map((q, index) => (
                    <MCQCard
                      key={q.id}
                      question={q.question}
                      options={q.options}
                      selectedAnswer={mcqAnswers[q.id]}
                      onSelect={(answer) => handleMCQAnswer(q.id, answer)}
                      questionNumber={index + 1}
                      total={questions.aptitude.length}
                    />
                  ))}
                </div>
              </TabsContent>
            )}

            {questions.personal && (
              <TabsContent value="personal">
                <div className="space-y-4">
                  {questions.personal.map((q, index) => (
                    <TheoryQuestion
                      key={q.id}
                      question={q.question}
                      answer={personalAnswers[q.id]}
                      onChange={(answer) => handlePersonalAnswer(q.id, answer)}
                      questionNumber={index + 1}
                      type="long"
                    />
                  ))}
                </div>
              </TabsContent>
            )}
          </Tabs>

          {/* Submit Button */}
          <div className="mt-6">
            <Button onClick={handleSubmit} className="w-full" size="lg">
              Submit Exam
              <CheckCircle className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamTemplate;
