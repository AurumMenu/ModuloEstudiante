
import React, { useState, useMemo } from 'react';
import { Course } from '../../types';
import CourseCard from '../CourseCard';

interface CourseViewProps {
  courses: Course[];
}

const CourseView: React.FC<CourseViewProps> = ({ courses }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCourses = useMemo(() => {
    if (!searchTerm) {
      return courses;
    }
    return courses.filter(course =>
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [courses, searchTerm]);

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 border-b border-slate-200 dark:border-slate-700 pb-4 gap-4">
        <h3 className="text-2xl font-bold">Cursos Inscritos ({courses.length})</h3>
        <div className="relative w-full sm:w-64">
          <input
            type="text"
            placeholder="Buscar cursos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>
      
      {filteredCourses.length > 0 ? (
        <div className="space-y-4">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10">
            <p className="text-slate-500 dark:text-slate-400">
                {searchTerm ? `No se encontraron cursos para "${searchTerm}".` : "Aún no estás inscrito en ningún curso."}
            </p>
        </div>
      )}
    </div>
  );
};

export default CourseView;