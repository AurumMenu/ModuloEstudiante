import React from 'react';
import { View } from '../App';
import { HomeIcon, BookOpenIcon, CertificateIcon, TrophyIcon } from './icons';

interface NavbarProps {
    activeView: View;
    setActiveView: (view: View) => void;
    studentName: string;
    avatarUrl: string;
}

const NavButton: React.FC<{
    label: string;
    icon: React.ReactNode;
    isActive: boolean;
    onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => {
    const activeClasses = 'bg-indigo-600 text-white';
    const inactiveClasses = 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700';
    return (
        <button
            onClick={onClick}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? activeClasses : inactiveClasses}`}
        >
            {icon}
            {label}
        </button>
    );
};

const Navbar: React.FC<NavbarProps> = ({ activeView, setActiveView, studentName, avatarUrl }) => {
    const navItems = [
        { id: 'dashboard', label: 'Panel Principal', icon: <HomeIcon className="w-5 h-5" /> },
        { id: 'courses', label: 'Cursos', icon: <BookOpenIcon className="w-5 h-5" /> },
        { id: 'certificates', label: 'Certificados', icon: <CertificateIcon className="w-5 h-5" /> },
        { id: 'achievements', label: 'Logros', icon: <TrophyIcon className="w-5 h-5" /> },
    ];

    return (
        <header className="bg-white dark:bg-slate-800 shadow-md sticky top-0 z-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                             <h1 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">Cursos Software</h1>
                        </div>
                        <nav className="hidden md:block ml-10">
                            <div className="flex items-baseline space-x-4">
                                {navItems.map(item => (
                                    <NavButton 
                                        key={item.id}
                                        label={item.label}
                                        icon={item.icon}
                                        isActive={activeView === item.id}
                                        onClick={() => setActiveView(item.id as View)}
                                    />
                                ))}
                            </div>
                        </nav>
                    </div>
                    <div className="hidden md:block">
                         <button
                            onClick={() => setActiveView('profile')}
                            className={`ml-4 flex items-center md:ml-6 p-1.5 rounded-full transition-colors ${activeView === 'profile' ? 'bg-indigo-100 dark:bg-slate-700 ring-2 ring-indigo-500' : 'hover:bg-slate-100 dark:hover:bg-slate-700'}`}
                            aria-label="Abrir perfil de usuario"
                        >
                            <span className="text-slate-800 dark:text-slate-200 font-medium mx-2">{studentName}</span>
                            <img className="h-8 w-8 rounded-full object-cover" src={avatarUrl} alt="Avatar del estudiante" />
                        </button>
                    </div>
                </div>
            </div>
            <nav className="md:hidden bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex justify-around">
                     {navItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActiveView(item.id as View)}
                            className={`flex flex-col items-center p-2 rounded-md text-xs font-medium transition-colors w-1/4 ${activeView === item.id ? 'bg-indigo-50 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
                            aria-current={activeView === item.id ? 'page' : undefined}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </button>
                    ))}
                </div>
            </nav>
        </header>
    );
};

export default Navbar;