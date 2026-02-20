import React, { useState } from 'react';

export type Analisis = {
  id?: string;
  nombre: string;
  precio: number;
  unidad: string;
  rango: string;
};

interface AnalisisFormProps {
  onSave: (analisis: Analisis) => void;
  initial?: Analisis | null;
}

export const AnalisisForm: React.FC<AnalisisFormProps> = ({ onSave, initial }) => {
  const [nombre, setNombre] = useState(initial?.nombre || '');
  const [precio, setPrecio] = useState(initial?.precio || 0);
  const [unidad, setUnidad] = useState(initial?.unidad || '');
  const [rango, setRango] = useState(initial?.rango || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: initial?.id,
      nombre,
      precio,
      unidad,
      rango,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input
        className="border p-1 w-full"
        placeholder="Nombre"
        value={nombre}
        onChange={e => setNombre(e.target.value)}
        required
      />
      <input
        className="border p-1 w-full"
        placeholder="Precio"
        type="number"
        value={precio}
        onChange={e => setPrecio(Number(e.target.value))}
        required
      />
      <input
        className="border p-1 w-full"
        placeholder="Unidad"
        value={unidad}
        onChange={e => setUnidad(e.target.value)}
        required
      />
      <input
        className="border p-1 w-full"
        placeholder="Rango de referencia"
        value={rango}
        onChange={e => setRango(e.target.value)}
        required
      />
      <button type="submit" className="bg-blue-600 text-white px-3 py-1 rounded">{initial ? 'Actualizar' : 'Agregar'}</button>
    </form>
  );
};
