export async function getCotizacionesPorFolio(folio: number) {
  const { data, error } = await supabase.from("cotizaciones").select("*").eq("id", folio).single();
  if (error) throw error;
  return data;
}
import { supabase } from "@/integrations/supabase/client";
import type { Tables, TablesInsert } from "@/integrations/supabase/types";

export async function getCotizacionesPorVencer(): Promise<number> {
  const hoy = new Date();
  const en7dias = new Date();
  en7dias.setDate(hoy.getDate() + 7);
  const { count, error } = await supabase
    .from("cotizaciones")
    .select("id", { count: "exact", head: true })
    .gte("fecha_vencimiento", hoy.toISOString().slice(0, 10))
    .lte("fecha_vencimiento", en7dias.toISOString().slice(0, 10));
  if (error) throw error;
  return count || 0;
}
