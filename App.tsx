
import React, { useState, useEffect, useCallback } from 'react';
import { Student, Course, Achievement, Certificate } from './types';
import { getStudentProfile, getStudentCourses, updateStudentProfile, isSupabaseConfigured, getStudentAchievements, getStudentCertificates } from './services/supabaseService';
import LoadingSpinner from './components/LoadingSpinner';
import Alert from './components/Alert';
import Navbar from './components/Navbar';
import Dashboard from './components/views/Dashboard';
import CourseView from './components/views/CourseView';
import AchievementsView from './components/views/AchievementsView';
import CertificatesView from './components/views/CertificatesView';
import ProfileView from './components/views/ProfileView';
import SupabaseSetupInstructions from './components/SupabaseSetupInstructions';

// For this demo, we'll use a hardcoded student ID.
// In a real application, this would come from an authentication context.
const STUDENT_ID = 1;

export type View = 'dashboard' | 'courses' | 'certificates' | 'achievements' | 'profile';

export default function App() {
  const [student, setStudent] = useState<Student | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [showDbSetup, setShowDbSetup] = useState<boolean>(false);


  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch all data in parallel for faster loading
      const [studentData, coursesData, achievementsData, certificatesData] = await Promise.all([
        getStudentProfile(STUDENT_ID),
        getStudentCourses(STUDENT_ID),
        getStudentAchievements(STUDENT_ID),
        getStudentCertificates(STUDENT_ID)
      ]);

      setStudent(studentData);
      setCourses(coursesData);
      setAchievements(achievementsData);
      setCertificates(certificatesData);

    } catch (err: unknown) {
      let errorMessage = 'Ocurrió un error desconocido.';
      let errorCode = null;

      if (typeof err === 'object' && err !== null) {
        if ('message' in err) errorMessage = String(err.message);
        if ('code' in err) errorCode = String(err.code);
      }
      
      console.error("Data loading error:", err);

      // Check for specific Supabase "table not found" error
      if (errorCode === 'PGRST205' || (errorMessage && (errorMessage.includes("does not exist") || errorMessage.includes("Could not find the table")))) {
          setShowDbSetup(true);
          setError(null); // Don't show the generic error message
          setLoading(false);
          return; // Stop further execution
      }
      
      setError(errorMessage);
       if (!errorMessage.includes('ID')) {
         setStudent(null);
       }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleProfileUpdate = async (updatedProfile: Partial<Student>): Promise<void> => {
    if (!student) return;

    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const updatedStudent = await updateStudentProfile(student.id, updatedProfile);
      setStudent(updatedStudent);
      setSuccess('¡Perfil actualizado correctamente!');
    } catch (err: unknown) {
      let errorMessage = 'Ocurrió un error desconocido.';
      if (err instanceof Error) {
        errorMessage = err.message;
      } else if (typeof err === 'object' && err !== null && 'message' in err) {
        errorMessage = String(err.message);
      }
      setError(`Error al actualizar el perfil: ${errorMessage}`);
    } finally {
      setLoading(false);
      setTimeout(() => setSuccess(null), 4000);
    }
  };

  const handleGenerateBio = async (): Promise<string> => {
    if (!student) {
      setError('Datos del estudiante no disponibles para generar la biografía.');
      return '';
    }
    
    setLoading(true);
    setError(null);
    try {
      const bio = await generateBio(student.full_name, courses.map(c => c.title));
      return bio;
    } catch (err: unknown) {
       let errorMessage = 'Ocurrió un error desconocido.';
       if (err instanceof Error) {
        errorMessage = err.message;
       } else if (typeof err === 'object' && err !== null && 'message' in err) {
        errorMessage = String(err.message);
       }
       setError(`Falló la generación de biografía con IA: ${errorMessage}`);
       return '';
    } finally {
      setLoading(false);
    }
  };
  
  const renderView = () => {
    if (!student) return null; // Should be handled by the loading/error state below

    switch(activeView) {
      case 'dashboard':
        return <Dashboard student={student} courses={courses} achievements={achievements} certificates={certificates} />;
      case 'courses':
        return <CourseView courses={courses} />;
      case 'certificates':
        return <CertificatesView certificates={certificates} />;
      case 'achievements':
        return <AchievementsView achievements={achievements} />;
      case 'profile':
        return <ProfileView student={student} onUpdate={handleProfileUpdate} onGenerateBio={handleGenerateBio} isUpdating={loading} />;
      default:
        return <Dashboard student={student} courses={courses} achievements={achievements} certificates={certificates} />;
    }
  };

  if (showDbSetup) {
      return <SupabaseSetupInstructions />;
  }

  if (loading && !student) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-100 dark:bg-slate-900">
        <LoadingSpinner />
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans">
      
      <Navbar activeView={activeView} setActiveView={setActiveView} studentName={student?.full_name || 'Estudiante'} avatarUrl={student?.avatar_url || ''} />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && <Alert message={error} type="error" onClose={() => setError(null)} />}
        {success && <Alert message={success} type="success" onClose={() => setSuccess(null)} />}
        
        {!student && !loading ? (
          <div className="text-center bg-white dark:bg-slate-800 p-8 rounded-lg shadow-lg mt-8">
             <h2 className="text-2xl font-semibold mb-4 text-red-500">No se pudieron cargar los datos del estudiante.</h2>
             <p className="max-w-2xl mx-auto">Por favor, revisa la consola del desarrollador en busca de errores. Esto podría deberse a credenciales de Supabase incorrectas o a la falta de datos. Asegúrate de haber ejecutado el script SQL de configuración en tu proyecto de Supabase.</p>
          </div>
        ) : (
          renderView()
        )}
      </main>
    </div>
  );
}