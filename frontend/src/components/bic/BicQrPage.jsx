import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Download, QrCode, Sparkles } from 'lucide-react';
import SilkWavesBg from './SilkWavesBg';

const QR_PRESETS = [
  {
    id: 'staff',
    tabLabel: 'QR Gửi Cán Bộ (Điều Ước Số 12)',
    url: 'https://chucmungsinhnhattttt.vercel.app/bic-dieuuoc',
    filename: 'BIC-Cuu-Long-12-Nam-QR-Dieu-Uoc.png',
  },
  {
    id: 'gala',
    tabLabel: 'QR Đầy Đủ Chương Trình Gala',
    url: 'https://chucmungsinhnhattttt.vercel.app/bic-cuulong',
    filename: 'BIC-Cuu-Long-12-Nam-QR-Gala.png',
  },
];

export default function BicQrPage() {
  const [presetIdx, setPresetIdx] = useState(0);
  const [posterUrl, setPosterUrl] = useState('');
  const canvasRef = useRef(null);

  const preset = QR_PRESETS[presetIdx];

  useEffect(() => {
    document.title = 'Mã QR Kỷ Niệm 12 Năm — BIC Cửu Long';
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function drawPoster() {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const W = 860;
      const H = 920;
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // 1. Deep Emerald-Teal Gala Gradient Background
      const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
      bgGrad.addColorStop(0, '#022628');
      bgGrad.addColorStop(0.5, '#044143');
      bgGrad.addColorStop(1, '#011c1e');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // Soft golden ambient glow behind QR
      const glow = ctx.createRadialGradient(W / 2, 410, 40, W / 2, 410, 380);
      glow.addColorStop(0, 'rgba(255, 214, 102, 0.24)');
      glow.addColorStop(1, 'rgba(255, 214, 102, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // 2. Luxury Gold Outer Frame
      ctx.strokeStyle = 'rgba(245, 214, 130, 0.65)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(30, 30, W - 60, H - 60, 32);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(245, 214, 130, 0.28)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(44, 44, W - 88, H - 88, 24);
      ctx.stroke();

      // 3. High-Contrast White-Gold QR Code Card (Large & Centered)
      const qrSize = 572;
      const qrDataUrl = await QRCode.toDataURL(preset.url, {
        width: qrSize,
        margin: 2,
        color: {
          dark: '#004d49',
          light: '#ffffff',
        },
        errorCorrectionLevel: 'H',
      });

      const qrImg = await new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = qrDataUrl;
      });

      if (cancelled) return;

      const cardSize = 620;
      const cardX = (W - cardSize) / 2;
      const cardY = 104;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardSize, cardSize, 32);
      ctx.fill();

      ctx.strokeStyle = '#ffc20e';
      ctx.lineWidth = 5;
      ctx.stroke();

      if (qrImg) {
        ctx.drawImage(qrImg, cardX + 24, cardY + 24, qrSize, qrSize);
      }

      // 4. Clean Link Text Only
      ctx.textAlign = 'center';
      ctx.fillStyle = '#9bd4ce';
      ctx.font = '600 24px "Be Vietnam Pro", sans-serif';
      ctx.fillText(preset.url.replace('https://', ''), W / 2, 808);

      setPosterUrl(canvas.toDataURL('image/png'));
    }

    drawPoster();
    return () => {
      cancelled = true;
    };
  }, [preset]);

  const handleDownload = () => {
    if (!posterUrl) return;
    const link = document.createElement('a');
    link.href = posterUrl;
    link.download = preset.filename;
    link.click();
  };

  return (
    <div className="bic-viewport bic-qr-viewport">
      <SilkWavesBg />
      <main className="bic-qr-main">
        <div className="bic-qr-header">
          <div className="piece-num-badge" style={{ marginBottom: 8 }}>
            <QrCode size={14} />
            <span>MÃ QR KỶ NIỆM 12 NĂM BIC CỬU LONG</span>
          </div>
          <div className="bic-qr-tabs">
            {QR_PRESETS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                className={`bic-qr-tab ${presetIdx === idx ? 'active' : ''}`}
                onClick={() => setPresetIdx(idx)}
              >
                {p.tabLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="bic-qr-preview-wrap">
          <canvas ref={canvasRef} className="bic-qr-canvas" />
        </div>

        <div className="bic-qr-actions">
          <button type="button" className="btn-surprise-pill" onClick={handleDownload}>
            <Download size={17} />
            <span>Tải ảnh Mã QR (PNG) để gửi Zalo / In ấn</span>
          </button>
          <a href={preset.url} className="bic-btn-ghost-dark" style={{ textDecoration: 'none' }}>
            <Sparkles size={15} />
            <span>Mở thử trang</span>
          </a>
        </div>
      </main>
    </div>
  );
}
