import { supabase } from "@/integrations/supabase/client";

export async function actualizarCotizacionConPaciente(cotizacionId: string, pacienteId: string) {
  const { error } = await supabase.from("cotizaciones").update({ paciente_id: pacienteId }).eq("id", cotizacionId);
  if (error) throw error;
}

export async function actualizarEstadoPagoYQR(cotizacionId: string, estado_pago: string, qr_code: string) {
  const { error } = await supabase.from("cotizaciones").update({ estado_pago, qr_code }).eq("id", cotizacionId);
  if (error) throw error;
}
