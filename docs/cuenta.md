---
hide:
  - toc
---

# 👤 Mi Cuenta y Panel de Estudio

Inicia sesión o regístrate para sincronizar tu progreso de unidades y tus notas del simulador entre dispositivos. Si eres administrador, aquí verás también el panel global de alumnos.

<div id="asir-account-root"></div>

---

## ⚙️ Activación con tu propio proyecto Supabase (gratuito)

1. Crea un proyecto gratuito en [Supabase](https://supabase.com/).
2. Abre **SQL Editor → New Query**, pega el contenido de `supabase/schema.sql` del repositorio y ejecútalo.
3. En **Project Settings → API**, copia tu **Project URL** y tu clave pública **`anon`**, y pégalas en `docs/javascripts/supabase-config.js`.
4. Regístrate desde esta página con tu correo y, en el **SQL Editor** de Supabase, conviértete en administrador ejecutando:

```sql
UPDATE public.profiles
SET role = 'admin'
WHERE email = 'tu_correo@ejemplo.com';
```
