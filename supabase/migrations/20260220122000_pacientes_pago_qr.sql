-- Tabla de pacientes
create table if not exists public.pacientes (
  id uuid primary key default gen_random_uuid(),
  folio serial unique not null,
  nombre text not null,
  fecha_nacimiento date not null,
  sexo text not null,
  telefono text,
  email text,
  created_at timestamp with time zone default now()
);

-- Relación de cotización a paciente
alter table if exists public.cotizaciones add column if not exists paciente_id uuid references public.pacientes(id);

-- Estado de pago y QR
alter table if exists public.cotizaciones add column if not exists estado_pago text default 'Pendiente';
alter table if exists public.cotizaciones add column if not exists qr_code text;
