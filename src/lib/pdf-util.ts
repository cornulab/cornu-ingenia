import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { getLogoBase64 } from "./logo-util";

export async function generarPDFResultados({
  folio,
  paciente,
  items,
  firma = "",
  qrImg = ""
}: {
  folio: string;
  paciente: { nombre: string; fecha_nacimiento: string };
  items: Array<{ nombre: string; valor: string; unidad: string; rango: string }>;
  firma?: string;
  qrImg?: string;
}) {
  const doc = new jsPDF();
  // Logo y encabezado
  const logo = await getLogoBase64();
  doc.addImage(logo, "PNG", 14, 8, 24, 24);
  doc.setFontSize(18);
  doc.text("Cornu S.A.", 42, 18);
  doc.setFontSize(10);
  doc.text("Poniente 4 No.26, Orizaba, Ver.", 42, 24);
  doc.text("Tel: 272-725-1628 / 271-111-9130", 42, 29);
  doc.setFontSize(12);
  doc.text("Resultados de Análisis Clínicos", 14, 40);
  doc.setFontSize(10);
  doc.text(`Folio: ${folio}`, 14, 46);
  doc.text(`Paciente: ${paciente.nombre}`, 14, 52);
  doc.text(`Fecha de nacimiento: ${paciente.fecha_nacimiento}`, 14, 58);
  autoTable(doc, {
    startY: 64,
    head: [["Análisis", "Resultado", "Rangos", "Unidades"]],
    body: items.map(a => [a.nombre, a.valor, a.rango, a.unidad]),
    theme: 'grid',
    headStyles: { fillColor: [220, 220, 220] },
  });
  let y = (doc as any).lastAutoTable.finalY || 80;
  // Firma, sello y QR
  doc.text("Firma del Químico:", 14, y + 16);
  if (firma) doc.text(firma, 50, y + 16);
  if (qrImg) doc.addImage(qrImg, "PNG", 150, y + 2, 32, 32);
  // Aviso legal
  doc.setFontSize(8);
  doc.text("Términos de privacidad: Sus datos serán tratados conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.", 14, y + 28, { maxWidth: 180 });
  doc.text("Resultados deben ser interpretados por un médico.", 14, y + 32);
  return doc;
}

export async function descargarPDFResultados(args: Parameters<typeof generarPDFResultados>[0]) {
  const doc = await generarPDFResultados(args);
  doc.save(`resultados_${args.folio}.pdf`);
}

export async function obtenerPDFBlob(args: Parameters<typeof generarPDFResultados>[0]) {
  const doc = await generarPDFResultados(args);
  return doc.output("blob");
}
