
import { createClient } from '@supabase/supabase-js';
import { Student, Course, Achievement, Certificate } from '../types';

// --- INICIALIZACIÓN DEL CLIENTE DE SUPABASE ---

// ¡Configuración completa! La aplicación está conectada a tu base de datos de Supabase.

// 1. URL de Supabase.
const supabaseUrl = 'https://qrkjjeoebsbpgevtbygq.supabase.co';
// 2. Clave 'ANON PUBLIC' de Supabase.
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFya2pqZW9lYnNicGdldnRieWdxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEwNzg4NDUsImV4cCI6MjA3NjY1NDg0NX0.FxmtY1W01BqUX_LFrk05CklqL-sd4uSVoV1gNpkYeWw';

// La aplicación está ahora configurada para usar Supabase por defecto.
export const isSupabaseConfigured = true;

// --- LÓGICA DE SERVICIO REAL ---

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const getStudentProfile = async (id: number): Promise<Student | null> => {
  const { data, error } = await supabase.from('students').select('*').eq('id', id).single();
  if (error) {
    if (error.code === 'PGRST116') throw new Error(`Estudiante con ID ${id} no encontrado.`);
    throw error;
  }
  return data;
};

export const updateStudentProfile = async (id: number, updates: Partial<Student>): Promise<Student> => {
  const { data, error } = await supabase.from('students').update(updates).eq('id', id).select().single();
  if (error) throw error;
  return data;
};

export const getStudentCourses = async (studentId: number): Promise<Course[]> => {
  const { data, error } = await supabase.from('student_courses').select('courses(*)').eq('student_id', studentId);
  if (error) throw error;
  return data?.map(item => item.courses).filter(Boolean).flat() as Course[] || [];
};

export const getStudentAchievements = async (studentId: number): Promise<Achievement[]> => {
    const { data, error } = await supabase.from('student_achievements').select('achievements(*)').eq('student_id', studentId);
    if (error) throw error;
    return data?.map(item => item.achievements).filter(Boolean).flat() as Achievement[] || [];
};

export const getStudentCertificates = async (studentId: number): Promise<Certificate[]> => {
    const { data, error } = await supabase.from('student_certificates').select('certificates(*)').eq('student_id', studentId);
    if (error) throw error;
    return data?.map(item => item.certificates).filter(Boolean).flat() as Certificate[] || [];
};
