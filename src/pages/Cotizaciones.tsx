
import React, { useState } from "react";
import { CotizacionForm, CotizacionItem } from "../components/CotizacionForm";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const Cotizaciones: React.FC = () => {
  const [cotizacion, setCotizacion] = useState<{ items: CotizacionItem[]; total: number; fecha: string; vencimiento: string } | null>(null);

  const handleSubmit = (items: CotizacionItem[], total: number) => {
    const fecha = new Date();
    const vencimiento = new Date(fecha);
    vencimiento.setMonth(fecha.getMonth() + 1);
    setCotizacion({
      items,
      total,
      fecha: fecha.toLocaleDateString(),
      vencimiento: vencimiento.toLocaleDateString(),
    });
  };

  const exportarPDF = () => {
    if (!cotizacion) return;
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Cornu S.A.", 14, 18);
    doc.setFontSize(12);
    doc.text("Cotización de Análisis Clínicos", 14, 28);
    doc.setFontSize(10);
    doc.text(`Fecha: ${cotizacion.fecha}`, 14, 36);
    doc.text(`Válida hasta: ${cotizacion.vencimiento}`, 14, 42);
    autoTable(doc, {
      startY: 48,
      head: [["Análisis", "Precio"]],
      body: cotizacion.items.map(a => [a.nombre, `$${a.precio}`]),
      theme: 'grid',
      headStyles: { fillColor: [220, 220, 220] },
    });
    const finalY = (doc as any).lastAutoTable.finalY || 60;
    doc.setFontSize(12);
    doc.text(`Total: $${cotizacion.total}`, 14, finalY + 10);
    doc.save(`cotizacion_${cotizacion.fecha.replace(/\//g, '-')}.pdf`);
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Generar Cotización</h2>
      <CotizacionForm onSubmit={handleSubmit} />
      {cotizacion && (
        <div className="mt-6 border p-4 rounded bg-gray-50">
          <h3 className="font-bold text-lg mb-2">Cotización</h3>
          <div className="mb-2">Fecha: {cotizacion.fecha}</div>
          <div className="mb-2 font-semibold text-red-600">Válida hasta: {cotizacion.vencimiento}</div>
          <table className="w-full border mb-2">
            <thead>
              <tr className="bg-gray-100">
                <th>Análisis</th>
                <th>Precio</th>
              </tr>
            </thead>
            <tbody>
              {cotizacion.items.map(a => (
                <tr key={a.id} className="border-t">
                  <td>{a.nombre}</td>
                  <td>${a.precio}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="font-bold text-lg">Total: ${cotizacion.total}</div>
          <button onClick={exportarPDF} className="mt-4 bg-green-600 text-white px-3 py-1 rounded">Descargar PDF</button>
        </div>
      )}
    </div>
  );
};

export default Cotizaciones;
