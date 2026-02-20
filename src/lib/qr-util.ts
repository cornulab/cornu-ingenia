import QRCode from "qrcode";

export async function generarQR(texto: string): Promise<string> {
  return await QRCode.toDataURL(texto, { width: 256 });
}
