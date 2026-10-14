"""예시 이미지 생성기 — public/images 아래에 'SAMPLE' 표시가 있는 임시 이미지를 만든다.
실제 이미지가 정해지면 같은 파일명으로 덮어쓰면 된다. (이미 있는 파일은 건드리지 않음)
사용: python3 scripts/sample-images.py
"""
import math, os, random
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), "..", "public", "images")
NAVY = np.array([15, 29, 48]); NAVY2 = np.array([30, 48, 74]); IVORY = np.array([246, 241, 231]); GOLD = (184, 157, 110)

# (파일, 너비, 높이, 톤) — 톤: dark | light
SAMPLES = [
    # 메인
    ("main/01_hero.jpg", 1920, 1080, "dark"),
    ("main/03_brand-band.jpg", 1920, 1080, "light"),
    *[(f"main/04_member-{i}.jpg", 840, 840, "dark" if i % 2 else "light") for i in range(1, 9)],  # 기업회원 캐러셀
    ("main/05_benefit-corporate.jpg", 1200, 900, "dark"),
    ("main/05_benefit-club.jpg", 1200, 900, "light"),
    # 서브페이지 상단 비주얼 (메뉴 그룹별)
    *[(f"visuals/{k}.jpg", 1920, 720, "dark") for k in
      ["about-intro", "certification-overview", "partners-premium-institute", "benefit-corporate", "members-intro", "members-news", "apply"]],
    # 서브 배너 (하위 메뉴별)
    *[(f"banners/{k}.jpg", 1920, 300, "light") for k in
      ["about-intro", "certification-overview", "certification-organization", "partners-premium-institute", "partners-topbrand"]],
    # 팔라티노 소개
    ("about/02_origin.jpg", 1200, 900, "light"),
    *[(f"about/cycle-{i}.jpg", 1200, 900, "light" if i % 2 else "dark") for i in range(1, 4)],
    # 인증안내
    *[(f"certification/overview/02_criteria-{i}.jpg", 1200, 900, "light" if i % 2 else "dark") for i in range(1, 5)],
    ("certification/overview/03_process-bg.jpg", 1920, 1080, "dark"),
    *[(f"certification/overview/03_process-{i}.jpg", 900, 900, "light") for i in range(1, 6)],
    *[(f"certification/organization/principle-{i}.jpg", 1200, 900, "light" if i % 2 else "dark") for i in range(1, 5)],
    # 주최·주관
    *[(f"partners/{org}/{name}.jpg", 1200, 900, tone) for org in ["premium-institute", "topbrand"]
      for name, tone in [("02_about", "dark"), ("03_feature-1", "light"), ("03_feature-2", "dark"), ("03_feature-3", "light"),
                         ("04_activity-1", "dark"), ("04_activity-2", "light"), ("04_activity-3", "dark")]],
    # 멤버스 혜택
    *[(f"benefit/corporate/{i:02d}.jpg", 1200, 900, "light" if i % 2 else "dark") for i in range(1, 6)],
    *[(f"benefit/club/{i:02d}.jpg", 1200, 900, "dark" if i % 2 else "light") for i in range(1, 4)],
]

def font(size):
    for f in ["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", "C:/Windows/Fonts/arial.ttf"]:
        if os.path.exists(f):
            return ImageFont.truetype(f, size)
    return ImageFont.load_default()

def make(path, w, h, tone, seed):
    rnd = random.Random(seed)
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    # 부드러운 빛 두 개
    cx1, cy1 = rnd.uniform(.55, .85) * w, rnd.uniform(.1, .4) * h
    cx2, cy2 = rnd.uniform(.05, .35) * w, rnd.uniform(.6, 1.0) * h
    d1 = np.exp(-(((x - cx1) / (w * .45)) ** 2 + ((y - cy1) / (h * .7)) ** 2))
    d2 = np.exp(-(((x - cx2) / (w * .5)) ** 2 + ((y - cy2) / (h * .8)) ** 2))
    if tone == "dark":
        base = NAVY[None, None, :] * (1 - .55 * d1[..., None]) + NAVY2[None, None, :] * (.55 * d1[..., None])
        base += np.array([60, 48, 30])[None, None, :] * .35 * d2[..., None]
    else:
        base = IVORY[None, None, :] * (.86 + .14 * d1[..., None]) + np.array([-28, -30, -34])[None, None, :] * d2[..., None]
    base += np.random.default_rng(seed).normal(0, 3.2, (h, w, 1))  # 필름 그레인
    img = Image.fromarray(np.clip(base, 0, 255).astype("uint8"))

    # 금색 가는 선으로 만든 아치·기둥 (건축적 모티프)
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0)); dr = ImageDraw.Draw(layer)
    alpha = 90 if tone == "dark" else 120
    n = rnd.choice([3, 5, 7]); span = w * rnd.uniform(.5, .8); x0 = (w - span) / 2 + rnd.uniform(-.1, .1) * w
    colw = span / n; top = h * rnd.uniform(.18, .32)
    for i in range(n):
        lx = x0 + i * colw + colw * .12; rx = lx + colw * .76
        dr.arc([lx, top, rx, top + (rx - lx)], 180, 360, fill=GOLD + (alpha,), width=max(1, w // 960))
        for xx in (lx, rx):
            dr.line([xx, top + (rx - lx) / 2, xx, h * 1.02], fill=GOLD + (alpha // 2,), width=max(1, w // 1920))
    layer = layer.filter(ImageFilter.GaussianBlur(.4))
    img = Image.alpha_composite(img.convert("RGBA"), layer)

    # SAMPLE 표시
    dr = ImageDraw.Draw(img); rel = os.path.relpath(path, ROOT).replace(os.sep, "/")
    txt = f"SAMPLE  ·  public/images/{rel}  ·  {w}x{h}"
    fs = max(12, w // 110); f = font(fs)
    tw = dr.textlength(txt, font=f)
    col = (246, 241, 231, 150) if tone == "dark" else (15, 29, 48, 140)
    dr.text((w - tw - fs * 2, h - fs * 2.6), txt, font=f, fill=col)
    img.convert("RGB").save(path, quality=84, optimize=True, progressive=True)

if __name__ == "__main__":
    for i, (rel, w, h, tone) in enumerate(SAMPLES):
        path = os.path.join(ROOT, rel)
        if os.path.exists(path):
            print("skip (이미 있음):", rel); continue
        os.makedirs(os.path.dirname(path), exist_ok=True)
        make(path, w, h, tone, seed=i * 7 + 3)
        print("made:", rel)
