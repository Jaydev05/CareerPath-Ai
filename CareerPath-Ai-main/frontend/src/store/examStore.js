import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useExamStore = create(
  persist(
    (set) => ({
      // Stage 1 - Academic Marks
      academicMarks: {},
      setAcademicMarks: (marks) => set({ academicMarks: marks }),
      
      // Stage 1.5 - Aptitude Test
      aptitudeResult: null,
      setAptitudeResult: (result) => set({ aptitudeResult: result }),
      
      // Stage 2 - Technical Exams
      level1Result: null,
      level2Result: null,
      level3Result: null,
      setLevel1Result: (result) => set({ level1Result: result }),
      setLevel2Result: (result) => set({ level2Result: result }),
      setLevel3Result: (result) => set({ level3Result: result }),
      
      // Progress tracking
      completedStages: [],
      markStageComplete: (stage) => set((state) => ({
        completedStages: [...new Set([...state.completedStages, stage])]
      })),
      
      // Notes progress
      readNotes: [],
      markNoteAsRead: (noteId) => set((state) => ({
        readNotes: [...new Set([...state.readNotes, noteId])]
      })),
      
      // Reset all data
      resetAll: () => set({
        academicMarks: {},
        aptitudeResult: null,
        level1Result: null,
        level2Result: null,
        level3Result: null,
        completedStages: [],
        readNotes: []
      }),
    }),
    {
      name: 'exam-storage',
    }
  )
);

export default useExamStore;
