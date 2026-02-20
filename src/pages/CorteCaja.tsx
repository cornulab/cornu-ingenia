import React, { useState } from "react";
import { obtenerCorteCaja } from "../lib/caja-api";

const CorteCaja: React.FC = () => {
  const [fecha, setFecha] = useState(() => new Date().toISOString().slice(0, 10));
  const [pagos, setPagos] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [total, setTotal] = useState(0);

  const consultar = async () => {
    setError("");
    try {
      const data = await obtenerCorteCaja(fecha);
      setPagos(data);
      setTotal(data.reduce((sum, p) => sum + Number(p.monto), 0));
    } catch (e) {
      setError("Error al consultar pagos");
    }
  };

  const resumen = pagos.reduce((acc, p) => {
    acc[p.metodo_pago] = (acc[p.metodo_pago] || 0) + Number(p.monto);
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Corte de Caja Diario</h2>
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Fecha</label>
        <input type="date" className="border p-1 w-full" value={fecha} onChange={e => setFecha(e.target.value)} />
        <button className="mt-2 bg-blue-600 text-white px-3 py-1 rounded" onClick={consultar} type="button">Consultar</button>
      </div>
      {Object.keys(resumen).length > 0 && (
        <table className="w-full border mb-2">
          <thead>
            <tr className="bg-gray-100">
              <th>Método de Pago</th>
              <th>Monto</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(resumen).map(([metodo, monto]) => (
              <tr key={metodo}>
                <td>{metodo}</td>
                <td>${monto.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div className="font-bold text-lg">Total: ${total.toFixed(2)}</div>
      {error && <div className="mt-2 text-red-600">{error}</div>}
    </div>
  );
};

export default CorteCaja;
