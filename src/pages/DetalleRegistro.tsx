import React, { useEffect, useState } from "react";
import { getCotizacionesPorFolio } from "../lib/cotizaciones-api";
import { actualizarEstadoPagoYQR } from "../lib/registro-api";
import { generarQR } from "../lib/qr-util";

const DetalleRegistro: React.FC = () => {
  const [folio, setFolio] = useState("");
  const [cotizacion, setCotizacion] = useState<any>(null);
  const [pago, setPago] = useState<string>("");
  const [qr, setQR] = useState<string | null>(null);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const buscar = async () => {
    setError("");
    setMensaje("");
    try {
      const cot = await getCotizacionesPorFolio(Number(folio));
      setCotizacion(cot);
      setPago(cot.estado_pago || "Pendiente");
      setQR(cot.qr_code || null);
    } catch (e) {
      setError("No se encontró la cotización/registro");
      setCotizacion(null);
    }
  };

  const actualizar = async () => {
    setError("");
    setMensaje("");
    try {
      let qrImg = qr;
      if (!qrImg) {
        qrImg = await generarQR(`folio:${folio}`);
        setQR(qrImg);
      }
      await actualizarEstadoPagoYQR(cotizacion.id, pago, qrImg!);
      setMensaje("Estado de pago y QR actualizados");
    } catch (e) {
      setError("Error al actualizar estado de pago o QR");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Detalle de Registro</h2>
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Folio</label>
        <input className="border p-1 w-full" value={folio} onChange={e => setFolio(e.target.value)} />
        <button className="mt-2 bg-blue-600 text-white px-3 py-1 rounded" onClick={buscar} type="button">Buscar</button>
      </div>
      {cotizacion && (
        <div className="space-y-2">
          <div><b>Paciente:</b> {cotizacion.paciente_id || "Sin asignar"}</div>
          <div><b>Total:</b> ${cotizacion.total}</div>
          <div>
            <label className="block font-semibold">Estado de Pago</label>
            <select className="border p-1 w-full" value={pago} onChange={e => setPago(e.target.value)}>
              <option value="Pagado">Pagado</option>
              <option value="Pendiente">Pendiente</option>
            </select>
          </div>
          <button className="bg-green-600 text-white px-3 py-1 rounded" onClick={actualizar} type="button">Actualizar Estado y QR</button>
          {qr && (
            <div className="mt-2">
              <div className="font-semibold">QR del registro:</div>
              <img src={qr} alt="QR" className="w-32 h-32" />
            </div>
          )}
        </div>
      )}
      {mensaje && <div className="mt-2 text-green-700">{mensaje}</div>}
      {error && <div className="mt-2 text-red-600">{error}</div>}
    </div>
  );
};

export default DetalleRegistro;
