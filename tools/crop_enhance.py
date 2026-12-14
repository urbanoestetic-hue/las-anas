"""Surgical cropping, artifact cleanup, progressive upscaling and studio enhancement
for LAS ANAS | Cestas e Tábuas de Frios | PIC NIC (@lasanascestas_etabuas).
"""
import os
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageOps

UP = "/home/antigravity/upload/4ec3af0e-c777-404f-ad29-9f83ff20b272"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "img")
SCRATCH = "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/d5e78b24-377e-478d-8c69-6af8416d5a89/scratch"
os.makedirs(OUT, exist_ok=True)
os.makedirs(SCRATCH, exist_ok=True)


def load_shot(num: str) -> Image.Image:
    return Image.open(os.path.join(UP, f"Captura_de_Tela_({num}).png")).convert("RGB")


def inpaint_top_right(tile: Image.Image, patch_w: int = 19, patch_h: int = 21, mirror_texture: bool = False) -> Image.Image:
    """Cleanly remove a small top-right Reels play icon.
    Uses horizontal mirror sampling for wavy/textured regions (e.g. ocean ripples)
    or smooth directional blending for matte surfaces (e.g. kraft box).
    """
    out = tile.copy()
    px = out.load()
    w, h = out.size
    x0 = max(12, w - patch_w)
    y1 = min(h - 4, patch_h)
    if mirror_texture:
        for y in range(0, y1):
            for x in range(x0, w):
                src_x = max(0, x0 - 1 - (x - x0))
                src = px[src_x, y]
                if x == x0 or y == y1 - 1:
                    orig = px[x, y]
                    px[x, y] = (
                        int(orig[0] * 0.35 + src[0] * 0.65),
                        int(orig[1] * 0.35 + src[1] * 0.65),
                        int(orig[2] * 0.35 + src[2] * 0.65),
                    )
                else:
                    px[x, y] = src
        return out

    for y in range(0, y1):
        left_s = [px[xx, y] for xx in range(max(0, x0 - 10), x0 - 2)]
        bot_s = px[min(w - 1, x0 + 6), min(h - 1, y1 + 3)]
        if not left_s:
            continue
        lr = sum(c[0] for c in left_s) / len(left_s)
        lg = sum(c[1] for c in left_s) / len(left_s)
        lb = sum(c[2] for c in left_s) / len(left_s)
        vy = (y / max(1, y1)) * 0.25
        r = int(round(lr * (1 - vy) + bot_s[0] * vy))
        g = int(round(lg * (1 - vy) + bot_s[1] * vy))
        b = int(round(lb * (1 - vy) + bot_s[2] * vy))
        for x in range(x0, w):
            edge = (x == x0) or (y == y1 - 1)
            if edge:
                orig = px[x, y]
                px[x, y] = (
                    int(orig[0] * 0.3 + r * 0.7),
                    int(orig[1] * 0.3 + g * 0.7),
                    int(orig[2] * 0.3 + b * 0.7),
                )
            else:
                px[x, y] = (r, g, b)
    return out


def progressive_upscale(im: Image.Image, target_factor: float = 3.6) -> Image.Image:
    """Two-stage Lanczos upscale (~1.9x -> gentle de-block blur -> ~1.9x) for crispness without ringing."""
    step = target_factor ** 0.5
    w1, h1 = max(1, round(im.width * step)), max(1, round(im.height * step))
    im = im.resize((w1, h1), Image.Resampling.LANCZOS)
    im = im.filter(ImageFilter.GaussianBlur(radius=0.30))
    w2, h2 = max(1, round(im.width * step)), max(1, round(im.height * step))
    im = im.resize((w2, h2), Image.Resampling.LANCZOS)
    return im


def enhance_photo(im: Image.Image, editorial_graphic: bool = False) -> Image.Image:
    """Warm editorial food-photography enhancement."""
    if not editorial_graphic:
        auto = ImageOps.autocontrast(im, cutoff=0.35)
        im = Image.blend(im, auto, 0.22)
        im = im.filter(ImageFilter.UnsharpMask(radius=1.35, percent=85, threshold=2))
        im = ImageEnhance.Color(im).enhance(1.09)
        im = ImageEnhance.Contrast(im).enhance(1.05)
        im = ImageEnhance.Brightness(im).enhance(1.02)
    else:
        im = im.filter(ImageFilter.UnsharpMask(radius=1.15, percent=70, threshold=2))
        im = ImageEnhance.Color(im).enhance(1.05)
        im = ImageEnhance.Contrast(im).enhance(1.04)
    return im


