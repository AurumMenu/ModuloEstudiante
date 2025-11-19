
import React, { useState } from 'react';
import { Student } from '../../types';
import { SparklesIcon } from '../icons';
import LoadingSpinner from '../LoadingSpinner';

interface ProfileViewProps {
  student: Student;
  onUpdate: (updates: Partial<Student>) => Promise<void>;
  onGenerateBio: () => Promise<string>;
  isUpdating: boolean;
}

// Moved FormField outside of ProfileView to prevent re-creation on each render.
// This fixes the bug where the input would lose focus on every key press.
const FormField: React.FC<{id: string, label: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void, type?: string, rows?: number}> = 
({id, label, value, onChange, type = 'text', rows}) => (
  <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700 dark:text-slate-300">
      {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={id}
          name={id} // Added for consistency
          rows={rows}
          value={value}
          onChange={onChange}
          className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
      ) : (
        <input
          type={type}
          id={id}
          name={id} // Added for consistency
          value={value}
          onChange={onChange}
          className="mt-1 block w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
      )}
  </div>
);

const ProfileView: React.FC<ProfileViewProps> = ({ student, onUpdate, onGenerateBio, isUpdating }) => {
  const [fullName, setFullName] = useState(student.full_name);
  const [email, setEmail] = useState(student.email);
  const [address, setAddress] = useState(student.address);
  const [avatarUrl, setAvatarUrl] = useState(student.avatar_url);
  const [bio, setBio] = useState(student.bio);
  const [isGeneratingBio, setIsGeneratingBio] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onUpdate({ 
        full_name: fullName,
        email,
        address,
        avatar_url: avatarUrl,
        bio
    });
  };
  
  const handleGenerateClick = async () => {
    setIsGeneratingBio(true);
    const generatedBio = await onGenerateBio();
    if(generatedBio) {
      setBio(generatedBio);
    }
    setIsGeneratingBio(false);
  };
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg text-center">
                <img
                    src={avatarUrl}
                    alt={fullName}
                    className="w-40 h-40 rounded-full mx-auto mb-4 border-4 border-indigo-500 dark:border-indigo-400 object-cover"
                    onError={(e) => { e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYwIiBoZWlnaHQ9IjE2MCIgdmlld0JveD0iMCAwIDE2MCAxNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IiNlMGU4ZjMiLz4KICA8cGF0aCBkPSJNODEuNCA1My4xYTEzLjYgMTMuNiAwIDEgMCAwIDI3LjIgMTMuNiAxMy42IDAgMCAwIDAtMjcuMnptLTMuNiA0MC41aDcuMnYyOC44aC03LjJ6bS0xOCAxOGgxLjhsMy4zIDguNGgxMy41bDMuMy04LjRoMS44djI1LjJoLTI1LjJ6bS0zLjYgMTQuNGgxLjhsMy4zIDguNGgxMy41bDMuMy04LjRoMS44djI1LjJoLTI1LjJ6IiBmaWxsPSIjY2RkNWUwIi8+Cjwvc3ZnPg=='; }}
                />
                <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">{fullName}</h2>
                <p className="text-slate-500 dark:text-slate-400">{email}</p>
            </div>
        </div>
        <div className="lg:col-span-2">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
                <h3 className="text-xl font-bold mb-4 border-b border-slate-200 dark:border-slate-700 pb-2">Editar Perfil</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <FormField id="fullName" label="Nombre Completo" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                       <FormField id="email" label="Dirección de Correo Electrónico" value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
                    </div>
                    
                    <FormField id="address" label="Dirección" value={address} onChange={(e) => setAddress(e.target.value)} />
                    <FormField id="avatarUrl" label="URL del Avatar" value={avatarUrl} onChange={(e) => setAvatarUrl(e.target.value)} />

                    <div className="relative">
                        <FormField 
                            id="bio"
                            label="Biografía"
                            type="textarea"
                            rows={5}
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                        />
                        <button
                            type="button"
                            onClick={handleGenerateClick}
                            disabled={isGeneratingBio}
                            className="absolute bottom-3 right-3 flex items-center gap-1 text-xs bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300 font-semibold px-2 py-1 rounded-md hover:bg-indigo-200 dark:hover:bg-indigo-800 disabled:opacity-50 disabled:cursor-wait transition-colors"
                        >
                            {isGeneratingBio ? (<><LoadingSpinner size="sm" />Generando...</>) : (<><SparklesIcon className="w-4 h-4" />Generar con IA</>)}
                        </button>
                    </div>
                    
                    <div>
                    <button
                        type="submit"
                        disabled={isUpdating}
                        className="w-full flex justify-center items-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-900 disabled:bg-indigo-400 disabled:cursor-not-allowed"
                    >
                        {isUpdating ? <LoadingSpinner size="sm" /> : 'Actualizar Perfil'}
                    </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
  );
};

export default ProfileView;
