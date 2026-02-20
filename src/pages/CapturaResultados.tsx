import React, { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { registrarLog } from "../lib/log-api";
import { getCotizacionesPorFolio } from "../lib/cotizaciones-api";
import { obtenerResultadosPorCotizacion, guardarResultado } from "../lib/resultados-api";
import { getAnalisis } from "../lib/analisis-api";

const CapturaResultados: React.FC = () => {
  const [folio, setFolio] = useState("");
  const [cotizacion, setCotizacion] = useState<any>(null);
  const [analisis, setAnalisis] = useState<any[]>([]);
  const [valores, setValores] = useState<Record<string, string>>({});
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    getAnalisis().then(setAnalisis);
  }, []);

  const buscar = async () => {
    setError("");
    setMensaje("");
    try {
      const cot = await getCotizacionesPorFolio(Number(folio));
      setCotizacion(cot);
      // Precargar resultados existentes si los hay
      const resultados = await obtenerResultadosPorCotizacion(cot.id);
      const valoresPrecargados: Record<string, string> = {};
      resultados.forEach(r => { valoresPrecargados[r.analisis_id] = r.valor.toString(); });
      setValores(valoresPrecargados);
    } catch (e) {
      setError("No se encontró la cotización/registro");
      setCotizacion(null);
    }
  };

  const { user } = useAuth();
  const guardar = async (analisis_id: string) => {
    setError("");
    setMensaje("");
    try {
      await guardarResultado({
        paciente_id: cotizacion.paciente_id,
        cotizacion_id: cotizacion.id,
        analisis_id,
        valor: Number(valores[analisis_id]),
      });
      // Log de captura de resultado
      if (user) {
        await registrarLog({ usuario_id: user.id, accion: "captura_resultado", entidad: "resultados", entidad_id: analisis_id });
      }
      setMensaje("Resultado guardado");
    } catch (e) {
      setError("Error al guardar resultado");
    }
  };

  // Validación de rango
  function fueraDeRango(a: any, valor: string) {
    if (!a.rango) return false;
    const match = a.rango.match(/([\d.]+)[-–]([\d.]+)/);
    if (match) {
      const min = parseFloat(match[1]);
      const max = parseFloat(match[2]);
      const v = parseFloat(valor);
      return v < min || v > max;
    }
    // Si el rango es tipo "<200" o similar
    if (a.rango.startsWith("<")) {
      const max = parseFloat(a.rango.replace("<", ""));
      return parseFloat(valor) >= max;
    }
    if (a.rango.startsWith(">")) {
      const min = parseFloat(a.rango.replace(">", ""));
      return parseFloat(valor) <= min;
    }
    return false;
  }

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Captura de Resultados</h2>
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Folio</label>
        <input className="border p-1 w-full" value={folio} onChange={e => setFolio(e.target.value)} />
        <button className="mt-2 bg-blue-600 text-white px-3 py-1 rounded" onClick={buscar} type="button">Buscar</button>
      </div>
      {cotizacion && (
        <div className="space-y-2">
          <div><b>Paciente:</b> {cotizacion.paciente_id || "Sin asignar"}</div>
          <div><b>Total:</b> ${cotizacion.total}</div>
          <table className="w-full border mt-4">
            <thead>
              <tr className="bg-gray-100">
                <th>Análisis</th>
                <th>Valor</th>
                <th>Unidad</th>
                <th>Rango</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cotizacion.items && analisis.length > 0 && cotizacion.items.map((item: any) => {
                const a = analisis.find(an => an.id === item.id);
                if (!a) return null;
                const valor = valores[a.id] || "";
                const out = valor && fueraDeRango(a, valor);
                return (
                  <tr key={a.id}>
                    <td>{a.nombre}</td>
                    <td>
                      <input
                        className={`border p-1 w-24 ${out ? "text-red-700 font-bold" : ""}`}
                        value={valor}
                        onChange={e => setValores(v => ({ ...v, [a.id]: e.target.value }))}
                        type="number"
                      />
                    </td>
                    <td>{a.unidad}</td>
                    <td>{a.rango}</td>
                    <td>
                      <button className="bg-green-600 text-white px-2 py-1 rounded" onClick={() => guardar(a.id)} type="button">Guardar</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {mensaje && <div className="mt-2 text-green-700">{mensaje}</div>}
      {error && <div className="mt-2 text-red-600">{error}</div>}
    </div>
  );
};

export default CapturaResultados;
