import React from 'react';
import { Certificate } from '../../types';
import { CertificateIcon } from '../icons';

interface CertificatesViewProps {
  certificates: Certificate[];
}

const CertificatesView: React.FC<CertificatesViewProps> = ({ certificates }) => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
      <h3 className="text-2xl font-bold mb-6 border-b border-slate-200 dark:border-slate-700 pb-4">
        Mis Certificados
      </h3>
      {certificates.length > 0 ? (
        <div className="space-y-4">
          {certificates.map((cert) => (
            <div key={cert.id} className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg flex items-start gap-4 transition-all hover:border-indigo-500 dark:hover:border-indigo-400 hover:shadow-md">
                <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-full bg-indigo-100 dark:bg-slate-700 text-indigo-600 dark:text-indigo-300">
                    <CertificateIcon className="w-6 h-6" />
                </div>
                <div className="flex-grow">
                    <h4 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{cert.title}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                        Emitido por {cert.issuer} el {new Date(cert.date_issued).toLocaleDateString()}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{cert.description}</p>
                </div>
                <a href={cert.url} target="_blank" rel="noopener noreferrer" className="self-center text-sm bg-indigo-500 text-white font-semibold px-4 py-2 rounded-md hover:bg-indigo-600 transition-colors">
                    Ver
                </a>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center py-10 text-slate-500 dark:text-slate-400">Aún no se han obtenido certificados.</p>
      )}
    </div>
  );
};

export default CertificatesView;