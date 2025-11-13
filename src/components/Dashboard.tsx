import React from 'react';
import { Course } from '../types/course';
import CourseCard from './CourseCard';
import { TrendingUp, Award, Clock, Target } from 'lucide-react';

interface DashboardProps {
  courses: Course[];
  onEnrollCourse: (courseId: string) => void;
}

export default function Dashboard({ courses, onEnrollCourse }: DashboardProps) {
  const stats = [
    {
      title: 'Courses Enrolled',
      value: '3',
      icon: Target,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10'
    },
    {
      title: 'Hours Learned',
      value: '24.5',
      icon: Clock,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10'
    },
    {
      title: 'Certificates',
      value: '2',
      icon: Award,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10'
    },
    {
      title: 'Skill Level',
      value: 'Advanced',
      icon: TrendingUp,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome back, Student!</h1>
          <p className="text-gray-300">Continue your coding journey with our latest courses</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium">{stat.title}</p>
                  <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Courses */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Featured Courses</h2>
            <button className="text-blue-400 hover:text-blue-300 font-medium">
              View All →
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.slice(0, 3).map((course) => (
              <CourseCard 
                key={course.id} 
                course={course} 
                onEnroll={onEnrollCourse} 
              />
            ))}
          </div>
        </div>

        {/* Continue Learning Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-bold mb-2">Ready to level up your skills?</h3>
              <p className="text-blue-100">Explore our comprehensive course catalog</p>
            </div>
            <button 
              onClick={() => {}}
              className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Browse All Courses
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}