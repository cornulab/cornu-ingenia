import { supabase } from "@/integrations/supabase/client";
import type { TablesInsert } from "@/integrations/supabase/types";

export async function registrarPaciente(input: Omit<TablesInsert<"pacientes">, "folio" | "id">) {
  const { data, error } = await supabase.from("pacientes").insert([input]).select();
  if (error) throw error;
  return data?.[0];
}

export async function buscarPacientePorFolio(folio: number) {
  const { data, error } = await supabase.from("pacientes").select("*").eq("folio", folio).single();
  if (error) throw error;
  return data;
}
