
import React from 'react';
import { Student, Course, Achievement, Certificate } from '../../types';
import { GoldIcon, GemIcon, DiamondIcon, CertificateIcon, BookOpenIcon, TrophyIcon } from '../icons';
import CourseCard from '../CourseCard';

interface DashboardProps {
  student: Student;
  courses: Course[];
  achievements: Achievement[];
  certificates: Certificate[];
}

const AchievementIcon: React.FC<{ type: Achievement['type'], className?: string }> = ({ type, className = "w-8 h-8" }) => {
    switch (type) {
        case 'gold': return <GoldIcon className={`${className} text-amber-500`} />;
        case 'gem': return <GemIcon className={`${className} text-emerald-500`} />;
        case 'diamond': return <DiamondIcon className={`${className} text-sky-500`} />;
        default: return null;
    }
};

const Dashboard: React.FC<DashboardProps> = ({ student, courses, achievements, certificates }) => {
    const recentAchievements = achievements.filter(a => a.progress === 100).slice(0, 3);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">¡Bienvenido de nuevo, {student.full_name.split(' ')[0]}!</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Aquí tienes un resumen de tu progreso académico.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Recent Achievements */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg col-span-1 md:col-span-2">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <TrophyIcon className="w-6 h-6 text-indigo-500" />
                        Logros Recientes
                    </h3>
                    {recentAchievements.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {recentAchievements.map(ach => (
                                <div key={ach.id} className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg flex items-center gap-4">
                                    <AchievementIcon type={ach.type} />
                                    <div>
                                        <h4 className="font-semibold text-slate-700 dark:text-slate-200">{ach.name}</h4>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{ach.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-slate-500 dark:text-slate-400">Aún no has obtenido logros. ¡Sigue aprendiendo!</p>
                    )}
                </div>

                 {/* Certificates */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg flex flex-col items-center justify-center text-center">
                     <CertificateIcon className="w-12 h-12 text-indigo-500 mb-2" />
                     <h3 className="text-xl font-bold mb-2">Certificados Obtenidos</h3>
                     <p className="text-4xl font-bold text-indigo-600 dark:text-indigo-400">{certificates.length}</p>
                     <p className="text-slate-500 dark:text-slate-400 mt-1">¡Bien hecho!</p>
                </div>
            </div>

             {/* Enrolled Courses */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <BookOpenIcon className="w-6 h-6 text-indigo-500" />
                    Cursos Inscritos
                </h3>
                {courses.length > 0 ? (
                    <div className="space-y-4">
                    {courses.slice(0, 3).map((course) => (
                        <CourseCard key={course.id} course={course} />
                    ))}
                    </div>
                ) : (
                    <p className="text-slate-500 dark:text-slate-400">Aún no estás inscrito en ningún curso.</p>
                )}
            </div>
        </div>
    );
};

export default Dashboard;