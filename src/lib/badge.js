// Draws a campaign "badge": template image + visitor photo + name text.
// All positions are stored as percentages of the template size.

const MAX_DIM = 2400;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function loadImage(src, cors = true) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (cors) img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not load image'));
    img.src = src;
  });
}

export async function ensureFonts() {
  try {
    await Promise.all([
      document.fonts.load('700 40px Poppins'),
      document.fonts.load('500 40px Poppins'),
    ]);
  } catch { /* fall back to system fonts */ }
}

export function canvasSize(template) {
  const w = template.naturalWidth;
  const h = template.naturalHeight;
  const s = Math.min(1, MAX_DIM / Math.max(w, h));
  return { cw: Math.round(w * s), ch: Math.round(h * s) };
}

export function photoGeometry(cfg, cw, ch, photo, zoom = 1) {
  const bx = (Number(cfg.photo_x) / 100) * cw;
  const by = (Number(cfg.photo_y) / 100) * ch;
  const bw = (Number(cfg.photo_w) / 100) * cw;
  const bh = (Number(cfg.photo_h) / 100) * ch;
  if (!photo) return { bx, by, bw, bh, dw: bw, dh: bh, maxX: 0, maxY: 0 };
  const base = Math.max(bw / photo.naturalWidth, bh / photo.naturalHeight);
  const sc = base * zoom;
  const dw = photo.naturalWidth * sc;
  const dh = photo.naturalHeight * sc;
  return { bx, by, bw, bh, dw, dh, maxX: Math.max(0, (dw - bw) / 2), maxY: Math.max(0, (dh - bh) / 2) };
}

function drawFitted(ctx, text, x, y, size, weight, color, maxW) {
  let s = size;
  ctx.textBaseline = 'top';
  ctx.fillStyle = color;
  for (;;) {
    ctx.font = `${weight} ${s}px Poppins, Inter, sans-serif`;
    if (ctx.measureText(text).width <= maxW || s <= 8) break;
    s -= 1;
  }
  ctx.fillText(text, x, y);
}

export function renderBadge(canvas, { template, photo, cfg, name, org, zoom = 1, pan = { x: 0, y: 0 }, placeholder = false }) {
  const { cw, ch } = canvasSize(template);
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d');
  const g = photoGeometry(cfg, cw, ch, photo, zoom);

  const drawPhoto = () => {
    ctx.save();
    ctx.beginPath();
    ctx.rect(g.bx, g.by, g.bw, g.bh);
    ctx.clip();
    if (photo) {
      const x = g.bx + (g.bw - g.dw) / 2 + pan.x * g.maxX;
      const y = g.by + (g.bh - g.dh) / 2 + pan.y * g.maxY;
      ctx.drawImage(photo, x, y, g.dw, g.dh);
    } else if (placeholder) {
      ctx.fillStyle = '#cfd8cf';
      ctx.fillRect(g.bx, g.by, g.bw, g.bh);
      ctx.fillStyle = '#5B665F';
      ctx.font = `600 ${Math.max(14, g.bw * 0.12)}px Poppins, sans-serif`;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      ctx.fillText('Photo', g.bx + g.bw / 2, g.by + g.bh / 2);
    }
    ctx.restore();
  };

  ctx.clearRect(0, 0, cw, ch);
  if (cfg.photo_layer === 'behind') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, cw, ch);
    drawPhoto();
    ctx.drawImage(template, 0, 0, cw, ch);
  } else {
    ctx.drawImage(template, 0, 0, cw, ch);
    drawPhoto();
  }

  ctx.textAlign = 'left';
  const margin = cw * 0.04;
  if (cfg.show_name && name) {
    const x = (Number(cfg.name_x) / 100) * cw;
    const y = (Number(cfg.name_y) / 100) * ch;
    drawFitted(ctx, name, x, y, (Number(cfg.name_size) / 100) * cw, 700, cfg.text_color, cw - x - margin);
  }
  if (cfg.show_org && org) {
    const x = (Number(cfg.org_x) / 100) * cw;
    const y = (Number(cfg.org_y) / 100) * ch;
    drawFitted(ctx, org, x, y, (Number(cfg.org_size) / 100) * cw, 500, cfg.text_color, cw - x - margin);
  }
}

export { clamp };
