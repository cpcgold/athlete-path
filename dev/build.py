import base64, io, pathlib, random
from PIL import Image
R = pathlib.Path(__file__).resolve().parent
(R / 'dist').mkdir(exist_ok=True)
src = R / 'src'
def b64(p): return base64.b64encode(pathlib.Path(p).read_bytes()).decode()
def png(im):
    b = io.BytesIO(); im.save(b, 'PNG', optimize=True); return base64.b64encode(b.getvalue()).decode()
def hx(h): h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

# ---- original 16x16 block textures, drawn by code (seeded so builds are identical) ----
def noise(seed, base, a, b, c):
    random.seed(seed); im = Image.new('RGB', (16, 16), hx(base)); px = im.load()
    for y in range(16):
        for x in range(16):
            r = random.random()
            px[x, y] = hx(a) if r < .22 else hx(b) if r < .42 else hx(c) if r < .5 else hx(base)
    return im
def t_grass(): return noise(11, '#5aa83a', '#4f9a33', '#66b743', '#458a2c')
def t_dirt(): return noise(12, '#8a5a34', '#7c4f2c', '#96633b', '#6b4426')
def t_stone(): return noise(13, '#8b8b8f', '#7d7d82', '#98989c', '#6f6f74')
def t_sand(): return noise(14, '#e2cf8f', '#d8c382', '#ebd99c', '#cdb777')
def t_dark(): return noise(15, '#2a2140', '#35295a', '#1f1830', '#44336e')
def t_water():
    im = noise(16, '#3f88e0', '#3a7fd6', '#4a93ea', '#3778cc'); px = im.load(); random.seed(160)
    for _ in range(7):
        x = random.randrange(13); y = random.randrange(16)
        for k in range(3): px[x + k, y] = hx('#8cc1ff')
    return im
def t_plank():
    im = noise(17, '#b8894f', '#ad7f47', '#c29358', '#a37640'); px = im.load()
    for y in (3, 7, 11, 15):
        for x in range(16): px[x, y] = hx('#7a5529')
    for (x, y0) in ((5, 0), (12, 4), (3, 8), (10, 12)):
        for y in range(y0, y0 + 3): px[x, y] = hx('#7a5529')
    return im
def t_gold():
    im = noise(18, '#f5c938', '#fde27a', '#e9b624', '#fff1a8'); px = im.load()
    for i in range(16):
        px[i, 0] = hx('#fff3b0'); px[0, i] = hx('#fff3b0'); px[i, 15] = hx('#b3830f'); px[15, i] = hx('#b3830f')
    return im
def t_side():
    d = t_dirt(); g = t_grass(); px = d.load(); gp = g.load(); random.seed(19)
    for x in range(16):
        h = 4 + (1 if random.random() < .45 else 0) + (1 if random.random() < .2 else 0)
        for y in range(h): px[x, y] = gp[x, y]
    return d
TEX = {'grass': t_grass(), 'dirt': t_dirt(), 'stone': t_stone(), 'sand': t_sand(), 'dark': t_dark(), 'water': t_water(), 'plank': t_plank(), 'gold': t_gold(), 'side': t_side()}
texcss = ':root{' + ''.join('--tx-%s:url(data:image/png;base64,%s);' % (k, png(v)) for k, v in TEX.items()) + '}\n'

# ---- home-screen icons ----
def icon_nolan():   # a grass block under a blue sky, with a baseball
    icon = Image.new('RGB', (180, 180), hx('#8fd3ff'))
    blk = TEX['side'].resize((128, 128), Image.NEAREST)
    edge = Image.new('RGB', (140, 140), hx('#111116')); edge.paste(blk, (6, 6))
    icon.paste(edge, (20, 24))
    ball = Image.new('RGB', (9, 9), hx('#ffffff')); bp = ball.load()
    for (x, y) in ((0, 0), (8, 0), (0, 8), (8, 8)): bp[x, y] = hx('#111116')
    for (x, y) in ((2, 1), (2, 3), (2, 5), (2, 7), (6, 1), (6, 3), (6, 5), (6, 7)): bp[x, y] = hx('#d83a3a')
    ball = ball.resize((63, 63), Image.NEAREST); icon.paste(ball, (59, 74))
    return icon
