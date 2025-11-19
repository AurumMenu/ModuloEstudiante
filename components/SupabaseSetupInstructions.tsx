
import React from 'react';
import CodeBlock from './CodeBlock';

const SQL_SCRIPT = `
-- Script para configurar la base de datos del Perfil de Estudiante en Supabase

-- 1. Crear tabla de Estudiantes
CREATE TABLE students (
  id BIGINT PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  bio TEXT,
  avatar_url TEXT,
  address TEXT
);

-- 2. Crear tabla de Cursos
CREATE TABLE courses (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title TEXT NOT NULL,
  description TEXT,
  instructor TEXT
);

-- 3. Crear tabla de Logros
CREATE TABLE achievements (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name TEXT NOT NULL,
  description TEXT,
  type TEXT NOT NULL CHECK (type IN ('gold', 'gem', 'diamond')),
  progress INT NOT NULL DEFAULT 0
);

-- 4. Crear tabla de Certificados
CREATE TABLE certificates (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title TEXT NOT NULL,
  issuer TEXT,
  date_issued DATE NOT NULL,
  description TEXT,
  url TEXT
);

-- 5. Crear tablas de unión
CREATE TABLE student_courses (
  student_id BIGINT REFERENCES students(id) ON DELETE CASCADE,
  course_id BIGINT REFERENCES courses(id) ON DELETE CASCADE,
  PRIMARY KEY (student_id, course_id)
);

CREATE TABLE student_achievements (
  student_id BIGINT REFERENCES students(id) ON DELETE CASCADE,
  achievement_id BIGINT REFERENCES achievements(id) ON DELETE CASCADE,
  PRIMARY KEY (student_id, achievement_id)
);

CREATE TABLE student_certificates (
  student_id BIGINT REFERENCES students(id) ON DELETE CASCADE,
  certificate_id BIGINT REFERENCES certificates(id) ON DELETE CASCADE,
  PRIMARY KEY (student_id, certificate_id)
);

-- 6. Insertar datos de ejemplo
INSERT INTO students (id, full_name, email, bio, avatar_url, address)
VALUES (1, 'Ana García', 'ana.garcia@example.com', 'Estudiante apasionada de desarrollo de software, con un fuerte interés en aplicaciones web y inteligencia artificial.', 'https://images.unsplash.com/photo-1544717297-fa95b9ee9640?q=80&w=256&h=256&fit=crop', 'Calle Falsa 123, Ciudad Ejemplo');

INSERT INTO courses (title, description, instructor)
VALUES
  ('Desarrollo Web Full-Stack', 'Un curso completo sobre tecnologías front-end y back-end.', 'Carlos Pérez'),
  ('Introducción a la IA', 'Aprende los fundamentos del aprendizaje automático.', 'Elena Moreno'),
  ('Diseño de Bases de Datos', 'Domina el diseño y la gestión de bases de datos.', 'Javier Ruiz');

INSERT INTO achievements (name, description, type, progress)
VALUES
  ('Madrugador', 'Completó 5 lecciones antes de las 8 AM.', 'gold', 100),
  ('Finalizador de Módulos', 'Completó todos los módulos del curso de React.', 'gem', 100),
  ('Racha de 7 Días', 'Estudió 7 días consecutivos.', 'gold', 75);
  
INSERT INTO certificates (title, issuer, date_issued, description, url)
VALUES
  ('Certificado de React Avanzado', 'Academia de Código', '2023-11-15', 'Demuestra maestría en conceptos avanzados de React.', '#'),
  ('Certificado de Fundamentos de Python', 'Tech University', '2023-08-22', 'Cubre los conceptos básicos de la programación en Python.', '#');

-- Relacionar datos con el estudiante (ID=1)
INSERT INTO student_courses (student_id, course_id) SELECT 1, id FROM courses;
INSERT INTO student_achievements (student_id, achievement_id) SELECT 1, id FROM achievements;
INSERT INTO student_certificates (student_id, certificate_id) SELECT 1, id FROM certificates;

-- 7. Habilitar Row Level Security (RLS) y crear políticas
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_certificates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public data is viewable by everyone." ON students FOR SELECT USING (true);
CREATE POLICY "Public data is viewable by everyone." ON courses FOR SELECT USING (true);
CREATE POLICY "Public data is viewable by everyone." ON achievements FOR SELECT USING (true);
CREATE POLICY "Public data is viewable by everyone." ON certificates FOR SELECT USING (true);
CREATE POLICY "Public data is viewable by everyone." ON student_courses FOR SELECT USING (true);
CREATE POLICY "Public data is viewable by everyone." ON student_achievements FOR SELECT USING (true);
CREATE POLICY "Public data is viewable by everyone." ON student_certificates FOR SELECT USING (true);
CREATE POLICY "Users can update their own profile." ON students FOR UPDATE USING (true); -- Simplificado para la demo
`.trim();

const SupabaseSetupInstructions: React.FC = () => {
    
    const handleReload = () => {
        window.location.reload();
    };
    
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100 dark:bg-slate-900">
      <div className="max-w-4xl w-full mx-auto p-8 bg-white dark:bg-slate-800 rounded-lg shadow-2xl m-4">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">¡Configuración de la Base de Datos Requerida!</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          Parece que a tu base de datos de Supabase le faltan las tablas necesarias.
          Sigue estos sencillos pasos para poner todo en marcha.
        </p>

        <div className="space-y-4 text-left">
            <div>
                 <h2 className="text-xl font-semibold mb-2">Paso 1: Ve a tu Editor SQL de Supabase</h2>
                 <p className="text-slate-500 dark:text-slate-400">
                    Abre tu proyecto de Supabase, navega a la sección <span className="font-semibold text-emerald-500">SQL Editor</span> y haz clic en <span className="font-semibold text-emerald-500">+ New query</span>.
                 </p>
            </div>
             <div>
                 <h2 className="text-xl font-semibold mb-2">Paso 2: Copia y Ejecuta el Script</h2>
                 <p className="text-slate-500 dark:text-slate-400 mb-3">
                    Copia el siguiente script SQL, pégalo en el editor de Supabase y haz clic en <span className="font-semibold text-emerald-500">RUN</span>.
                 </p>
                <CodeBlock code={SQL_SCRIPT} />
             </div>
             <div>
                 <h2 className="text-xl font-semibold mb-2">Paso 3: Recarga la Aplicación</h2>
                 <p className="text-slate-500 dark:text-slate-400 mb-4">
                    Una vez que el script se complete con éxito, vuelve aquí y haz clic en el botón de abajo.
                 </p>
                 <button 
                    onClick={handleReload}
                    className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                    He ejecutado el script, ¡recargar!
                </button>
             </div>
        </div>
      </div>
    </div>
  );
};

export default SupabaseSetupInstructions;
