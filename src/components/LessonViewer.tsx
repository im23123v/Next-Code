import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, PlayCircle } from 'lucide-react';
import { Lesson, Course } from '../types/course';
import VideoPlayer from './VideoPlayer';
import AdvancedCodeEditor from './AdvancedCodeEditor';
import Quiz from './Quiz';

interface LessonViewerProps {
  course: Course;
  lesson: Lesson;
  onBack: () => void;
  onComplete: (lessonId: string, score?: number) => void;
}

export default function LessonViewer({ course, lesson, onBack, onComplete }: LessonViewerProps) {
  const [currentTab, setCurrentTab] = useState<'video' | 'practice' | 'quiz'>('video');
  const [videoCompleted, setVideoCompleted] = useState(false);
  const [codeSubmitted, setCodeSubmitted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [userCode, setUserCode] = useState(lesson.codeTemplate);

  const handleVideoComplete = () => {
    setVideoCompleted(true);
    setCurrentTab('practice');
  };

  const handleCodeSubmit = (code: string) => {
    setCodeSubmitted(true);
    setUserCode(code);
  };

  const handleQuizComplete = (score: number) => {
    setQuizCompleted(true);
    onComplete(lesson.id, score);
  };

  const canAccessTab = (tab: 'video' | 'practice' | 'quiz') => {
    switch (tab) {
      case 'video':
        return true;
      case 'practice':
        return videoCompleted;
      case 'quiz':
        return videoCompleted && codeSubmitted;
      default:
        return false;
    }
  };

  const getTabIcon = (tab: 'video' | 'practice' | 'quiz') => {
    switch (tab) {
      case 'video':
        return videoCompleted ? CheckCircle : PlayCircle;
      case 'practice':
        return codeSubmitted ? CheckCircle : PlayCircle;
      case 'quiz':
        return quizCompleted ? CheckCircle : PlayCircle;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-6 w-6" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-white">{lesson.title}</h1>
              <p className="text-gray-400 text-sm">{course.title}</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-400">Duration: {lesson.duration}</span>
            <div className="flex items-center space-x-2">
              {videoCompleted && <CheckCircle className="h-5 w-5 text-green-400" />}
              {codeSubmitted && <CheckCircle className="h-5 w-5 text-blue-400" />}
              {quizCompleted && <CheckCircle className="h-5 w-5 text-yellow-400" />}
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto">
          <div className="flex space-x-8">
            {(['video', 'practice', 'quiz'] as const).map((tab) => {
              const Icon = getTabIcon(tab);
              const isActive = currentTab === tab;
              const canAccess = canAccessTab(tab);
              
              return (
                <button
                  key={tab}
                  onClick={() => canAccess && setCurrentTab(tab)}
                  disabled={!canAccess}
                  className={`flex items-center space-x-2 px-4 py-4 border-b-2 transition-colors ${
                    isActive 
                      ? 'border-blue-500 text-blue-400' 
                      : canAccess
                      ? 'border-transparent text-gray-300 hover:text-white hover:border-gray-600'
                      : 'border-transparent text-gray-600 cursor-not-allowed'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium capitalize">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-6">
        {currentTab === 'video' && (
          <div className="space-y-6">
            <VideoPlayer
              videoUrl={lesson.videoUrl}
              title={lesson.title}
              onComplete={handleVideoComplete}
            />
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h3 className="text-white font-bold text-lg mb-3">Lesson Description</h3>
              <p className="text-gray-300">{lesson.description}</p>
              
              {videoCompleted && (
                <div className="mt-4 p-4 bg-green-900/20 border border-green-700 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-400" />
                    <span className="text-green-300 font-medium">Video completed! Ready for practice.</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {currentTab === 'practice' && (
          <div className="space-y-6">
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h3 className="text-white font-bold text-lg mb-3">Practice Exercise</h3>
              <p className="text-gray-300 mb-4">
                Complete the coding exercise below. Follow the TODO comments to implement the required functionality.
              </p>
              {lesson.expectedOutput && (
                <div className="text-sm text-blue-400">
                  Expected output: {lesson.expectedOutput}
                </div>
              )}
            </div>
            
            <div className="h-[800px]">
              <AdvancedCodeEditor
                initialCode={lesson.codeTemplate}
                expectedOutput={lesson.expectedOutput}
                onCodeChange={setUserCode}
                onRunCode={handleCodeSubmit}
              />
            </div>

            {codeSubmitted && (
              <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-blue-400" />
                  <span className="text-blue-300 font-medium">Great work! Ready for the quiz.</span>
                </div>
              </div>
            )}
          </div>
        )}

        {currentTab === 'quiz' && (
          <div className="space-y-6">
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <h3 className="text-white font-bold text-lg mb-3">Knowledge Check</h3>
              <p className="text-gray-300">
                Test your understanding of the concepts covered in this lesson. You need 70% to pass.
              </p>
            </div>
            
            <Quiz quiz={lesson.quiz} onComplete={handleQuizComplete} />
          </div>
        )}
      </div>
    </div>
  );
}