// Format time in MM:SS
export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

// Calculate percentage
export const calculatePercentage = (obtained, total) => {
  return total > 0 ? ((obtained / total) * 100).toFixed(2) : 0;
};

// Get grade based on percentage
export const getGrade = (percentage) => {
  if (percentage >= 90) return 'A+';
  if (percentage >= 80) return 'A';
  if (percentage >= 70) return 'B+';
  if (percentage >= 60) return 'B';
  if (percentage >= 50) return 'C';
  if (percentage >= 40) return 'D';
  return 'F';
};

// Get progress color
export const getProgressColor = (percentage) => {
  if (percentage >= 80) return 'bg-green-500';
  if (percentage >= 60) return 'bg-blue-500';
  if (percentage >= 40) return 'bg-yellow-500';
  return 'bg-red-500';
};

// Generate random ID
export const generateId = () => {
  return Math.random().toString(36).substring(2, 9);
};

// Validate email
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Calculate exam score
export const calculateExamScore = (answers, correctAnswers) => {
  let correct = 0;
  Object.keys(answers).forEach(key => {
    if (answers[key] === correctAnswers[key]) {
      correct++;
    }
  });
  return correct;
};

// Format date
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Analyze domain from marks
export const analyzeDomain = (marks) => {
  const domains = {
    'Data Science & AI': ['machineLearning', 'ai', 'bda', 'math1', 'math2', 'math3'],
    'Blockchain & Distributed Systems': ['blockchain', 'computerNetworks', 'dbms', 'cloudComputing'],
    'Web Development': ['cProg', 'oopJava', 'dbms', 'devEng', 'cloudComputing'],
    'Systems & Networks': ['compArch', 'computerNetworks', 'cloudComputing'],
    'Core Computer Science': ['dataStructures', 'toc', 'compilerDesign', 'softwareEng']
  };

  const domainScores = {};
  
  Object.keys(domains).forEach(domain => {
    const subjects = domains[domain];
    const totalMarks = subjects.reduce((sum, subject) => {
      return sum + (parseFloat(marks[subject]) || 0);
    }, 0);
    domainScores[domain] = totalMarks / subjects.length;
  });

  // Sort domains by score
  const sortedDomains = Object.entries(domainScores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2);

  return sortedDomains.map(([domain]) => domain);
};
