
import React from 'react';
import { Course } from '../types';
import { BookOpenIcon } from './icons';

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  return (
    <div className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:shadow-md hover:border-indigo-500 dark:hover:border-indigo-400 transition-all">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-full bg-indigo-100 dark:bg-slate-700 text-indigo-600 dark:text-indigo-300">
            <BookOpenIcon className="w-6 h-6" />
        </div>
        <div>
            <h4 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{course.title}</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">by {course.instructor}</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">{course.description}</p>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
