# -*- coding: utf-8 -*-
"""
No'j OS - motor de foto (seleccion, enderezado/recorte y revelado para Lightroom Classic)

Uso:
  py noj_foto.py "CARPETA_RAW" --salida "CARPETA_REPORTE"            (prueba: no toca la carpeta de RAW)
  py noj_foto.py "CARPETA_RAW" --salida "CARPETA_REPORTE" --xmp       (escribe .xmp junto a cada RAW, sin sobrescribir)

Lo que hace por cada RAW:
  1. Saca la vista previa JPEG que trae el RAW (tamano completo en la D800).
  2. Caras y ojos (MediaPipe), nitidez en ojos o en el sujeto, luminancia.
  3. Agrupa rafagas (tiempo + parecido) y elige la mejor de cada una.
  4. Enderezado (lineas verticales) y reencuadre 3:2 cuando sobra espacio.
  5. Revelado: base del perfil + exposicion por foto.
Salida: reporte.csv, revision.html con miniaturas, y (con --xmp) los .xmp que Lightroom lee al importar.
Estrellas: 3 = mejor de su rafaga, 2 = alternativa buena, 1 = descartada.
Palabras clave: noj-mejor, noj-alternativa, noj-ojos-cerrados, noj-desenfoque, noj-exposicion,
                noj-enderezada, noj-reencuadre, noj-revisar-recorte
"""
import argparse, csv, html, io, json, math, os, sys, time, urllib.request
from datetime import datetime

import cv2
import numpy as np
import rawpy
import exifread

AQUI = os.path.dirname(os.path.abspath(__file__))
MODELO = os.path.join(AQUI, 'models', 'face_landmarker.task')
MODELO_URL = 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task'
EXT_RAW = ('.nef', '.arw', '.cr2', '.cr3', '.raf', '.dng', '.orf', '.rw2')


# ---------------------------------------------------------------- lectura
def leer_raw(ruta):
    """Devuelve (imagen BGR orientada, flip) usando la vista previa embebida."""
    with rawpy.imread(ruta) as r:
        flip = r.sizes.flip
        t = r.extract_thumb()
        if t.format == rawpy.ThumbFormat.JPEG:
            img = cv2.imdecode(np.frombuffer(t.data, np.uint8), cv2.IMREAD_COLOR)
        else:
            img = cv2.cvtColor(t.data, cv2.COLOR_RGB2BGR)
    if flip == 6:
        img = cv2.rotate(img, cv2.ROTATE_90_CLOCKWISE)
    elif flip == 5:
        img = cv2.rotate(img, cv2.ROTATE_90_COUNTERCLOCKWISE)
    elif flip == 3:
        img = cv2.rotate(img, cv2.ROTATE_180)
    return img, flip


def leer_exif(ruta):
    with open(ruta, 'rb') as f:
        t = exifread.process_file(f, details=False)
    def g(k):
        v = t.get(k)
        return str(v) if v is not None else ''
    fecha = g('EXIF DateTimeOriginal')
    sub = g('EXIF SubSecTimeOriginal') or '0'
    try:
        ts = datetime.strptime(fecha, '%Y:%m:%d %H:%M:%S').timestamp() + float('0.' + sub)
    except Exception:
        ts = os.path.getmtime(ruta)
    return dict(ts=ts, fecha=fecha, iso=g('EXIF ISOSpeedRatings'), vel=g('EXIF ExposureTime'),
                f=g('EXIF FNumber'), focal=g('EXIF FocalLength'), camara=g('Image Model'))


