import { supabase } from "@/integrations/supabase/client";
import type { TablesInsert } from "@/integrations/supabase/types";

export async function guardarResultado(input: TablesInsert<"resultados">) {
  const { data, error } = await supabase.from("resultados").insert([input]).select();
  if (error) throw error;
  return data?.[0];
}

export async function obtenerResultadosPorCotizacion(cotizacion_id: string) {
  const { data, error } = await supabase.from("resultados").select("*").eq("cotizacion_id", cotizacion_id);
  if (error) throw error;
  return data || [];
}
