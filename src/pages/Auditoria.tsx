import React, { useState } from "react";
import { obtenerLogActividad } from "../lib/log-api";

const Auditoria: React.FC = () => {
  const [fecha, setFecha] = useState(() => new Date().toISOString().slice(0, 10));
  const [logs, setLogs] = useState<any[]>([]);
  const [error, setError] = useState("");

  const consultar = async () => {
    setError("");
    try {
      const data = await obtenerLogActividad({ fecha });
      setLogs(data);
    } catch (e) {
      setError("Error al consultar auditoría");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Auditoría / Log de Actividad</h2>
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Fecha</label>
        <input type="date" className="border p-1 w-full" value={fecha} onChange={e => setFecha(e.target.value)} />
        <button className="mt-2 bg-blue-600 text-white px-3 py-1 rounded" onClick={consultar} type="button">Consultar</button>
      </div>
      {logs.length > 0 && (
        <table className="w-full border mb-2 text-xs">
          <thead>
            <tr className="bg-gray-100">
              <th>Fecha</th>
              <th>Usuario</th>
              <th>Acción</th>
              <th>Entidad</th>
              <th>ID Entidad</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log, i) => (
              <tr key={i}>
                <td>{new Date(log.fecha).toLocaleString()}</td>
                <td>{log.usuario_id}</td>
                <td>{log.accion}</td>
                <td>{log.entidad}</td>
                <td>{log.entidad_id}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {error && <div className="mt-2 text-red-600">{error}</div>}
    </div>
  );
};

export default Auditoria;
