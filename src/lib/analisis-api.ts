import { supabase } from "@/integrations/supabase/client";
import type { Tables, TablesInsert } from "@/integrations/supabase/types";

export async function getAnalisis(): Promise<Tables<"analisis">[]> {
  const { data, error } = await supabase.from("analisis").select("*");
  if (error) throw error;
  return data || [];
}

export async function addAnalisis(input: TablesInsert<"analisis">) {
  const { data, error } = await supabase.from("analisis").insert([input]).select();
  if (error) throw error;
  return data?.[0];
}

export async function updateAnalisis(id: string, input: TablesInsert<"analisis">) {
  const { data, error } = await supabase.from("analisis").update(input).eq("id", id).select();
  if (error) throw error;
  return data?.[0];
}

export async function deleteAnalisis(id: string) {
  const { error } = await supabase.from("analisis").delete().eq("id", id);
  if (error) throw error;
}
