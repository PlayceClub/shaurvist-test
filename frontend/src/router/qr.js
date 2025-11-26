import QRCode from 'qrcode';
import { createCanvas, loadImage } from 'canvas';
import { resolve } from 'path';

const url = 'https://t.me/whitelCasper';
const size = 300;
const canvas = createCanvas(size, size);

async function generateQR() {
  try {
    // Генерация QR
    await QRCode.toCanvas(canvas, url, {
      errorCorrectionLevel: 'H',
      color: {
        dark: '#ff8f30',
        light: '#1e1e1e'
      }
    });

    // Логотип из public
    const logoPath = '/Users/mouse_mc/Desktop/project/frontend/public/favicon.ico';
    const logo = await loadImage(logoPath);

    // Размер логотипа ~20% от QR
    const logoSize = size * 0.2;

    const ctx = canvas.getContext('2d');
    ctx.drawImage(logo, (size - logoSize) / 2, (size - logoSize) / 2, logoSize, logoSize);

    // Base64 готовый для <img>
    const base64 = canvas.toDataURL();
    console.log(base64);
  } catch (err) {
    console.error(err);
  }
}

generateQR();
