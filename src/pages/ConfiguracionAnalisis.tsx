
import React, { useEffect, useState } from 'react';
import { AnalisisForm } from '../components/AnalisisForm';
import { getAnalisis, addAnalisis, updateAnalisis, deleteAnalisis } from '../lib/analisis-api';

type Analisis = {
  id: string;
  nombre: string;
  precio: number;
  unidad: string;
  rango: string;
};

const precargados: Omit<Analisis, 'id'>[] = [
  { nombre: 'Glucosa', precio: 80, unidad: 'mg/dL', rango: '70-110' },
  { nombre: 'Biometría', precio: 150, unidad: 'N/A', rango: 'Ver detalle' },
  { nombre: 'Colesterol', precio: 120, unidad: 'mg/dL', rango: '<200' },
  { nombre: 'TSH', precio: 280, unidad: 'uIU/mL', rango: '0.4-4.0' },
  { nombre: 'Triglicéridos', precio: 120, unidad: 'mg/dL', rango: '<150' },
];

const ConfiguracionAnalisis: React.FC = () => {
  const [analisis, setAnalisis] = useState<Analisis[]>([]);
  const [editando, setEditando] = useState<Analisis | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getAnalisis()
      .then(async (data) => {
        if (!data.length) {
          // Precarga si está vacío
          for (const a of precargados) {
            await addAnalisis(a);
          }
          const nuevos = await getAnalisis();
          setAnalisis(nuevos);
        } else {
          setAnalisis(data);
        }
      })
      .catch(e => setError('Error cargando análisis'))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (nuevo: Analisis) => {
    setError(null);
    try {
      if (nuevo.id && analisis.find(a => a.id === nuevo.id)) {
        const actualizado = await updateAnalisis(nuevo.id, {
          nombre: nuevo.nombre,
          precio: nuevo.precio,
          unidad: nuevo.unidad,
          rango: nuevo.rango,
        });
        setAnalisis(prev => prev.map(a => a.id === nuevo.id ? actualizado : a));
      } else {
        const creado = await addAnalisis({
          nombre: nuevo.nombre,
          precio: nuevo.precio,
          unidad: nuevo.unidad,
          rango: nuevo.rango,
        });
        setAnalisis(prev => [...prev, creado]);
      }
      setEditando(null);
    } catch (e) {
      setError('Error guardando análisis');
    }
  };

  const handleDelete = async (id: string) => {
    setError(null);
    try {
      await deleteAnalisis(id);
      setAnalisis(prev => prev.filter(a => a.id !== id));
    } catch (e) {
      setError('Error eliminando análisis');
    }
  };

  if (loading) return <div className="p-4">Cargando...</div>;

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Configuración de Análisis</h2>
      {error && <div className="text-red-600 mb-2">{error}</div>}
      <AnalisisForm onSave={handleSave} initial={editando} />
      <table className="w-full mt-6 border">
        <thead>
          <tr className="bg-gray-100">
            <th>Nombre</th>
            <th>Precio</th>
            <th>Unidad</th>
            <th>Rango</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {analisis.map(a => (
            <tr key={a.id} className="border-t">
              <td>{a.nombre}</td>
              <td>${a.precio}</td>
              <td>{a.unidad}</td>
              <td>{a.rango}</td>
              <td>
                <button className="text-blue-600 mr-2" onClick={() => setEditando(a)}>Editar</button>
                <button className="text-red-600" onClick={() => handleDelete(a.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ConfiguracionAnalisis;