def extract_logos(shot60: Image.Image) -> list:
    """Extract square, circular, and transparent cream brand emblems from Shot 60 Row 2 Col 0."""
    px = shot60.load()
    lxs, lys = [], []
    for y in range(320, 520):
        for x in range(140, 310):
            r, g, b = px[x, y]
            if r > 180 and g > 130 and b > 90:
                lxs.append(x)
                lys.append(y)

    cx = (min(lxs) + max(lxs)) / 2.0
    cy = (min(lys) + max(lys)) / 2.0
    side = 176
    x0 = max(134, min(315 - side, round(cx - side / 2)))
    y0 = round(cy - side / 2)
    sq_crop = shot60.crop((x0, y0, x0 + side, y0 + side))
    print(f"Logo artwork box x={min(lxs)}..{max(lxs)} y={min(lys)}..{max(lys)} center=({cx:.1f},{cy:.1f}) crop=({x0},{y0},{x0+side},{y0+side})")

    # Pad with exact solid terracotta (149, 52, 23) so circular emblem has generous breathing room
    pad = 16
    padded = Image.new("RGB", (side + pad * 2, side + pad * 2), (149, 52, 23))
    padded.paste(sq_crop, (pad, pad))

    # 4x progressive upscale
    up = padded.resize((padded.width * 2, padded.height * 2), Image.Resampling.LANCZOS)
    up = up.filter(ImageFilter.GaussianBlur(radius=0.25))
    up = up.resize((up.width * 2, up.height * 2), Image.Resampling.LANCZOS)
    up = up.filter(ImageFilter.UnsharpMask(radius=1.2, percent=80, threshold=2))
    up = ImageEnhance.Contrast(up).enhance(1.04)

    outputs = []

    # 1. Square brand mark
    sq_path = os.path.join(OUT, "logo-las-anas-square.png")
    up.save(sq_path, optimize=True)
    outputs.append(("logo-las-anas-square.png", sq_path))

    # 2. Circular brand mark (supersampled 4x alpha mask)
    w, h = up.size
    mask_hi = Image.new("L", (w * 4, h * 4), 0)
    inset = 12
    ImageDraw.Draw(mask_hi).ellipse((inset, inset, w * 4 - inset, h * 4 - inset), fill=255)
    mask = mask_hi.resize((w, h), Image.Resampling.LANCZOS)
    circ = up.convert("RGBA")
    circ.putalpha(mask)
    circ_path = os.path.join(OUT, "logo-las-anas-circle.png")
    circ.save(circ_path, optimize=True)
    outputs.append(("logo-las-anas-circle.png", circ_path))

    # 3. Transparent cream (#EAD2AE) emblem extracted cleanly from terracotta (#953417)
    up_px = up.load()
    trans = Image.new("RGBA", (w, h), (234, 210, 174, 0))
    t_px = trans.load()
    bg_r, bg_g, bg_b = 149, 52, 23
    fg_r, fg_g, fg_b = 234, 210, 174
    max_dist = ((fg_r - bg_r) ** 2 + (fg_g - bg_g) ** 2 + (fg_b - bg_b) ** 2) ** 0.5
    for y in range(h):
        for x in range(w):
            r, g, b = up_px[x, y]
            d = ((r - bg_r) ** 2 + (g - bg_g) ** 2 + (b - bg_b) ** 2) ** 0.5
            norm = (d - 16.0) / (max_dist * 0.85 - 16.0)
            norm = max(0.0, min(1.0, norm))
            alpha = int(round((norm * norm * (3 - 2 * norm)) * 255))
            if alpha > 0:
                t_px[x, y] = (fg_r, fg_g, fg_b, alpha)
    # Trim excess transparent margin on transparent logo (keep clean 32px padding)
    bbox = trans.getbbox()
    if bbox:
        lx0, ly0, lx1, ly1 = bbox
        trans_crop = trans.crop((max(0, lx0 - 24), max(0, ly0 - 24), min(w, lx1 + 24), min(h, ly1 + 24)))
    else:
        trans_crop = trans
    trans_path = os.path.join(OUT, "logo-las-anas-transparent.png")
    trans_crop.save(trans_path, optimize=True)
    outputs.append(("logo-las-anas-transparent.png", trans_path))

    return outputs


