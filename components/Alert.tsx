
import React from 'react';

interface AlertProps {
  message: string;
  type?: 'success' | 'error';
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ message, type = 'error', onClose }) => {
  const baseClasses = 'p-4 mb-4 text-sm rounded-lg flex justify-between items-center';
  const typeClasses = {
    success: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    error: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
  };

  return (
    <div className={`${baseClasses} ${typeClasses[type]}`} role="alert">
      <span className="font-medium">{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          type="button"
          className="ml-4 -mr-1 p-1.5 rounded-md focus:ring-2 focus:outline-none"
          aria-label="Cerrar"
        >
          <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
          </svg>
        </button>
      )}
    </div>
  );
};

export default Alert;