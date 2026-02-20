-- Tabla de resultados de análisis por paciente
create table if not exists public.resultados (
  id uuid primary key default gen_random_uuid(),
  paciente_id uuid references public.pacientes(id),
  cotizacion_id uuid references public.cotizaciones(id),
  analisis_id uuid references public.analisis(id),
  valor numeric not null,
  fecha timestamp with time zone default now()
);
