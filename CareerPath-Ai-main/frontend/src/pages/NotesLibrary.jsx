import React from 'react';
import { motion } from 'framer-motion';
import { Library, Download, CheckCircle, BookOpen } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Sidebar from '@/components/layout/Sidebar';
import Navbar from '@/components/layout/Navbar';
import { notesLibrary } from '@/data/notesLibrary';
import useExamStore from '@/store/examStore';

const NotesLibrary = () => {
  const { readNotes, markNoteAsRead } = useExamStore();

  const handleDownload = (noteId) => {
    // Mock download
    alert(`Downloading ${notesLibrary.find(n => n.id === noteId).title}...`);
    markNoteAsRead(noteId);
  };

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
              <div className="w-12 h-12 rounded-lg bg-indigo-500 flex items-center justify-center">
                <Library className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Notes Library</h2>
                <p className="text-gray-600">Comprehensive study materials for 10 core subjects</p>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid md:grid-cols-3 gap-6 mb-8"
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{notesLibrary.length}</p>
                    <p className="text-sm text-gray-600">Total Subjects</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{readNotes.length}</p>
                    <p className="text-sm text-gray-600">Completed</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
                    <Library className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{notesLibrary.length * 100}</p>
                    <p className="text-sm text-gray-600">Total Pages</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Notes Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notesLibrary.map((note, index) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow relative">
                  {readNotes.includes(note.id) && (
                    <div className="absolute top-4 right-4 z-10">
                      <Badge variant="success" className="flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Read
                      </Badge>
                    </div>
                  )}

                  <CardHeader>
                    <div className={`w-full h-32 ${note.color} rounded-lg flex items-center justify-center mb-4`}>
                      <BookOpen className="w-12 h-12 text-white" />
                    </div>
                    <CardTitle>{note.title}</CardTitle>
                    <CardDescription>{note.description}</CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {note.topics.slice(0, 3).map((topic, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {topic}
                          </Badge>
                        ))}
                        {note.topics.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{note.topics.length - 3}
                          </Badge>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>{note.pages} pages</span>
                        <span>PDF</span>
                      </div>

                      <Button
                        onClick={() => handleDownload(note.id)}
                        className="w-full"
                        variant={readNotes.includes(note.id) ? 'outline' : 'default'}
                      >
                        <Download className="mr-2 w-4 h-4" />
                        {readNotes.includes(note.id) ? 'Download Again' : 'Download Notes'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotesLibrary;
