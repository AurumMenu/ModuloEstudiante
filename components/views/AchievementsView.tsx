
import React from 'react';
import { Achievement } from '../../types';
import { GoldIcon, GemIcon, DiamondIcon } from '../icons';

interface AchievementsViewProps {
  achievements: Achievement[];
}

const AchievementIcon: React.FC<{ type: Achievement['type'], className?: string }> = ({ type, className = "w-10 h-10" }) => {
    switch (type) {
        case 'gold': return <GoldIcon className={`${className} text-amber-500`} />;
        case 'gem': return <GemIcon className={`${className} text-emerald-500`} />;
        case 'diamond': return <DiamondIcon className={`${className} text-sky-500`} />;
        default: return null;
    }
};

const ProgressBar: React.FC<{ progress: number }> = ({ progress }) => (
    <div className="w-full bg-slate-200 dark:bg-slate-600 rounded-full h-2.5 mt-2">
        <div 
            className="bg-indigo-600 h-2.5 rounded-full" 
            style={{ width: `${progress}%` }}
        ></div>
    </div>
);


const AchievementsView: React.FC<AchievementsViewProps> = ({ achievements }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
      <h3 className="text-2xl font-bold mb-6 border-b border-slate-200 dark:border-slate-700 pb-4">
        Mis Logros
      </h3>
      {achievements.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map((ach) => (
            <div key={ach.id} className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg flex items-center gap-4">
                <div className="flex-shrink-0">
                    <AchievementIcon type={ach.type} />
                </div>
                <div className="flex-grow">
                    <div className="flex justify-between items-baseline">
                        <h4 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{ach.name}</h4>
                         {ach.progress < 100 && (
                            <span className="text-sm font-bold text-slate-500 dark:text-slate-400">{ach.progress}%</span>
                         )}
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{ach.description}</p>
                    {ach.progress < 100 && <ProgressBar progress={ach.progress} />}
                </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center py-10 text-slate-500 dark:text-slate-400">Aún no hay logros. ¡Sigue con el buen trabajo!</p>
      )}
    </div>
  );
};

export default AchievementsView;