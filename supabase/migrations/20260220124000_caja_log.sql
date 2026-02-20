-- Tabla de pagos para corte de caja y auditoría
create table if not exists public.pagos (
  id uuid primary key default gen_random_uuid(),
  cotizacion_id uuid references public.cotizaciones(id),
  paciente_id uuid references public.pacientes(id),
  usuario_id uuid references auth.users(id),
  metodo_pago text not null, -- Efectivo, Tarjeta, Transferencia, etc.
  monto numeric not null,
  fecha timestamp with time zone default now()
);

-- Log de actividad
create table if not exists public.log_actividad (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid references auth.users(id),
  accion text not null,
  entidad text not null,
  entidad_id uuid,
  fecha timestamp with time zone default now()
);
