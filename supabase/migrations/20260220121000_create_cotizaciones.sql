-- Tabla para guardar cotizaciones
create table if not exists public.cotizaciones (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid references auth.users(id),
  fecha_emision date not null,
  fecha_vencimiento date not null,
  total numeric not null,
  items jsonb not null
);
