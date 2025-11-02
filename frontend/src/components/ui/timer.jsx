import React, { useState, useEffect } from 'react';
import { formatTime } from '@/utils/helpers';
import { Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const Timer = ({ duration, onTimeUp }) => {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onTimeUp]);

  const getColor = () => {
    if (timeLeft > duration * 0.5) return 'success';
    if (timeLeft > duration * 0.2) return 'warning';
    return 'danger';
  };

  return (
    <Badge variant={getColor()} className="flex items-center gap-2 px-4 py-2">
      <Clock className="w-4 h-4" />
      <span className="text-lg font-mono">{formatTime(timeLeft)}</span>
    </Badge>
  );
};

export default Timer;
