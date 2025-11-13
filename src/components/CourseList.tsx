import React from 'react';
import { Course } from '../types/course';
import CourseCard from './CourseCard';

interface CourseListProps {
  courses: Course[];
  onEnrollCourse: (courseId: string) => void;
}

export default function CourseList({ courses, onEnrollCourse }: CourseListProps) {
  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">All Courses</h1>
          <p className="text-gray-300">Explore our comprehensive course catalog</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseCard 
              key={course.id} 
              course={course} 
              onEnroll={onEnrollCourse} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}