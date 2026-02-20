import React, { useEffect, useState } from "react";
import { getAnalisis } from "../lib/analisis-api";

export type CotizacionItem = {
  id: string;
  nombre: string;
  precio: number;
};

interface CotizacionFormProps {
  onSubmit: (items: CotizacionItem[], total: number) => void;
}

export const CotizacionForm: React.FC<CotizacionFormProps> = ({ onSubmit }) => {
  const [analisis, setAnalisis] = useState<CotizacionItem[]>([]);
  const [seleccionados, setSeleccionados] = useState<CotizacionItem[]>([]);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    getAnalisis().then(data => {
      setAnalisis(data.map(a => ({ id: a.id, nombre: a.nombre, precio: a.precio })));
    });
  }, []);

  const agregar = (item: CotizacionItem) => {
    if (!seleccionados.find(a => a.id === item.id)) {
      setSeleccionados([...seleccionados, item]);
    }
  };

  const quitar = (id: string) => {
    setSeleccionados(seleccionados.filter(a => a.id !== id));
  };

  const total = seleccionados.reduce((sum, a) => sum + a.precio, 0);

  const opciones = analisis.filter(a =>
    a.nombre.toLowerCase().includes(busqueda.toLowerCase()) &&
    !seleccionados.find(s => s.id === a.id)
  );

  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit(seleccionados, total); }} className="space-y-4">
      <div>
        <input
          className="border p-1 w-full"
          placeholder="Buscar análisis..."
          value={busqueda}
          onChange={e => setBusqueda(e.target.value)}
        />
        {busqueda && opciones.length > 0 && (
          <ul className="border bg-white max-h-40 overflow-auto mt-1">
            {opciones.map(a => (
              <li key={a.id} className="p-2 hover:bg-gray-100 cursor-pointer" onClick={() => agregar(a)}>
                {a.nombre} (${a.precio})
              </li>
            ))}
          </ul>
        )}
      </div>
      <div>
        <h4 className="font-semibold mb-2">Seleccionados</h4>
        <ul>
          {seleccionados.map(a => (
            <li key={a.id} className="flex justify-between items-center border-b py-1">
              <span>{a.nombre} (${a.precio})</span>
              <button type="button" className="text-red-600" onClick={() => quitar(a.id)}>Quitar</button>
            </li>
          ))}
        </ul>
      </div>
      <div className="font-bold text-lg">Total: ${total}</div>
      <button type="submit" className="bg-blue-600 text-white px-3 py-1 rounded">Generar Cotización</button>
    </form>
  );
};
