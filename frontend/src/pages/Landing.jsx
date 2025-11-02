import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Brain, FileText, Award, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Footer from '@/components/layout/Footer';

const Landing = () => {
  const navigate = useNavigate();

  const stages = [
    {
      icon: BookOpen,
      title: 'Stage 1: Academic Analysis',
      description: 'Enter your marks from 28 core subjects to help us understand your academic strengths',
      color: 'text-blue-600'
    },
    {
      icon: Brain,
      title: 'Stage 1.5: Aptitude Test',
      description: '30 carefully designed MCQs to assess your logical reasoning and problem-solving skills',
      color: 'text-purple-600'
    },
    {
      icon: FileText,
      title: 'Stage 2: Technical Exams',
      description: 'Three progressive levels testing foundation, intermediate, and advanced technical knowledge',
      color: 'text-green-600'
    },
    {
      icon: Award,
      title: 'Stage 3: AI Interview & Report',
      description: 'Final AI-powered interview and comprehensive career domain recommendation report',
      color: 'text-orange-600'
    }
  ];

  const features = [
    'AI-Powered Career Recommendations',
    'Comprehensive Multi-Stage Assessment',
    'Technical Knowledge Evaluation',
    'Extensive Notes Library',
    'Personalized Learning Path',
    'Detailed Performance Reports'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto px-4 py-20"
      >
        <div className="text-center max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold text-gray-900 mb-6"
          >
            Discover Your Perfect
            <span className="text-blue-600"> Career Domain</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-gray-600 mb-8"
          >
            AI-driven platform helping students find their ideal career path through
            comprehensive assessments, technical exams, and personalized recommendations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex gap-4 justify-center"
          >
            <Button
              size="lg"
              onClick={() => navigate('/auth')}
              className="text-lg px-8 py-6"
              data-testid="get-started-btn"
            >
              Get Started
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/auth?mode=demo')}
              className="text-lg px-8 py-6"
            >
              Try Demo
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Features Grid */}
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto mb-20"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-2 text-gray-700"
            >
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
              <span className="text-sm">{feature}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Stages Section */}
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-center mb-12"
          >
            Four-Stage Assessment Process
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-6">
            {stages.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className={`w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center mb-4 ${stage.color}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <CardTitle>{stage.title}</CardTitle>
                      <CardDescription>{stage.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="container mx-auto px-4 py-20"
      >
        <div className="max-w-3xl mx-auto text-center bg-blue-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Path?</h2>
          <p className="text-blue-100 mb-8">
            Join thousands of students who have discovered their perfect career domain
          </p>
          <Button
            size="lg"
            variant="outline"
            onClick={() => navigate('/auth')}
            className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6"
          >
            Start Your Journey
          </Button>
        </div>
      </motion.div>

      <Footer />
    </div>
  );
};

export default Landing;
