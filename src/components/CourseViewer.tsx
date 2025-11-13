import React, { useState } from 'react';
import { ArrowLeft, PlayCircle, CheckCircle, Clock, Award } from 'lucide-react';
import { Course, Lesson } from '../types/course';
import LessonViewer from './LessonViewer';

interface CourseViewerProps {
  course: Course;
  onBack: () => void;
}

export default function CourseViewer({ course, onBack }: CourseViewerProps) {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());

  const handleLessonComplete = (lessonId: string, score?: number) => {
    setCompletedLessons(prev => new Set([...prev, lessonId]));
  };

  if (selectedLesson) {
    return (
      <LessonViewer
        course={course}
        lesson={selectedLesson}
        onBack={() => setSelectedLesson(null)}
        onComplete={handleLessonComplete}
      />
    );
  }

  const progressPercentage = (completedLessons.size / course.lessons.length) * 100;

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-start space-x-6">
            <button
              onClick={onBack}
              className="text-gray-400 hover:text-white transition-colors mt-2"
            >
              <ArrowLeft className="h-6 w-6" />
            </button>
            
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-48 h-32 object-cover rounded-lg"
            />
            
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {course.category}
                </span>
                <span className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-sm">
                  {course.level}
                </span>
              </div>
              
              <h1 className="text-3xl font-bold text-white mb-3">{course.title}</h1>
              <p className="text-gray-300 mb-4 max-w-2xl">{course.description}</p>
              
              <div className="flex items-center space-x-6 text-sm text-gray-400 mb-4">
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Award className="h-4 w-4" />
                  <span>by {course.instructor}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <PlayCircle className="h-4 w-4" />
                  <span>{course.lessons.length} lessons</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="max-w-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-300">Course Progress</span>
                  <span className="text-sm text-gray-400">{Math.round(progressPercentage)}%</span>
                </div>
                <div className="w-full h-3 bg-gray-700 rounded-full">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full transition-all duration-500"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lessons List */}
      <div className="max-w-7xl mx-auto p-6">
        <h2 className="text-2xl font-bold text-white mb-6">Course Content</h2>
        
        <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
          {course.lessons.map((lesson, index) => {
            const isCompleted = completedLessons.has(lesson.id);
            const isUnlocked = index === 0 || completedLessons.has(course.lessons[index - 1].id);
            
            return (
              <div
                key={lesson.id}
                className={`border-b border-gray-700 last:border-b-0 ${
                  !isUnlocked ? 'opacity-50' : ''
                }`}
              >
                <button
                  onClick={() => isUnlocked && setSelectedLesson(lesson)}
                  disabled={!isUnlocked}
                  className="w-full text-left p-6 hover:bg-gray-700/50 transition-colors disabled:cursor-not-allowed"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isCompleted 
                          ? 'bg-green-600 text-white' 
                          : isUnlocked
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-600 text-gray-400'
                      }`}>
                        {isCompleted ? (
                          <CheckCircle className="h-5 w-5" />
                        ) : (
                          <PlayCircle className="h-5 w-5" />
                        )}
                      </div>
                      
                      <div>
                        <h3 className="text-white font-medium mb-1">{lesson.title}</h3>
                        <p className="text-gray-400 text-sm">{lesson.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{lesson.duration}</span>
                      </div>
                      {isCompleted && (
                        <div className="flex items-center space-x-1 text-green-400">
                          <CheckCircle className="h-4 w-4" />
                          <span>Completed</span>
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Course Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <PlayCircle className="h-6 w-6 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{course.lessons.length}</p>
                <p className="text-gray-400 text-sm">Total Lessons</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{completedLessons.size}</p>
                <p className="text-gray-400 text-sm">Completed</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Award className="h-6 w-6 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{Math.round(progressPercentage)}%</p>
                <p className="text-gray-400 text-sm">Progress</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}