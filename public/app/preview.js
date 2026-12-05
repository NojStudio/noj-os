// No'j OS · copias ligeras para el preview del cliente.
// Se generan en el navegador antes de subir: el original se guarda intacto para el equipo
// y el cliente ve la copia ligera. Si el navegador no puede, se sube solo el original
// y el archivo queda marcado para optimizarlo después desde otra compu.

const IMG_MAX = 2048;          // lado largo de la foto de preview
const IMG_Q = 0.85;
const VID_LONG = 1920;         // 1080×1920 para un reel vertical
const VID_SHORT = 1080;
const VID_BITRATE = 6_000_000; // ~6 Mbps: se ve bien en el celular y carga rápido
const POSTER_MAX = 1080;

let MB = null;
async function lib() {
  if (!MB) MB = await import('/app/vendor/mediabunny-1.66.0.min.mjs');
  return MB;
}

const even = (n) => Math.max(2, Math.round(n / 2) * 2);
const baseName = (name) => String(name || 'archivo').replace(/\.[^.]+$/, '').replace(/[^\w-]+/g, '_').slice(0, 60);
const toBlob = (canvas, type, q) => new Promise((res) => canvas.toBlob(res, type, q));

export const isVideo = (f) => (f.type || '').startsWith('video/');
export const isImage = (f) => (f.type || '').startsWith('image/') && !/gif|svg/.test(f.type);

// ---------- fotos ----------
async function imagePreview(file) {
  const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const s = Math.min(1, IMG_MAX / Math.max(bmp.width, bmp.height));
  // Ya es ligera: no hace falta copia.
  if (s === 1 && file.size < 1.5 * 1024 * 1024) { bmp.close?.(); return null; }
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
  const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(bmp, 0, 0, c.width, c.height);
  bmp.close?.();
  const blob = await toBlob(c, 'image/jpeg', IMG_Q);
  if (!blob || blob.size >= file.size) return null;
  return new File([blob], baseName(file.name) + '_preview.jpg', { type: 'image/jpeg' });
}

// ---------- portada del video ----------
function videoPoster(file) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file), v = document.createElement('video');
    let done = false;
    const finish = (r) => { if (done) return; done = true; URL.revokeObjectURL(url); v.removeAttribute('src'); v.load(); resolve(r); };
    setTimeout(() => finish(null), 15000);
    v.muted = true; v.playsInline = true; v.preload = 'auto';
    v.onerror = () => finish(null);
    v.onloadedmetadata = () => { v.currentTime = Math.min(0.5, (v.duration || 1) / 2); };
    v.onseeked = async () => {
      try {
        const s = Math.min(1, POSTER_MAX / Math.max(v.videoWidth, v.videoHeight));
        const c = document.createElement('canvas'); c.width = Math.round(v.videoWidth * s); c.height = Math.round(v.videoHeight * s);
        c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
        const blob = await toBlob(c, 'image/jpeg', 0.8);
        finish(blob ? new File([blob], baseName(file.name) + '_portada.jpg', { type: 'image/jpeg' }) : null);
      } catch { finish(null); }
    };
    v.src = url;
  });
}

// ---------- video ----------
export const canCompressVideo = () => typeof window.VideoEncoder === 'function' && typeof window.VideoDecoder === 'function';

async function videoPreview(file, onProgress) {
  if (!canCompressVideo()) throw new Error('Este navegador no puede comprimir video');
  const M = await lib();
  const input = new M.Input({ source: new M.BlobSource(file), formats: M.ALL_FORMATS });
  const vt = await input.getPrimaryVideoTrack();
  if (!vt) throw new Error('El archivo no tiene video');
  const at = await input.getPrimaryAudioTrack();
  const w = vt.displayWidth, h = vt.displayHeight;
  const s = Math.min(1, VID_LONG / Math.max(w, h), VID_SHORT / Math.min(w, h));
  const width = even(w * s), height = even(h * s);
  // Ya es ligero (≤1080p, H.264 y poco peso): no hace falta copia.
  if (s === 1 && vt.codec === 'avc' && file.size < 25 * 1024 * 1024) return null;

  const output = new M.Output({ format: new M.Mp4OutputFormat({ fastStart: 'in-memory' }), target: new M.BufferTarget() });
  const conv = await M.Conversion.init({
    input, output, tracks: 'primary', showWarnings: false,
    video: { width, height, fit: 'fill', codec: 'avc', quality: new M.Quality({ bitrate: VID_BITRATE }), keyFrameInterval: 2, forceTranscode: true },
    // Sin calidad fija: si el original ya trae AAC se copia tal cual (pesa poco y no depende del navegador).
    audio: { codec: 'aac' },
  });
  if (!conv.isValid) throw new Error('No se pudo preparar la conversión');
  // Un preview sin audio no sirve para revisar un reel.
  if (at && !conv.utilizedTracks.some((t) => t.type === 'audio')) throw new Error('Este navegador no puede procesar el audio');
  conv.onProgress = (p) => onProgress && onProgress(p);
  await conv.execute();
  const buf = output.target.buffer;
  if (!buf || buf.byteLength >= file.size * 0.9) return null;
  return new File([buf], baseName(file.name) + '_preview.mp4', { type: 'video/mp4' });
}

// Devuelve { preview, poster, state } · state: 'ok' (listo o no hacía falta) | 'pending' (falta generarlo)
export async function makePreview(file, onProgress) {
  if (isImage(file)) {
    try { return { preview: await imagePreview(file), poster: null, state: 'ok' }; }
    catch { return { preview: null, poster: null, state: 'pending' }; }
  }
  if (isVideo(file)) {
    const poster = await videoPoster(file).catch(() => null);
    try { return { preview: await videoPreview(file, onProgress), poster, state: 'ok' }; }
    catch (e) { console.warn('[preview]', e); return { preview: null, poster, state: 'pending', error: e.message }; }
  }
  return { preview: null, poster: null, state: 'ok' };
}
