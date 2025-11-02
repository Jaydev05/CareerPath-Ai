import React from 'react';
import { motion } from 'framer-motion';
import { Check, Lock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/utils/cn';

const ExamLevelCard = ({ level, title, description, duration, isUnlocked, isCompleted, score, onClick }) => {
  return (
    <motion.div
      whileHover={isUnlocked ? { scale: 1.02 } : {}}
      whileTap={isUnlocked ? { scale: 0.98 } : {}}
    >
      <Card className={cn(
        "relative overflow-hidden",
        !isUnlocked && "opacity-60"
      )}>
        {!isUnlocked && (
          <div className="absolute inset-0 bg-gray-900/10 backdrop-blur-[1px] z-10 flex items-center justify-center">
            <div className="bg-white rounded-full p-4 shadow-lg">
              <Lock className="w-8 h-8 text-gray-400" />
            </div>
          </div>
        )}

        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">{title}</CardTitle>
              <CardDescription className="mt-2">{description}</CardDescription>
            </div>
            {isCompleted && (
              <Badge variant="success" className="flex items-center gap-1">
                <Check className="w-3 h-3" />
                Completed
              </Badge>
            )}
          </div>
        </CardHeader>

        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm text-gray-600">
              <span className="font-semibold">Duration:</span> {duration} minutes
            </div>
            {score !== undefined && (
              <div className="text-lg font-bold text-blue-600">
                Score: {score}%
              </div>
            )}
          </div>

          <Button
            onClick={onClick}
            disabled={!isUnlocked}
            className="w-full"
            data-testid={`start-level-${level}-btn`}
          >
            {isCompleted ? 'Retake Exam' : isUnlocked ? 'Start Exam' : 'Locked'}
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ExamLevelCard;
