-- ============================================================================
-- Esquema PostgreSQL + Row Level Security (RLS) para Apuntes ASIR en Supabase
-- Ejecutar completo en: Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

-- 1. Tabla de perfiles y roles (student / admin)
CREATE TABLE IF NOT EXISTS public.profiles (
  id         UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email      TEXT NOT NULL,
  full_name  TEXT DEFAULT '',
  role       TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Tabla de progreso por unidad
CREATE TABLE IF NOT EXISTS public.user_progress (
  user_id    UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  unit_path  TEXT NOT NULL,
  completed  BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, unit_path)
);

-- 3. Tabla de resultados del simulador de test
CREATE TABLE IF NOT EXISTS public.quiz_attempts (
  id              BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id         UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  area            TEXT NOT NULL,
  score           NUMERIC(4,1) NOT NULL,
  hits            INT NOT NULL,
  total_questions INT NOT NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- Trigger automático: crear perfil 'student' al registrarse un usuario nuevo
-- ============================================================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    'student'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================================
-- Función auxiliar para comprobar si el usuario actual es admin
-- ============================================================================
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

-- ============================================================================
-- Activar Row Level Security (RLS)
-- ============================================================================
ALTER TABLE public.profiles      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;

-- Políticas para profiles
CREATE POLICY "Ver propio perfil o admin ve todos"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Actualizar propio nombre (sin cambiar role)"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id AND role = (SELECT role FROM public.profiles WHERE id = auth.uid()));

-- Políticas para user_progress
CREATE POLICY "Ver propio progreso o admin ve todos"
  ON public.user_progress FOR SELECT
  USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Insertar propio progreso"
  ON public.user_progress FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Actualizar propio progreso"
  ON public.user_progress FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Borrar propio progreso"
  ON public.user_progress FOR DELETE
  USING (auth.uid() = user_id);

-- Políticas para quiz_attempts
CREATE POLICY "Ver propios intentos o admin ve todos"
  ON public.quiz_attempts FOR SELECT
  USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Guardar propio intento"
  ON public.quiz_attempts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- ============================================================================
-- Para convertir TU cuenta en admin después de registrarte, ejecuta:
-- UPDATE public.profiles SET role = 'admin' WHERE email = 'tu_correo@ejemplo.com';
-- ============================================================================
