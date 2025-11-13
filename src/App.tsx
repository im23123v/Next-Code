import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import CourseList from './components/CourseList';
import CourseViewer from './components/CourseViewer';
import CodeEditorDemo from './components/CodeEditorDemo';
import { courses } from './data/courses';
import { Course } from './types/course';

type View = 'dashboard' | 'courses' | 'course-viewer' | 'editor-demo';

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const handleNavigate = (view: string) => {
    setCurrentView(view as View);
    if (view !== 'course-viewer') {
      setSelectedCourse(null);
    }
  };

  const handleEnrollCourse = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    if (course) {
      setSelectedCourse(course);
      setCurrentView('course-viewer');
    }
  };

  const handleBackFromCourse = () => {
    setCurrentView('dashboard');
    setSelectedCourse(null);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Header currentView={currentView} onNavigate={handleNavigate} />
      
      {currentView === 'dashboard' && (
        <Dashboard 
          courses={courses}
          onEnrollCourse={handleEnrollCourse}
        />
      )}
      
      {currentView === 'courses' && (
        <CourseList 
          courses={courses}
          onEnrollCourse={handleEnrollCourse}
        />
      )}
      
      {currentView === 'course-viewer' && selectedCourse && (
        <CourseViewer
          course={selectedCourse}
          onBack={handleBackFromCourse}
        />
      )}

      {currentView === 'editor-demo' && (
        <CodeEditorDemo
          onBack={() => setCurrentView('dashboard')}
        />
      )}
    </div>
  );
}

export default App;