# ---------------------------------------------------------------- caras y ojos
class Caras:
    def __init__(self):
        import mediapipe as mp
        from mediapipe.tasks import python as mpt
        from mediapipe.tasks.python import vision
        if not os.path.exists(MODELO):
            os.makedirs(os.path.dirname(MODELO), exist_ok=True)
            print('Descargando modelo de caras (una sola vez)...')
            urllib.request.urlretrieve(MODELO_URL, MODELO)
        self.mp = mp
        opt = vision.FaceLandmarkerOptions(
            base_options=mpt.BaseOptions(model_asset_path=MODELO),
            output_face_blendshapes=True, num_faces=6,
            min_face_detection_confidence=0.5, min_face_presence_confidence=0.5)
        self.fl = vision.FaceLandmarker.create_from_options(opt)

    def detectar(self, img):
        """Detecta en mosaicos (el detector interno es de corto alcance)."""
        H, W = img.shape[:2]
        res = []
        for nx, ny in ((1, 1), (2, 2), (4, 3)):
            tw, th = (W, H) if nx == 1 else (int(W / nx * 1.25), int(H / ny * 1.25))
            for ix in range(nx):
                for iy in range(ny):
                    x0 = 0 if nx == 1 else int(min(max(0, (ix + .5) * W / nx - tw / 2), W - tw))
                    y0 = 0 if ny == 1 else int(min(max(0, (iy + .5) * H / ny - th / 2), H - th))
                    tile = img[y0:y0 + th, x0:x0 + tw]
                    s = 768 / max(tile.shape[:2])
                    t = cv2.resize(tile, None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
                    r = self.fl.detect(self.mp.Image(image_format=self.mp.ImageFormat.SRGB,
                                                     data=np.ascontiguousarray(cv2.cvtColor(t, cv2.COLOR_BGR2RGB))))
                    for lm, bs in zip(r.face_landmarks, r.face_blendshapes):
                        xs = np.array([p.x for p in lm]) * t.shape[1] / s + x0
                        ys = np.array([p.y for p in lm]) * t.shape[0] / s + y0
                        b = {c.category_name: c.score for c in bs}
                        res.append(dict(box=(xs.min(), ys.min(), xs.max(), ys.max()), xs=xs, ys=ys,
                                        parpadeo=max(b.get('eyeBlinkLeft', 0), b.get('eyeBlinkRight', 0)),
                                        abajo=max(b.get('eyeLookDownLeft', 0), b.get('eyeLookDownRight', 0))))
        res.sort(key=lambda f: -(f['box'][2] - f['box'][0]))
        keep = []
        for f in res:
            x0, y0, x1, y1 = f['box']
            if any(not (x1 < k['box'][0] or x0 > k['box'][2] or y1 < k['box'][1] or y0 > k['box'][3]) for k in keep):
                continue
            keep.append(f)
        return keep


# ojos en la malla de MediaPipe (contorno aproximado)
OJO_IDX = [33, 133, 159, 145, 362, 263, 386, 374]


def nitidez(gris):
    return float(cv2.Laplacian(gris, cv2.CV_64F).var())


def nitidez_ojos(img, f):
    xs, ys = f['xs'][OJO_IDX], f['ys'][OJO_IDX]
    fw = f['box'][2] - f['box'][0]
    x0, x1 = int(xs.min() - fw * .08), int(xs.max() + fw * .08)
    y0, y1 = int(ys.min() - fw * .10), int(ys.max() + fw * .10)
    H, W = img.shape[:2]
    rec = img[max(0, y0):min(H, y1), max(0, x0):min(W, x1)]
    if rec.size == 0:
        return 0.0
    g = cv2.cvtColor(rec, cv2.COLOR_BGR2GRAY)
    g = cv2.resize(g, (256, max(16, int(256 * g.shape[0] / g.shape[1]))), interpolation=cv2.INTER_AREA)
    return nitidez(g)


def nitidez_general(img):
    """Maximo de nitidez por mosaico a 1600 px: algo de la foto tiene que estar enfocado."""
    g = cv2.cvtColor(cv2.resize(img, (1600, int(img.shape[0] * 1600 / img.shape[1])), interpolation=cv2.INTER_AREA),
                     cv2.COLOR_BGR2GRAY)
    H, W = g.shape
    vals = []
    for iy in range(4):
        for ix in range(6):
            t = g[iy * H // 4:(iy + 1) * H // 4, ix * W // 6:(ix + 1) * W // 6]
            if t.std() > 8:
                vals.append(nitidez(t))
    vals.sort()
    return float(np.mean(vals[-3:])) if vals else 0.0


def luminancia(img, caras):
    small = cv2.resize(img, (800, int(img.shape[0] * 800 / img.shape[1])), interpolation=cv2.INTER_AREA)
    L = cv2.cvtColor(small, cv2.COLOR_BGR2LAB)[:, :, 0] / 255.0
    glob = float(np.median(L))
    sc = 800 / img.shape[1]
    vals = []
    for f in caras:
        x0, y0, x1, y1 = [int(v * sc) for v in f['box']]
        r = L[max(0, y0):y1, max(0, x0):x1]
        if r.size > 20:
            vals.append(float(np.median(r)))
    return glob, (float(np.median(vals)) if vals else None), float((L > 0.98).mean())


def dhash(img):
    g = cv2.cvtColor(cv2.resize(img, (17, 16), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY)
    return (g[:, 1:] > g[:, :-1]).flatten()


# ---------------------------------------------------------------- enderezado
def angulo_nivel(img):
    """Inclinacion (grados) a partir de lineas casi verticales; ajuste robusto rollo + perspectiva."""
    h0, w0 = img.shape[:2]
    g = cv2.cvtColor(cv2.resize(img, (1600, int(h0 * 1600 / w0)), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY)
    g = cv2.createCLAHE(2.0, (8, 8)).apply(g)
    L = cv2.createLineSegmentDetector(cv2.LSD_REFINE_STD).detect(g)[0]
    if L is None:
        return 0.0, 0.0
    H, W = g.shape
    d, w, x = [], [], []
    for x1, y1, x2, y2 in L.reshape(-1, 4):
        l = math.hypot(x2 - x1, y2 - y1)
        if l < H * 0.05:
            continue
        a = (math.degrees(math.atan2(y2 - y1, x2 - x1)) + 180) % 180
        if 78 < a < 102:
            d.append(a - 90); w.append(l); x.append((x1 + x2) / 2 / W - 0.5)
    if len(d) < 3:
        return 0.0, 0.0
    d, w, x = map(np.array, (d, w, x))
    A = np.c_[np.ones_like(x), x]
    ww = w.copy()
    for _ in range(10):
        sw = np.sqrt(ww)
        r, k = np.linalg.lstsq(A * sw[:, None], d * sw, rcond=None)[0]
        res = d - (r + k * x)
        ww = w / np.maximum(1, np.abs(res) / 0.6) ** 2
    inl = np.abs(res) < 1.0
    return float(r), float(w[inl].sum() / H)


# ---------------------------------------------------------------- recorte (convencion Lightroom)
def esquinas(c, w, h, ang):
    t = math.radians(ang)
    ux, uy = math.cos(t), math.sin(t)
    vx, vy = -math.sin(t), math.cos(t)
    return [(c[0] + sx * w / 2 * ux + sy * h / 2 * vx, c[1] + sx * w / 2 * uy + sy * h / 2 * vy)
            for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]


def ancho_max(c, ang, W, H, A):
    lo, hi = 0.0, float(W)
    for _ in range(40):
        m = (lo + hi) / 2
        if all(-0.5 <= px <= W + .5 and -0.5 <= py <= H + .5 for px, py in esquinas(c, m, m / A, ang)):
            lo = m
        else:
            hi = m
    return lo


def calcular_recorte(W, H, ang, objetivo=None):
    """objetivo = (cx, cy, ancho deseado) o None para solo enderezar. Devuelve dict Lightroom."""
    A = W / H
    C = (W / 2, H / 2)
    if objetivo is None:
        c, w = C, ancho_max(C, ang, W, H, A)
    else:
        ct, wt = (objetivo[0], objetivo[1]), objetivo[2]
        best = None
        for i in range(11):
            a = i / 10
            cc = (ct[0] + (C[0] - ct[0]) * a, ct[1] + (C[1] - ct[1]) * a)
            wm = min(wt, ancho_max(cc, ang, W, H, A))
            if best is None or wm > best[1] + 1:
                best = (cc, wm)
            if wm >= wt * 0.98:
                break
        c, w = best
    h = w / A
    p = esquinas(c, w, h, ang)
    tl, br = p[0], p[2]
    cl = lambda v: min(1.0, max(0.0, v))
    return dict(CropLeft=cl(tl[0] / W), CropTop=cl(tl[1] / H), CropRight=cl(br[0] / W), CropBottom=cl(br[1] / H),
                CropAngle=ang, area=(w * h) / (W * H), poly=p)


def objetivo_personas(caras, W, H, cfg):
    grandes = [f for f in caras if (f['box'][2] - f['box'][0]) / W >= cfg['cara_min_ancho']]
    if not grandes:
        return None
    x0 = y0 = 1e9; x1 = y1 = -1e9
    for f in grandes:
        bx0, by0, bx1, by1 = f['box']
        fw, fh = bx1 - bx0, by1 - by0
        x0 = min(x0, bx0 - 1.6 * fw); x1 = max(x1, bx1 + 1.6 * fw)
        y0 = min(y0, by0 - 0.9 * fh); y1 = max(y1, by1 + 6.5 * fh)
    m = cfg['margen']
    x0, x1 = max(0, x0 - m * W), min(W, x1 + m * W)
    y0, y1 = max(0, y0 - m * H), min(H, y1 + m * H)
    A = W / H
    bw, bh = x1 - x0, y1 - y0
    w = max(bw, bh * A)
    return ((x0 + x1) / 2, (y0 + y1) / 2, min(w, W))


# ---------------------------------------------------------------- XMP
CON_SIGNO = {'Exposure2012', 'Contrast2012', 'Highlights2012', 'Shadows2012', 'Whites2012', 'Blacks2012', 'Texture',
             'Clarity2012', 'Dehaze', 'Vibrance', 'Saturation', 'ParametricShadows', 'ParametricDarks',
             'ParametricLights', 'ParametricHighlights', 'Tint'}


def _num(v, signo=True):
    if isinstance(v, bool):
        return 'True' if v else 'False'
    if isinstance(v, float):
        s = ('%.4f' % v).rstrip('0').rstrip('.')
        return ('+' + s) if (v > 0 and signo) else s
    if isinstance(v, int):
        return ('+%d' % v) if (v > 0 and signo) else str(v)
    return str(v)


def _curva(nombre, pts):
    lis = ''.join('<rdf:li>%d, %d</rdf:li>' % (a, b) for a, b in pts)
    return '<crs:%s><rdf:Seq>%s</rdf:Seq></crs:%s>' % (nombre, lis, nombre)


LOOK = ('<crs:Look><rdf:Description crs:Name="Adobe Color" crs:Amount="1" crs:UUID="B952C231111CD8E0ECCF14B86BAA7077" '
        'crs:SupportsAmount="false" crs:SupportsMonochrome="false" crs:SupportsOutputReferred="false" '
        'crs:Copyright="&#xA9; 2018 Adobe Systems, Inc."><crs:Group><rdf:Alt><rdf:li xml:lang="x-default">Profiles</rdf:li></rdf:Alt></crs:Group>'
        '<crs:Parameters><rdf:Description crs:Version="18.3" crs:ProcessVersion="15.4" crs:ConvertToGrayscale="False" '
        'crs:CameraProfile="Adobe Standard" crs:LookTable="E1095149FDB39D7A057BAB208837E2E1">'
        + _curva('ToneCurvePV2012', [(0, 0), (22, 16), (40, 35), (127, 127), (224, 230), (240, 246), (255, 255)])
        + _curva('ToneCurvePV2012Red', [(0, 0), (255, 255)]) + _curva('ToneCurvePV2012Green', [(0, 0), (255, 255)])
        + _curva('ToneCurvePV2012Blue', [(0, 0), (255, 255)])
        + '</rdf:Description></crs:Parameters></rdf:Description></crs:Look>')


def crs_atributos(base, extra):
    s = dict(base)
    s.update(extra)
    curva = s.pop('ToneCurvePV2012', [[0, 0], [255, 255]])
    attrs = {'crs:Version': '18.3', 'crs:ProcessVersion': '15.4', 'crs:CameraProfile': 'Adobe Standard',
             'crs:HasSettings': 'True'}
    for k, v in s.items():
        attrs['crs:' + k] = _num(v, k in CON_SIGNO)
    hijos = (_curva('ToneCurvePV2012', curva) + _curva('ToneCurvePV2012Red', [(0, 0), (255, 255)])
             + _curva('ToneCurvePV2012Green', [(0, 0), (255, 255)]) + _curva('ToneCurvePV2012Blue', [(0, 0), (255, 255)])
             + LOOK)
    return attrs, hijos


def xmp_foto(base, ajustes, estrellas, claves):
    attrs, hijos = crs_atributos(base, ajustes)
    attrs['xmp:Rating'] = str(estrellas)
    a = '\n   '.join('%s="%s"' % (k, html.escape(v, quote=True)) for k, v in attrs.items())
    kw = ''.join('<rdf:li>%s</rdf:li>' % html.escape(k) for k in claves)
    return ('<x:xmpmeta xmlns:x="adobe:ns:meta/" x:xmptk="No\'j OS foto">\n'
            ' <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">\n'
            '  <rdf:Description rdf:about=""\n'
            '   xmlns:xmp="http://ns.adobe.com/xap/1.0/"\n'
            '   xmlns:dc="http://purl.org/dc/elements/1.1/"\n'
            '   xmlns:crs="http://ns.adobe.com/camera-raw-settings/1.0/"\n   ' + a + '>\n'
            '   ' + hijos + '\n'
            + ('   <dc:subject><rdf:Bag>%s</rdf:Bag></dc:subject>\n' % kw if claves else '') +
            '  </rdf:Description>\n </rdf:RDF>\n</x:xmpmeta>\n')


def preset_lightroom(base, nombre):
    attrs, hijos = crs_atributos(base, {})
    attrs.update({'crs:PresetType': 'Normal', 'crs:Cluster': '', 'crs:UUID': '6A1B0C0D0E0F4A1B9C2D3E4F50617283',
                  'crs:SupportsAmount': 'False', 'crs:SupportsColor': 'True', 'crs:SupportsMonochrome': 'True',
                  'crs:SupportsHighDynamicRange': 'True', 'crs:SupportsNormalDynamicRange': 'True',
                  'crs:SupportsSceneReferred': 'True', 'crs:SupportsOutputReferred': 'False'})
    a = '\n   '.join('%s="%s"' % (k, html.escape(v, quote=True)) for k, v in attrs.items())
    return ('<x:xmpmeta xmlns:x="adobe:ns:meta/" x:xmptk="No\'j OS foto">\n'
            ' <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">\n'
            '  <rdf:Description rdf:about=""\n   xmlns:crs="http://ns.adobe.com/camera-raw-settings/1.0/"\n   ' + a + '>\n'
            '   <crs:Name><rdf:Alt><rdf:li xml:lang="x-default">%s</rdf:li></rdf:Alt></crs:Name>\n'
            '   <crs:ShortName><rdf:Alt><rdf:li xml:lang="x-default"/></rdf:Alt></crs:ShortName>\n'
            '   <crs:SortName><rdf:Alt><rdf:li xml:lang="x-default"/></rdf:Alt></crs:SortName>\n'
            '   <crs:Group><rdf:Alt><rdf:li xml:lang="x-default">No\'j</rdf:li></rdf:Alt></crs:Group>\n'
            '   <crs:Description><rdf:Alt><rdf:li xml:lang="x-default"/></rdf:Alt></crs:Description>\n'
            '   ' % html.escape(nombre) + hijos + '\n  </rdf:Description>\n </rdf:RDF>\n</x:xmpmeta>\n')


# ---------------------------------------------------------------- principal
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('carpeta')
    ap.add_argument('--salida', required=True)
    ap.add_argument('--perfil', default=os.path.join(AQUI, 'perfiles', 'mercedes_noche.json'))
    ap.add_argument('--xmp', action='store_true', help='escribe .xmp junto a cada RAW (nunca sobrescribe)')
    ap.add_argument('--limite', type=int, default=0)
    a = ap.parse_args()

    P = json.load(open(a.perfil, encoding='utf-8'))
    S, R, X = P['seleccion'], P['recorte'], P['exposicion']
    os.makedirs(os.path.join(a.salida, 'mini'), exist_ok=True)
    raws = sorted(f for f in os.listdir(a.carpeta) if f.lower().endswith(EXT_RAW))
    if a.limite:
        raws = raws[:a.limite]
    print('%d RAW en %s' % (len(raws), a.carpeta))
    caras_det = Caras()
    filas = []
    t0 = time.time()
    for i, nom in enumerate(raws):
        ruta = os.path.join(a.carpeta, nom)
        try:
            img, flip = leer_raw(ruta)
        except Exception as e:
            print('  ! %s: %s' % (nom, e)); continue
        ex = leer_exif(ruta)
        H, W = img.shape[:2]
        caras = caras_det.detectar(img)
        grandes = [f for f in caras if (f['box'][2] - f['box'][0]) / W >= R['cara_min_ancho'] * 0.6]
        # ojos: solo caras suficientemente grandes para juzgar enfoque y parpadeo
        retrato = [f for f in grandes if (f['box'][2] - f['box'][0]) / W >= S['cara_min_juicio']]
        n_ojos = [nitidez_ojos(img, f) for f in retrato]
        cerrados = [f for f in retrato if f['parpadeo'] >= S['ojos_cerrados'] and f['abajo'] < S['mirada_abajo_max']]
        nit_g = nitidez_general(img)
        lum_g, lum_c, clip = luminancia(img, grandes)
        ang, conf = angulo_nivel(img)
        fila = dict(archivo=nom, ts=ex['ts'], fecha=ex['fecha'], iso=ex['iso'], vel=ex['vel'], f=ex['f'],
                    focal=ex['focal'], flip=flip, W=W, H=H, caras=len(grandes),
                    parpadeo=max([f['parpadeo'] for f in retrato], default=0.0),
                    abajo=max([f['abajo'] for f in retrato], default=0.0), cerrados=len(cerrados),
                    retratos=len(retrato), cara_ancho=max([(f['box'][2] - f['box'][0]) / W for f in grandes], default=0.0),
                    nit_ojos=min(n_ojos) if n_ojos else None, nit_ojos_max=max(n_ojos) if n_ojos else None,
                    nit_general=nit_g, lum=lum_g, lum_caras=lum_c, quemado=clip,
                    angulo=ang, conf_angulo=conf, hash=dhash(img), _caras=grandes)
        # miniatura para el reporte
        s = 520 / W
        cv2.imwrite(os.path.join(a.salida, 'mini', nom.rsplit('.', 1)[0] + '.jpg'),
                    cv2.resize(img, (520, int(H * s)), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_JPEG_QUALITY, 82])
        filas.append(fila)
        el = time.time() - t0
        print('  [%d/%d] %s  caras %d  %.1fs/foto' % (i + 1, len(raws), nom, len(grandes), el / (i + 1)), flush=True)

    # ---------- rafagas
    filas.sort(key=lambda r: r['ts'])
    g = 0
    for j, r in enumerate(filas):
        if j > 0:
            p = filas[j - 1]
            r['dif_hash'] = int((r['hash'] != p['hash']).sum())
            if r['ts'] - p['ts'] > S['ventana_rafaga_seg'] or r['dif_hash'] > S['hash_max_dif']:
                g += 1
        r['rafaga'] = g

    # ---------- exposicion de referencia de la sesion
    lums = [r['lum'] for r in filas]
    lum_ref = X['lum_ref'] or (float(np.median(lums)) if lums else 0.12)

    # ---------- decisiones
    for r in filas:
        motivos = []
        if r['cerrados']:
            motivos.append('noj-ojos-cerrados')
        if r['retratos'] and r['nit_ojos_max'] < S['nitidez_min_cara']:
            motivos.append('noj-desenfoque')
        elif not r['retratos'] and r['nit_general'] < S['nitidez_min_general']:
            motivos.append('noj-desenfoque')
        if r['lum'] < S['lum_min'] or r['lum'] > S['lum_max']:
            motivos.append('noj-exposicion')
        r['motivos'] = motivos
        r['calidad'] = ((r['nit_ojos'] or 0) / 100 if r['retratos'] else r['nit_general'] / 100) \
            + (0.5 * (1 - r['parpadeo']) if r['retratos'] else 0) - 0.5 * len(motivos)
    for gid in sorted(set(r['rafaga'] for r in filas)):
        grupo = [r for r in filas if r['rafaga'] == gid]
        ref = max(((r['nit_ojos'] or 0) if r['retratos'] else r['nit_general']) for r in grupo) or 1
        for r in grupo:
            v = (r['nit_ojos'] or 0) if r['retratos'] else r['nit_general']
            if len(grupo) > 1 and v < ref * S['nitidez_rel_rafaga'] and 'noj-desenfoque' not in r['motivos']:
                r['motivos'].append('noj-desenfoque')
        buenas = sorted([r for r in grupo if not r['motivos']], key=lambda r: -r['calidad'])
        for r in grupo:
            if r['motivos']:
                r['estrellas'] = 1
            elif r is buenas[0]:
                r['estrellas'] = 3; r['motivos'].insert(0, 'noj-mejor')
            else:
                r['estrellas'] = 2; r['motivos'].insert(0, 'noj-alternativa')

    # ---------- recorte y revelado
    for r in filas:
        W, H = r['W'], r['H']
        ajustes = {}
        lum = r['lum']
        expo = X['mediana'] + X['pendiente'] * math.log2(lum_ref / max(lum, 0.01))
        expo = round(max(X['min'], min(X['max'], expo)) * 20) / 20
        ajustes['Exposure2012'] = float(expo)
        r['exposicion'] = expo
        ang = r['angulo'] if (r['conf_angulo'] >= R['enderezar_conf_min'] and
                              R['enderezar_min_grados'] <= abs(r['angulo']) <= R['enderezar_max_grados']) else 0.0
        obj = objetivo_personas(r['_caras'], W, H, R)
        rec = None
        if r['flip'] not in (0,):
            if ang or obj:
                r['motivos'].append('noj-revisar-recorte')
        else:
            area_obj = (obj[2] * obj[2] / (W / H)) / (W * H) if obj is not None else 1.0
            if obj is not None and not R.get('reencuadre_auto', False) and area_obj < R['sugerir_area_max']:
                r['motivos'].append('noj-sugerir-reencuadre')
            if obj is not None and R.get('reencuadre_auto', False) and area_obj < R['reencuadre_area_max']:
                wt = max(obj[2], math.sqrt(R['reencuadre_area_min'] * W * H * (W / H)))
                rec = calcular_recorte(W, H, ang, (obj[0], obj[1], wt))
                if rec['area'] < R['reencuadre_area_max']:
                    r['motivos'].append('noj-reencuadre')
                elif ang:
                    r['motivos'].append('noj-enderezada')
                else:
                    rec = None
            elif ang:
                rec = calcular_recorte(W, H, ang)
                r['motivos'].append('noj-enderezada')
        if rec:
            ajustes.update(dict(HasCrop=True, CropConstrainAspectRatio=True,
                                CropLeft=round(rec['CropLeft'], 6), CropTop=round(rec['CropTop'], 6),
                                CropRight=round(rec['CropRight'], 6), CropBottom=round(rec['CropBottom'], 6),
                                CropAngle=round(rec['CropAngle'], 2)))
        r['recorte'] = rec
        r['ajustes'] = ajustes

    # ---------- salidas
    base = P['base']
    with open(os.path.join(a.salida, 'Noj - %s.xmp' % P['nombre']), 'w', encoding='utf-8') as f:
        f.write(preset_lightroom(base, "Noj - " + P['nombre']))
    escritas = saltadas = 0
    for r in filas:
        x = xmp_foto(base, r['ajustes'], r['estrellas'], r['motivos'])
        destino = os.path.join(a.salida, 'xmp')
        os.makedirs(destino, exist_ok=True)
        with open(os.path.join(destino, r['archivo'].rsplit('.', 1)[0] + '.xmp'), 'w', encoding='utf-8') as f:
            f.write(x)
        if a.xmp:
            junto = os.path.join(a.carpeta, r['archivo'].rsplit('.', 1)[0] + '.xmp')
            if os.path.exists(junto):
                saltadas += 1
            else:
                with open(junto, 'w', encoding='utf-8') as f:
                    f.write(x)
                escritas += 1

    campos = ['archivo', 'fecha', 'rafaga', 'dif_hash', 'estrellas', 'motivos', 'caras', 'retratos', 'cara_ancho',
              'parpadeo', 'abajo', 'cerrados', 'nit_ojos', 'nit_ojos_max',
              'nit_general', 'lum', 'lum_caras', 'quemado', 'exposicion', 'angulo', 'conf_angulo', 'crop_area',
              'iso', 'vel', 'f', 'focal', 'flip']
    with open(os.path.join(a.salida, 'reporte.csv'), 'w', newline='', encoding='utf-8') as f:
        w = csv.writer(f)
        w.writerow(campos)
        for r in filas:
            r['crop_area'] = round(r['recorte']['area'], 3) if r['recorte'] else ''
            r.setdefault('dif_hash', '')
            w.writerow([('|'.join(r[c]) if c == 'motivos' else
                         (round(r[c], 4) if isinstance(r[c], float) else r[c])) for c in campos])
    reporte_html(a.salida, filas)
    n = {k: sum(1 for r in filas if r['estrellas'] == k) for k in (1, 2, 3)}
    print('\nListo: %d fotos, %d rafagas.  3 estrellas: %d  2: %d  1 (descartadas): %d'
          % (len(filas), len(set(r['rafaga'] for r in filas)), n[3], n[2], n[1]))
    print('Reencuadres: %d  Enderezadas: %d' % (sum('noj-reencuadre' in r['motivos'] for r in filas),
                                                sum('noj-enderezada' in r['motivos'] for r in filas)))
    if a.xmp:
        print('XMP junto a los RAW: %d escritos, %d ya existian (no se tocaron)' % (escritas, saltadas))
    print('Revision: %s' % os.path.join(a.salida, 'revision.html'))
    caras_det.fl.close()


def reporte_html(salida, filas):
    col = {3: '#2e7d32', 2: '#9e9e9e', 1: '#c62828'}
    out = ['<!doctype html><meta charset="utf-8"><title>Revision No\'j</title><style>'
           'body{font-family:system-ui;background:#111;color:#eee;margin:16px}'
           '.g{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 18px;padding:8px;border:1px solid #333}'
           '.c{width:260px;font-size:11px}.c div{position:relative}.c img{width:260px;display:block;border:4px solid}'
           'svg{position:absolute;left:4px;top:4px}</style><h2>Revision</h2>']
    for gid in sorted(set(r['rafaga'] for r in filas)):
        out.append('<div class="g">')
        for r in [x for x in filas if x['rafaga'] == gid]:
            nom = r['archivo'].rsplit('.', 1)[0]
            ov = ''
            if r['recorte']:
                s = 260 / r['W']
                pts = ' '.join('%.1f,%.1f' % (x * s, y * s) for x, y in r['recorte']['poly'])
                ov = '<svg width="260" height="%d"><polygon points="%s" fill="none" stroke="#ffd54f" stroke-width="1.5"/></svg>' % (int(r['H'] * s), pts)
            out.append('<div class="c"><div><img src="mini/%s.jpg" style="border-color:%s">%s</div>'
                       '<b>%s</b> %s<br>%s<br>exp %+.2f  ang %.1f</div>'
                       % (nom, col[r['estrellas']], ov, nom, '*' * r['estrellas'], ' '.join(r['motivos']),
                          r['exposicion'], r['recorte']['CropAngle'] if r['recorte'] else 0))
        out.append('</div>')
    open(os.path.join(salida, 'revision.html'), 'w', encoding='utf-8').write('\n'.join(out))


if __name__ == '__main__':
    main()
