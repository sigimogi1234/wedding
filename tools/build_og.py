"""카톡·문자·SNS 공유 미리보기 이미지(docs/img/og.png, 1200x630)를 만든다.
왼쪽은 표지 사진, 오른쪽은 아이보리 종이 카드.  python3 tools/build_og.py"""
import os, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONTS = os.path.expanduser('~/Library/Fonts')
W, H = 1200, 630
PAPER, INK, SOFT, LINE, ACCENT = (249, 245, 236), (51, 44, 39), (118, 107, 96), (221, 211, 191), (45, 66, 99)
S = 2  # 2배로 그린 뒤 줄여서 글자 가장자리를 매끈하게

def font(name, size, index=0):
    return ImageFont.truetype(os.path.join(FONTS, name) if '/' not in name else name, size * S, index=index)

img = Image.new('RGB', (W * S, H * S), PAPER)

# 종이 질감
random.seed(7)
noise = Image.effect_noise((W * S, H * S), 18).convert('L').filter(ImageFilter.GaussianBlur(0.6))
grain = Image.merge('RGB', [noise.point(lambda v, k=k: 255 - int((255 - v) * k)) for k in (0.10, 0.12, 0.16)])
img = ImageChops.multiply(img, ImageChops.add(grain, Image.new('RGB', grain.size, (40, 40, 40))))

# 사진: 표지에서 두 사람이 있는 부분만
PW = 500
photo = Image.open(os.path.join(ROOT, 'docs', 'photos', 'cover.jpg')).convert('RGB')
crop_h = round(photo.width * 0.80 * H / PW)
x0, y0 = round(photo.width * 0.12), 610
photo = photo.crop((x0, y0, x0 + round(photo.width * 0.80), min(photo.height, y0 + crop_h)))
photo = photo.resize((PW * S, H * S), Image.LANCZOS)
# 살짝 따뜻한 필름 톤 + 비네팅
warm = Image.new('RGB', photo.size, (255, 244, 228))
photo = ImageChops.multiply(photo, warm)
vig = Image.new('L', photo.size, 0)
ImageDraw.Draw(vig).ellipse((-PW * S * .35, -H * S * .25, PW * S * 1.35, H * S * 1.25), fill=255)
vig = vig.filter(ImageFilter.GaussianBlur(90 * S))
photo = Image.composite(photo, ImageChops.multiply(photo, Image.new('RGB', photo.size, (205, 185, 160))), vig)
img.paste(photo, (0, 0))
d = ImageDraw.Draw(img)
d.line((PW * S, 0, PW * S, H * S), fill=LINE, width=S)

# 오른쪽 카드
cx = (PW + (W - PW) / 2) * S

def text(y, s, f, fill, spacing=0):
    if spacing:
        widths = [d.textlength(c, font=f) for c in s]
        total = sum(widths) + spacing * S * (len(s) - 1)
        x = cx - total / 2
        for c, w in zip(s, widths):
            d.text((x, y * S), c, font=f, fill=fill, anchor='ls')
            x += w + spacing * S
    else:
        d.text((cx, y * S), s, font=f, fill=fill, anchor='ms')

serif = '/System/Library/Fonts/Supplemental/Baskerville.ttc'
text(178, 'WEDDING INVITATION', font(serif, 19), ACCENT, spacing=7)

name_f = font('GowunBatang-Bold.ttf', 60)
left, right = '이준하', '김진아'
gap = 92 * S
lw, rw = d.textlength(left, font=name_f), d.textlength(right, font=name_f)
total = lw + gap + rw
x = cx - total / 2
d.text((x, 300 * S), left, font=name_f, fill=INK, anchor='ls')
d.text((x + lw + gap, 300 * S), right, font=name_f, fill=INK, anchor='ls')
# 하트 (페이지의 하트와 같은 모양)
hx, hy, hs = x + lw + gap / 2, 280 * S, 0.85 * S
pts = []
import math
for i in range(200):
    t = math.pi * 2 * i / 200
    px = 16 * math.sin(t) ** 3
    py = -(13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t))
    pts.append((hx + px * hs, hy + py * hs))
d.polygon(pts, fill=ACCENT)

d.line((cx - 28 * S, 358 * S, cx + 28 * S, 358 * S), fill=(195, 182, 157), width=S)

text(420, '2027년 3월 20일 토요일 오후 3시 30분', font('Pretendard-Regular.otf', 27), SOFT)
text(468, '명동 라루체 5층 그레이스홀', font('Pretendard-Regular.otf', 27), SOFT)

img = img.resize((W, H), Image.LANCZOS)
out = os.path.join(ROOT, 'docs', 'img', 'og.png')
img.save(out, optimize=True)
print(out, os.path.getsize(out) // 1024, 'KB')
