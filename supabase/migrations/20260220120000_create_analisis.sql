-- Tabla de análisis clínicos para catálogo maestro
create table if not exists public.analisis (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  precio numeric not null,
  unidad text not null,
  rango text not null
);
