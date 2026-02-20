import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { registrarLog } from "../lib/log-api";
import { registrarPaciente, buscarPacientePorFolio } from "../lib/pacientes-api";
import { actualizarCotizacionConPaciente, actualizarEstadoPagoYQR } from "../lib/registro-api";
import { generarQR } from "../lib/qr-util";
import { getCotizacionesPorFolio } from "../lib/cotizaciones-api";

const RegistroPaciente: React.FC = () => {
  const [folioCotizacion, setFolioCotizacion] = useState("");
  const [cotizacion, setCotizacion] = useState<any>(null);
  const [form, setForm] = useState({ nombre: "", fecha_nacimiento: "", sexo: "", telefono: "", email: "" });
  const [paciente, setPaciente] = useState<any>(null);
  const [pago, setPago] = useState("Pendiente");
  const [qr, setQR] = useState<string | null>(null);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  // Buscar cotización por folio
  const buscarCotizacion = async () => {
    setError("");
    setMensaje("");
    try {
      const cot = await getCotizacionesPorFolio(Number(folioCotizacion));
      setCotizacion(cot);
      setMensaje("Cotización encontrada. Completa los datos del paciente.");
    } catch (e) {
      setError("No se encontró la cotización");
      setCotizacion(null);
    }
  };

  const { user } = useAuth();
  // Registrar paciente y asociar a cotización
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMensaje("");
    try {
      const nuevo = await registrarPaciente({ ...form });
      setPaciente(nuevo);
      await actualizarCotizacionConPaciente(cotizacion.id, nuevo.id);
      // Generar QR único por folio
      const qrData = `folio:${nuevo.folio}`;
      const qrImg = await generarQR(qrData);
      setQR(qrImg);
      await actualizarEstadoPagoYQR(cotizacion.id, pago, qrImg);
      // Log de registro de paciente
      if (user) {
        await registrarLog({ usuario_id: user.id, accion: "registro_paciente", entidad: "pacientes", entidad_id: nuevo.id });
        await registrarLog({ usuario_id: user.id, accion: "asociar_cotizacion", entidad: "cotizaciones", entidad_id: cotizacion.id });
      }
      setMensaje("Paciente registrado y cotización convertida a registro exitosamente.");
    } catch (e) {
      setError("Error al registrar paciente o asociar cotización");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Registro de Pacientes</h2>
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Folio de Cotización</label>
        <input className="border p-1 w-full" value={folioCotizacion} onChange={e => setFolioCotizacion(e.target.value)} />
        <button className="mt-2 bg-blue-600 text-white px-3 py-1 rounded" onClick={buscarCotizacion} type="button">Buscar Cotización</button>
      </div>
      {cotizacion && (
        <form onSubmit={handleSubmit} className="space-y-2">
          <div>
            <label className="block font-semibold">Nombre</label>
            <input className="border p-1 w-full" value={form.nombre} onChange={e => setForm(f => ({ ...f, nombre: e.target.value }))} required />
          </div>
          <div>
            <label className="block font-semibold">Fecha de Nacimiento</label>
            <input type="date" className="border p-1 w-full" value={form.fecha_nacimiento} onChange={e => setForm(f => ({ ...f, fecha_nacimiento: e.target.value }))} required />
          </div>
          <div>
            <label className="block font-semibold">Sexo</label>
            <select className="border p-1 w-full" value={form.sexo} onChange={e => setForm(f => ({ ...f, sexo: e.target.value }))} required>
              <option value="">Selecciona</option>
              <option value="M">Masculino</option>
              <option value="F">Femenino</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold">Teléfono</label>
            <input className="border p-1 w-full" value={form.telefono} onChange={e => setForm(f => ({ ...f, telefono: e.target.value }))} />
          </div>
          <div>
            <label className="block font-semibold">Email</label>
            <input className="border p-1 w-full" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
          </div>
          <div>
            <label className="block font-semibold">Estado de Pago</label>
            <select className="border p-1 w-full" value={pago} onChange={e => setPago(e.target.value)}>
              <option value="Pagado">Pagado</option>
              <option value="Pendiente">Pendiente</option>
            </select>
          </div>
          <button className="bg-green-600 text-white px-3 py-1 rounded" type="submit">Registrar Paciente</button>
        </form>
      )}
      {qr && (
        <div className="mt-4">
          <div className="font-semibold">QR generado para el folio:</div>
          <img src={qr} alt="QR" className="w-32 h-32" />
        </div>
      )}
      {mensaje && <div className="mt-2 text-green-700">{mensaje}</div>}
      {error && <div className="mt-2 text-red-600">{error}</div>}
    </div>
  );
};

export default RegistroPaciente;
