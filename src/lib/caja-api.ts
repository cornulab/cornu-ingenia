import { supabase } from "@/integrations/supabase/client";

export async function registrarPago({ cotizacion_id, paciente_id, usuario_id, metodo_pago, monto }: {
  cotizacion_id: string;
  paciente_id: string;
  usuario_id: string;
  metodo_pago: string;
  monto: number;
}) {
  const { data, error } = await supabase.from("pagos").insert([{ cotizacion_id, paciente_id, usuario_id, metodo_pago, monto }]).select();
  if (error) throw error;
  return data?.[0];
}

export async function obtenerCorteCaja(fecha: string) {
  // fecha formato YYYY-MM-DD
  const { data, error } = await supabase
    .from("pagos")
    .select("metodo_pago, monto")
    .gte("fecha", `${fecha}T00:00:00`)
    .lte("fecha", `${fecha}T23:59:59`);
  if (error) throw error;
  return data || [];
}
