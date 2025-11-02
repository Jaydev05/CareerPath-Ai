export const subjects = [
  // All subjects (no semester grouping in UI)
  { id: 'math1', name: 'Mathematics I', semester: 1 },
  { id: 'chemistry', name: 'Chemistry', semester: 1 },
  { id: 'physics', name: 'Physics', semester: 1 },
  { id: 'engMech', name: 'Engineering Mechanics', semester: 1 },
  { id: 'cProg', name: 'C Programming', semester: 1 },
  { id: 'commSkills', name: 'Communication Skills', semester: 1 },
  { id: 'engGraphics', name: 'Engineering Graphics', semester: 1 },
  
  { id: 'math2', name: 'Mathematics II', semester: 2 },
  { id: 'discreteMath', name: 'Discrete Mathematics', semester: 2 },
  { id: 'dataStructures', name: 'Data Structures', semester: 2 },
  { id: 'compArch', name: 'Computer Architecture & Organization', semester: 2 },
  
  { id: 'math3', name: 'Mathematics III', semester: 3 },
  { id: 'oopJava', name: 'OOP in Java', semester: 3 },
  { id: 'dbms', name: 'Database Systems', semester: 3 },
  { id: 'toc', name: 'Theory of Computation', semester: 3 },
  
  { id: 'softwareEng', name: 'Software Engineering', semester: 4 },
  { id: 'numericalMethods', name: 'Numerical Methods', semester: 4 },
  { id: 'economics', name: 'Economics & Management', semester: 4 },
  { id: 'compilerDesign', name: 'Compiler Design', semester: 4 },
  
  { id: 'computerNetworks', name: 'Computer Networks', semester: 5 },
  { id: 'machineLearning', name: 'Machine Learning', semester: 5 },
  { id: 'iot', name: 'IoT', semester: 5 },
  { id: 'devEng', name: 'Development Engineering', semester: 5 },
  
  { id: 'uhv', name: 'UHV', semester: 6 },
  { id: 'designThinking', name: 'Design Thinking', semester: 6 },
  { id: 'cloudComputing', name: 'Cloud Computing', semester: 6 },
  { id: 'ai', name: 'AI', semester: 6 },
  { id: 'bda', name: 'Big Data Analysis', semester: 6 },
  { id: 'blockchain', name: 'Blockchain', semester: 6 },
];

// Note: groupedSubjects is no longer used in Stage1, but kept for backward compatibility
export const groupedSubjects = subjects.reduce((acc, subject) => {
  if (!acc[subject.semester]) {
    acc[subject.semester] = [];
  }
  acc[subject.semester].push(subject);
  return acc;
}, {});