# Crop specs: (shot_num, filename, (x0, y0, x1, y1), inpaint_top_right_flag, editorial_graphic_flag)
CROPS = [
    ("56", "picnic-pedido-praia.jpg", (134, 71, 315, 309), True, False),
    ("56", "picnic-beira-mar.jpg", (508, 86, 689, 309), False, False),
    ("56", "picnic-jardim.jpg", (134, 331, 315, 535), False, False),
    ("60", "focaccia-tabua-parma.jpg", (321, 324, 502, 535), False, False),
    ("60", "focaccia-tabua-brie.jpg", (508, 324, 689, 535), False, False),
    ("57", "focaccia-preparo-chef.jpg", (695, 71, 877, 296), False, False),
    ("57", "fermentacao-massas.jpg", (508, 71, 689, 165), False, False),
    ("53", "box-laco-oliva.jpg", (134, 333, 315, 535), True, False),
    ("53", "cesta-natal-madeira.jpg", (134, 102, 315, 329), False, False),
    ("53", "bolo-artesanal-flores.jpg", (321, 102, 502, 329), False, False),
    ("56", "cesta-laco-vermelho.jpg", (695, 86, 877, 264), False, False),
    ("56", "cafe-familia-bandeja.jpg", (508, 313, 689, 535), False, False),
    ("56", "cesta-baguete-uvas.jpg", (695, 332, 877, 477), False, False),
    ("58", "mesa-cafe-manha.jpg", (508, 344, 689, 535), False, False),
    ("58", "cafe-cremoso-xicara.jpg", (695, 344, 877, 477), False, False),
    ("59", "box-rosa-croissant.jpg", (167, 355, 281, 520), False, False),
    ("59", "bolo-flor-caixa.jpg", (321, 338, 502, 535), False, False),
    ("59", "caixa-com-amor.jpg", (508, 338, 689, 535), False, False),
    ("60", "mini-bolo-morango.jpg", (695, 324, 877, 477), False, False),
    ("54", "mesa-evento-salgados.jpg", (508, 283, 689, 495), False, False),
    ("60", "editorial-jornal-maes.jpg", (134, 71, 315, 301), False, True),
    ("60", "editorial-jantar-especial.jpg", (319, 71, 502, 301), False, True),
    ("60", "editorial-colecione-momentos.jpg", (695, 71, 877, 301), False, True),
    ("58", "card-cafe-perfeito.jpg", (321, 325, 502, 535), False, True),
]


def build_contact_sheet(items: list) -> str:
    cols = 4
    cell_w, cell_h = 340, 320
    pad = 16
    rows = (len(items) + cols - 1) // cols
    sheet = Image.new(
        "RGB",
        (cols * cell_w + (cols + 1) * pad, rows * cell_h + (rows + 1) * pad),
        (36, 21, 15),
    )
    draw = ImageDraw.Draw(sheet)

    for idx, (label, path) in enumerate(items):
        r, c = divmod(idx, cols)
        x = pad + c * (cell_w + pad)
        y = pad + r * (cell_h + pad)
        # Checkerboard-like neutral backdrop behind transparent PNGs
        draw.rectangle((x, y, x + cell_w, y + cell_h - 32), fill=(72, 46, 35))
        im = Image.open(path)
        thumb = ImageOps.contain(im.convert("RGBA"), (cell_w - 8, cell_h - 42), Image.Resampling.LANCZOS)
        tx = x + (cell_w - thumb.width) // 2
        ty = y + (cell_h - 32 - thumb.height) // 2
        sheet.paste(thumb, (tx, ty), thumb if thumb.mode == "RGBA" else None)
        draw.text((x + 6, y + cell_h - 24), f"{label} ({im.width}x{im.height})", fill=(234, 210, 174))

    out_path = os.path.join(SCRATCH, "crop_review.jpg")
    sheet.save(out_path, quality=90)
    print(f"Saved contact sheet: {out_path}")
    return out_path


def main():
    shots = {num: load_shot(num) for num in ["53", "54", "56", "57", "58", "59", "60"]}
    produced = extract_logos(shots["60"])

    for shot_num, fname, box, do_inpaint, is_graphic in CROPS:
        tile = shots[shot_num].crop(box)
        if do_inpaint:
            tile = inpaint_top_right(
                tile,
                patch_w=19,
                patch_h=22,
                mirror_texture=(fname == "picnic-pedido-praia.jpg"),
            )
        up = progressive_upscale(tile, target_factor=3.6)
        out = enhance_photo(up, editorial_graphic=is_graphic)
        dest = os.path.join(OUT, fname)
        out.save(dest, quality=92, optimize=True, progressive=True)
        print(f"Saved {fname}: raw={tile.size} -> final={out.size}")
        produced.append((fname, dest))

    build_contact_sheet(produced)


if __name__ == "__main__":
    main()
