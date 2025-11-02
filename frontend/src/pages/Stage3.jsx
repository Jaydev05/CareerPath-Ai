import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Video, Mic, Play, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Sidebar from '@/components/layout/Sidebar';
import Navbar from '@/components/layout/Navbar';
import { Badge } from '@/components/ui/badge';

const Stage3 = () => {
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [micEnabled, setMicEnabled] = useState(false);

  const mockQuestions = [
    'Tell me about yourself and your academic background.',
    'What are your career goals for the next 5 years?',
    'Describe a challenging project you worked on.',
    'Why are you interested in this particular domain?',
    'What are your strongest technical skills?'
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1">
        <Navbar />
        
        <div className="p-6 max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Card className="bg-gradient-to-r from-orange-500 to-red-500 text-white border-none">
              <CardHeader>
                <CardTitle className="text-white text-2xl">Stage 3: AI Interview</CardTitle>
                <CardDescription className="text-orange-100">
                  Final assessment with AI-powered interview (Placeholder)
                </CardDescription>
              </CardHeader>
            </Card>
          </motion.div>

          {/* Coming Soon Notice */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <Card className="border-yellow-200 bg-yellow-50">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-yellow-900 mb-2">Feature Under Development</h3>
                    <p className="text-yellow-800">
                      The AI Interview feature is currently being developed. This page shows a preview of the interface.
                      Once completed, it will include real-time AI-powered video interviews with speech recognition and analysis.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Interview Setup */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <Card>
              <CardHeader>
                <CardTitle>Interview Setup</CardTitle>
                <CardDescription>Enable camera and microphone for the interview</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Camera Preview */}
                  <div>
                    <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center mb-4">
                      {cameraEnabled ? (
                        <div className="text-white text-center">
                          <Video className="w-16 h-16 mx-auto mb-2" />
                          <p>Camera Preview (Mock)</p>
                        </div>
                      ) : (
                        <div className="text-gray-500 text-center">
                          <Video className="w-16 h-16 mx-auto mb-2" />
                          <p>Camera Disabled</p>
                        </div>
                      )}
                    </div>
                    <Button
                      onClick={() => setCameraEnabled(!cameraEnabled)}
                      variant={cameraEnabled ? 'default' : 'outline'}
                      className="w-full"
                    >
                      <Video className="mr-2 w-4 h-4" />
                      {cameraEnabled ? 'Disable Camera' : 'Enable Camera'}
                    </Button>
                  </div>

                  {/* Microphone */}
                  <div>
                    <Button
                      onClick={() => setMicEnabled(!micEnabled)}
                      variant={micEnabled ? 'default' : 'outline'}
                      className="w-full"
                    >
                      <Mic className="mr-2 w-4 h-4" />
                      {micEnabled ? 'Disable Microphone' : 'Enable Microphone'}
                    </Button>
                  </div>

                  {/* Status */}
                  <div className="flex gap-4">
                    <Badge variant={cameraEnabled ? 'success' : 'secondary'}>
                      Camera: {cameraEnabled ? 'Ready' : 'Not Ready'}
                    </Badge>
                    <Badge variant={micEnabled ? 'success' : 'secondary'}>
                      Mic: {micEnabled ? 'Ready' : 'Not Ready'}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Sample Questions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-8"
          >
            <Card>
              <CardHeader>
                <CardTitle>Sample Interview Questions</CardTitle>
                <CardDescription>Preview of questions you might be asked</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {mockQuestions.map((question, index) => (
                    <li key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-semibold flex-shrink-0">
                        {index + 1}
                      </div>
                      <p className="text-gray-700">{question}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          {/* Start Button */}
          <Button
            disabled={!cameraEnabled || !micEnabled}
            className="w-full"
            size="lg"
          >
            <Play className="mr-2 w-5 h-5" />
            Start AI Interview (Coming Soon)
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Stage3;
