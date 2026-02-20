import { supabase } from "@/integrations/supabase/client";

export async function registrarLog({ usuario_id, accion, entidad, entidad_id }: {
  usuario_id: string;
  accion: string;
  entidad: string;
  entidad_id?: string;
}) {
  const { error } = await supabase.from("log_actividad").insert([{ usuario_id, accion, entidad, entidad_id }]);
  if (error) throw error;
}

export async function obtenerLogActividad({ fecha, entidad }: { fecha: string; entidad?: string }) {
  let query = supabase.from("log_actividad").select("*, usuario_id");
  if (fecha) {
    query = query.gte("fecha", `${fecha}T00:00:00`).lte("fecha", `${fecha}T23:59:59`);
  }
  if (entidad) {
    query = query.eq("entidad", entidad);
  }
  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}
