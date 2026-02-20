import React, { useState } from "react";
import { getCotizacionesPorFolio } from "../lib/cotizaciones-api";
import { descargarPDFResultados } from "../lib/pdf-util";

const ValidarQR: React.FC = () => {
  const [folio, setFolio] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [descargando, setDescargando] = useState(false);

  const handleValidar = async () => {
    setMensaje("");
    setDescargando(false);
    try {
      const cot = await getCotizacionesPorFolio(Number(folio));
      if (!cot) {
        setMensaje("Folio no encontrado");
        return;
      }
      if (cot.estado_pago !== "Pagado") {
        setMensaje("Saldo pendiente. Favor de liquidar en caja para descargar sus resultados.");
        return;
      }
      if (!cot.resultados_cargados) {
        setMensaje("Resultados aún no disponibles. Consulte más tarde.");
        return;
      }
      setMensaje("Descargando PDF...");
      setDescargando(true);
      await descargarPDFResultados({
        folio,
        paciente: cot.paciente,
        items: cot.items,
        qrImg: cot.qr_code,
      });
      setMensaje("Descarga completada");
      setDescargando(false);
    } catch (e) {
      setMensaje("Error al validar QR o descargar PDF");
      setDescargando(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Validación de QR y Descarga</h2>
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Folio</label>
        <input className="border p-1 w-full" value={folio} onChange={e => setFolio(e.target.value)} />
        <button className="mt-2 bg-blue-600 text-white px-3 py-1 rounded" onClick={handleValidar} type="button" disabled={descargando}>Validar y Descargar</button>
      </div>
      {mensaje && <div className="mt-2 text-blue-700">{mensaje}</div>}
    </div>
  );
};

export default ValidarQR;
