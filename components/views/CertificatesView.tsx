// ...existing code...
import React, { useState, useEffect } from 'react';
import { Certificate } from '../../types';
import { CertificateIcon } from '../icons';

// ...existing code...
interface CertificatesViewProps {
  certificates: Certificate[];
}

const CertificatesView: React.FC<CertificatesViewProps> = ({ certificates }) => {
  const [selected, setSelected] = useState<Certificate | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelected(null); };
    if (selected) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [selected]);

  // helper para QR
  const getQRCodeUrl = (data: string) =>
    `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(data)}`;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyId = (id?: string | number) => {
    if (!id) return;
    navigator.clipboard?.writeText(String(id));
  };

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
                <div className="self-center">
                  <button
                    onClick={() => setSelected(cert)}
                    className="text-sm bg-indigo-500 text-white font-semibold px-4 py-2 rounded-md hover:bg-indigo-600 transition-colors"
                  >
                    Ver
                  </button>
                </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center py-10 text-slate-500 dark:text-slate-400">Aún no se han obtenido certificados.</p>
      )}

      {/* Modal mejorado */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6"
          onClick={() => setSelected(null)}
          aria-modal="true"
          role="dialog"
        >
          <div
            id="cert-modal-content"
            className="max-w-5xl w-full bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 rounded-xl shadow-2xl overflow-hidden border-2 border-indigo-100 dark:border-indigo-900"
            onClick={(e) => e.stopPropagation()}
            style={{ minHeight: 420 }}
          >
            <div className="grid md:grid-cols-3 gap-6 p-8">
              {/* Left: visual certificate */}
              <div className="md:col-span-2 bg-white dark:bg-slate-900 rounded-lg p-8 flex flex-col justify-between relative overflow-hidden">
                {/* watermark */}
                <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center text-6xl font-bold text-indigo-600 dark:text-indigo-300/20">
                  CERTIFICATE
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="h-14 w-14 flex items-center justify-center rounded-md bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300">
                        <CertificateIcon className="w-7 h-7" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Emitido por</p>
                        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">{selected.title}</h2>
                        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{selected.issuer}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-slate-400 dark:text-slate-500">Emitido</p>
                      <p className="font-medium text-slate-700 dark:text-slate-200">{new Date(selected.date_issued).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div className="text-center my-6">
                    <p className="text-sm text-slate-500 dark:text-slate-400">Este certificado acredita que</p>
                    <h3 className="text-3xl font-extrabold text-indigo-700 dark:text-indigo-300 mt-2">
                      {(selected as any).recipientName || 'Nombre del Estudiante'}
                    </h3>
                    <p className="mt-3 text-slate-600 dark:text-slate-300">{selected.description}</p>
                  </div>

                  <div className="mt-6 grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-slate-400">Curso</p>
                      <p className="font-medium text-slate-700 dark:text-slate-200">{(selected as any).course || 'Curso relacionado'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Horas / Nota</p>
                      <p className="font-medium text-slate-700 dark:text-slate-200">{(selected as any).hours || (selected as any).grade || '—'}</p>
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <div className="flex flex-col items-start">
                        <p className="text-xs text-slate-400">ID del certificado</p>
                        <div className="flex items-center gap-2">
                          <p className="font-mono text-sm text-slate-700 dark:text-slate-200">{(selected as any).certificateId || selected.id}</p>
                          <button onClick={() => handleCopyId((selected as any).certificateId || selected.id)} className="text-xs text-indigo-600 hover:underline">Copiar</button>
                        </div>
                      </div>

                      <div className="flex flex-col items-start">
                        <p className="text-xs text-slate-400">Validez</p>
                        <p className="font-medium text-slate-700 dark:text-slate-200">{(selected as any).validUntil ? new Date((selected as any).validUntil).toLocaleDateString() : 'Perpetuo'}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <img src={getQRCodeUrl((selected as any).certificateId || selected.url || selected.id)} alt="QR" className="h-24 w-24 bg-white p-1 rounded-md" />
                    </div>
                  </div>
                </div>

                <div className="relative z-10 mt-6 flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="flex flex-col">
                      <p className="text-xs text-slate-400">Firma autorizada</p>
                      <p className="font-medium text-slate-700 dark:text-slate-200">{(selected as any).signatureName || 'Director Académico'}</p>
                    </div>
                    <div className="h-12 w-36 bg-gradient-to-r from-indigo-100 to-indigo-50 dark:from-indigo-800 dark:to-indigo-900 rounded-md flex items-center justify-center text-xs text-slate-600">Sello oficial</div>
                  </div>

                  <div className="text-right text-xs text-slate-400">
                    <p>Emitido vía plataforma</p>
                    <p className="mt-1">{selected.issuer}</p>
                  </div>
                </div>
              </div>

              {/* Right: acciones y detalles */}
              <aside className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg flex flex-col gap-4">
                <h4 className="text-lg font-semibold">Detalles del certificado</h4>
                <div className="text-sm text-slate-600 dark:text-slate-300 space-y-2">
                  <p><span className="font-medium">Título:</span> {selected.title}</p>
                  <p><span className="font-medium">Emitido por:</span> {selected.issuer}</p>
                  <p><span className="font-medium">Fecha:</span> {new Date(selected.date_issued).toLocaleDateString()}</p>
                  <p><span className="font-medium">ID:</span> <span className="font-mono">{(selected as any).certificateId || selected.id}</span></p>
                </div>

                <div className="mt-4 flex flex-col gap-3">
                  <a
                    href={selected.url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                  >
                    Abrir original
                  </a>

                  <button
                    onClick={handlePrint}
                    className="w-full px-4 py-2 bg-slate-200 dark:bg-slate-700 rounded-md hover:bg-slate-300 dark:hover:bg-slate-600"
                  >
                    Imprimir / Guardar como PDF
                  </button>

                  <button
                    onClick={() => window.open(selected.url || undefined, '_blank')}
                    className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-md"
                  >
                    Descargar / Abrir
                  </button>
                </div>

                <div className="mt-auto text-xs text-slate-400">
                  Consejo: puedes imprimir para guardar como PDF o compartir el enlace directo.
                </div>
              </aside>
            </div>
            <div className="p-4 border-t border-slate-100 dark:border-slate-700 flex justify-end gap-3 bg-gradient-to-t from-transparent to-white/30 dark:from-transparent dark:to-slate-900/30">
              <button
                onClick={() => setSelected(null)}
                className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-md hover:bg-slate-300 dark:hover:bg-slate-600"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CertificatesView;
// ...existing code...