def icon_legend():  # a gold block under a purple sky, with a star
    icon = Image.new('RGB', (180, 180), hx('#6f4bd8'))
    px = icon.load()
    for y in range(180):
        for x in range(180):
            if y > 120: px[x, y] = hx('#5a39c0')
    blk = TEX['gold'].resize((128, 128), Image.NEAREST)
    edge = Image.new('RGB', (140, 140), hx('#111116')); edge.paste(blk, (6, 6))
    icon.paste(edge, (20, 24))
    rows = ['....X....', '....X....', '...XXX...', 'XXXXXXXXX', '.XXXXXXX.', '..XXXXX..', '..XXXXX..', '.XXX.XXX.', '.X.....X.']
    for (col, dx, dy) in (('#7a5200', 4, 4), ('#ffffff', 0, 0)):
        st = Image.new('RGBA', (9, 9), (0, 0, 0, 0)); sp = st.load()
        for y, r in enumerate(rows):
            for x, ch in enumerate(r):
                if ch == 'X': sp[x, y] = hx(col) + (255,)
        st = st.resize((81, 81), Image.NEAREST); icon.paste(st, (50 + dx, 52 + dy), st)
    return icon
SVG = "data:image/svg+xml,%%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%%3E%%3Crect width='64' height='64' rx='14' fill='%s'/%%3E%%3Crect x='17' y='17' width='30' height='30' rx='5' fill='%s' transform='rotate(45 32 32)'/%%3E%%3C/svg%%3E"
GAMES = {
    'nolan': dict(out='', title='Athlete Path', desc='Athlete Path: train like the pros. Rookie to legend.', theme='#0e2a1b', favicon=SVG % ('%231f7a3f', '%23fbf6e9'), icon=icon_nolan),
    'legend': dict(out='legend', title='Legend Mode', desc='Legend Mode: play like the legends.', theme='#1b1035', favicon=SVG % ('%236f4bd8', '%23ffd43b'), icon=icon_legend),
}

fonts = (
 "@font-face{font-family:'Pixelify Sans';font-weight:400 700;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}\n"
 "@font-face{font-family:'Fredoka';font-weight:300 700;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}\n"
) % (b64(R / 'fonts/woff2/pixelify-sans.woff2'), b64(R / 'fonts/woff2/fredoka.woff2'))
css = (src / 'style.css').read_text(encoding='utf-8').replace('/*FONTS*/', fonts + texcss)
SHARED = ['core.js', 'engine.js', 'ui_play.js', 'cards.js', 'ui_main.js']
OWN = ['config.js', 'content1.js', 'content2.js', 'content3.js']
for name, g in GAMES.items():
    gdir = R / 'games' / name
    if not (gdir / 'content3.js').exists(): continue
    js = '\n'.join([(gdir / f).read_text(encoding='utf-8') for f in OWN] + [(src / f).read_text(encoding='utf-8') for f in SHARED])
    assert '</script' not in js.lower()
    html = (src / 'template.html').read_text(encoding='utf-8').replace('/*CSS*/', css).replace('/*JS*/', js)
    for k in ('title', 'desc', 'theme', 'favicon'): html = html.replace('%%' + k.upper() + '%%', g[k])
    assert '%%' not in html.split('<style>')[0]
    out = R / 'dist' / g['out']; out.mkdir(parents=True, exist_ok=True)
    (out / 'index.html').write_text(html, encoding='utf-8')
    g['icon']().save(out / 'icon.png', 'PNG', optimize=True)
    print('built', name, len(html.encode('utf-8')), 'bytes ->', (out / 'index.html').relative_to(R))
