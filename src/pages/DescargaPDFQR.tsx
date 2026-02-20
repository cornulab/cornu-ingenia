import React, { useState } from "react";
import { getCotizacionesPorFolio } from "../lib/cotizaciones-api";
import { descargarPDFResultados, obtenerPDFBlob } from "../lib/pdf-util";

const DescargaPDFQR: React.FC = () => {
  const [folio, setFolio] = useState("");
  const [fechaNacimiento, setFechaNacimiento] = useState("");
  const [cotizacion, setCotizacion] = useState<any>(null);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const descargarPDF = async () => {
    setError("");
    setMensaje("");
    if (!cotizacion) return;
    if (cotizacion.estado_pago !== "Pagado") {
      setError("El registro no está pagado. Solicite pago en caja.");
      return;
    }
    if (!cotizacion.paciente || cotizacion.paciente.fecha_nacimiento !== fechaNacimiento) {
      setError("Fecha de nacimiento incorrecta. No se puede descargar el PDF.");
      return;
    }
    await descargarPDFResultados({
      folio,
      paciente: cotizacion.paciente,
      items: (cotizacion.items || []).map((a: any) => ({
        nombre: a.nombre,
        valor: a.valor,
        unidad: a.unidad,
        rango: a.rango,
      })),
      qrImg: cotizacion.qr_code,
    });
    setMensaje("PDF generado correctamente.");
  };

  const enviarWhatsApp = async () => {
    setError("");
    setMensaje("");
    if (!cotizacion) return;
    if (cotizacion.estado_pago !== "Pagado") {
      setError("El registro no está pagado. Solicite pago en caja.");
      return;
    }
    if (!cotizacion.paciente || cotizacion.paciente.fecha_nacimiento !== fechaNacimiento) {
      setError("Fecha de nacimiento incorrecta. No se puede descargar el PDF.");
      return;
    }
    // Generar link de descarga (simulado, en real sería un link público)
    const url = window.location.href;
    const msg = encodeURIComponent(`Hola, te compartimos tus resultados de Cornu S.A.\nDescárgalos aquí: ${url}`);
    window.open(`https://wa.me/?text=${msg}`, "_blank");
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Descarga de Resultados por QR</h2>
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Folio</label>
        <input className="border p-1 w-full" value={folio} onChange={e => setFolio(e.target.value)} />
        <button className="mt-2 bg-blue-600 text-white px-3 py-1 rounded" onClick={buscar} type="button">Buscar</button>
      </div>
      {cotizacion && (
        <div className="space-y-2">
          <div><b>Paciente:</b> {cotizacion.paciente?.nombre || "Sin asignar"}</div>
          <div><b>Estado de Pago:</b> {cotizacion.estado_pago}</div>
          <div>
            <label className="block font-semibold">Fecha de Nacimiento (para validar identidad)</label>
            <input type="date" className="border p-1 w-full" value={fechaNacimiento} onChange={e => setFechaNacimiento(e.target.value)} />
          </div>
          <button className="bg-green-600 text-white px-3 py-1 rounded mr-2" onClick={descargarPDF} type="button">Descargar PDF</button>
          <button className="bg-green-500 text-white px-3 py-1 rounded" onClick={enviarWhatsApp} type="button">Enviar por WhatsApp</button>
        </div>
      )}
      {mensaje && <div className="mt-2 text-green-700">{mensaje}</div>}
      {error && <div className="mt-2 text-red-600">{error}</div>}
    </div>
  );
};

export default DescargaPDFQR;
