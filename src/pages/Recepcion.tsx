import React, { useState } from "react";
import { generarQR } from "../lib/qr-util";

const metodosPago = ["tarjeta", "transferencia", "efectivo", "cortecia"];

const Recepcion: React.FC = () => {
  const [form, setForm] = useState({
    nombre: "",
    edad: "",
    sexo: "",
    direccion: "",
    correo: "",
    metodo_pago: metodosPago[0],
    estado_pago: "Pendiente",
  });
  const [folio, setFolio] = useState(() => Math.floor(Math.random() * 1000000).toString());
  const [qr, setQR] = useState<string | null>(null);
  const [mensaje, setMensaje] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí guardarías en la base de datos
    const qrData = `folio:${folio}`;
    const qrImg = await generarQR(qrData);
    setQR(qrImg);
    setMensaje("Registro guardado y QR generado");
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Recepción de Pacientes</h2>
      <form onSubmit={handleSubmit} className="space-y-2">
        <div>
          <label className="block font-semibold">Folio</label>
          <input className="border p-1 w-full" value={folio} disabled />
        </div>
        <div>
          <label className="block font-semibold">Nombre</label>
          <input className="border p-1 w-full" name="nombre" value={form.nombre} onChange={handleChange} required />
        </div>
        <div>
          <label className="block font-semibold">Edad</label>
          <input className="border p-1 w-full" name="edad" value={form.edad} onChange={handleChange} required />
        </div>
        <div>
          <label className="block font-semibold">Sexo</label>
          <select className="border p-1 w-full" name="sexo" value={form.sexo} onChange={handleChange} required>
            <option value="">Selecciona</option>
            <option value="M">Masculino</option>
            <option value="F">Femenino</option>
          </select>
        </div>
        <div>
          <label className="block font-semibold">Dirección</label>
          <input className="border p-1 w-full" name="direccion" value={form.direccion} onChange={handleChange} />
        </div>
        <div>
          <label className="block font-semibold">Correo</label>
          <input className="border p-1 w-full" name="correo" value={form.correo} onChange={handleChange} />
        </div>
        <div>
          <label className="block font-semibold">Método de Pago</label>
          <select className="border p-1 w-full" name="metodo_pago" value={form.metodo_pago} onChange={handleChange}>
            {metodosPago.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
        <div>
          <label className="block font-semibold">Estado de Pago</label>
          <select className="border p-1 w-full" name="estado_pago" value={form.estado_pago} onChange={handleChange}>
            <option value="Pagado">Pagado</option>
            <option value="Pendiente">Pendiente</option>
          </select>
        </div>
        <button className="bg-green-600 text-white px-3 py-1 rounded" type="submit">Registrar y Generar QR</button>
      </form>
      {qr && (
        <div className="mt-4">
          <div className="font-semibold">QR generado para el folio:</div>
          <img src={qr} alt="QR" className="w-32 h-32" />
        </div>
      )}
      {mensaje && <div className="mt-2 text-green-700">{mensaje}</div>}
    </div>
  );
};

export default Recepcion;
