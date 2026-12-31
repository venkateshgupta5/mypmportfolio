#!/usr/bin/env python3
"""
Generate the homepage Open Graph card -> assets/og/home.png (1200x630).

Regenerate whenever the hero copy / positioning changes:
    python3 assets/og/_home-generator.py

Edit NAME / EYEBROW / TAG_* / COMPANIES / URL below to change the card.
Requires: pip install pillow numpy. Fonts use macOS San Francisco (SFNS),
falling back to Helvetica Neue. The tagline auto-shrinks to fit the card width.
"""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

# ---- content ----
EYEBROW   = "PRODUCT MANAGER   ·   8 YEARS   ·   EX-FOUNDER"
NAME      = "Venkatesh Gupta"
TAG_PRE   = "I’ve built products across "   # text before the highlight
TAG_HL    = "B2B and B2C"                   # highlighted (yellow pill)
TAG_REST1 = ": marketplaces, ed-tech,"      # rest of line 1
TAG_LINE2 = "fintech, HR-tech and enterprise platforms."
COMPANIES = ["ServiceNow", "Razorpay", "Internshala", "Frontbench"]
URL       = "venkateshgupta.in"

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "home.png")

W, H = 1200, 630
SF = "/System/Library/Fonts/SFNS.ttf"
HN = "/System/Library/Fonts/HelveticaNeue.ttc"


def font(size, weight=400):
    try:
        f = ImageFont.truetype(SF, size)
        try:
            f.set_variation_by_axes([weight])
        except Exception:
            pass
        return f
    except Exception:
        return ImageFont.truetype(HN, size)


# ---- diagonal gradient background (top-left blue -> bottom-right warm grey) ----
c1 = np.array([215, 230, 247], float)   # #d7e6f7
cm = np.array([238, 242, 246], float)   # #eef2f6
c2 = np.array([244, 244, 243], float)   # #f4f4f3
yy, xx = np.mgrid[0:H, 0:W]
t = np.clip((xx * 0.55 + yy * 1.0) / (W * 0.55 + H), 0, 1)
a = np.clip(t / 0.42, 0, 1)[..., None]
b = np.clip((t - 0.42) / 0.58, 0, 1)[..., None]
grad = (c1 * (1 - a) + cm * a) * (1 - b) + c2 * b
img = Image.fromarray(grad.astype('uint8')).convert('RGBA')

# ---- soft shadow + white card ----
pad = 40
card = (pad, pad, W - pad, H - pad)
radius = 26
shadow = Image.new('RGBA', (W, H), (0, 0, 0, 0))
ImageDraw.Draw(shadow).rounded_rectangle(
    (card[0], card[1] + 16, card[2], card[3] + 20), radius=radius, fill=(30, 45, 70, 60))
img = Image.alpha_composite(img, shadow.filter(ImageFilter.GaussianBlur(22)))

d = ImageDraw.Draw(img)
d.rounded_rectangle(card, radius=radius, fill=(255, 255, 255, 255))

INK, MUT, MUT2, TAG = (26, 29, 33), (138, 143, 152), (160, 164, 171), (74, 79, 87)
cx = card[0] + 64  # content left


def tracked(x, y, text, fnt, fill, track):
    for ch in text:
        d.text((x, y), ch, font=fnt, fill=fill)
        x += d.textlength(ch, font=fnt) + track
    return x


# eyebrow
tracked(cx, card[1] + 56, EYEBROW, font(21, 600), MUT, 2.6)

# name
name_y = card[1] + 56 + 46
d.text((cx, name_y), NAME, font=font(92, 800), fill=INK)

# tagline (two lines) with highlight pill behind TAG_HL; auto-size to fit width
usable = (W - pad - 64) - cx
tsize = 42
while tsize > 26:
    tf, tb = font(tsize, 500), font(tsize, 600)
    w1 = d.textlength(TAG_PRE, font=tf) + d.textlength(TAG_HL, font=tb) + d.textlength(TAG_REST1, font=tf) + 18
    w2 = d.textlength(TAG_LINE2, font=tf)
    if max(w1, w2) <= usable:
        break
    tsize -= 1
tag_f, tag_bold = font(tsize, 500), font(tsize, 600)
line_h = int(tsize * 1.32)
tag_y = name_y + 120

x = cx
d.text((x, tag_y), TAG_PRE, font=tag_f, fill=TAG)
x += d.textlength(TAG_PRE, font=tag_f)
hl_w = d.textlength(TAG_HL, font=tag_bold)
padx, pady = 9, 5
d.rounded_rectangle((x - padx, tag_y - pady + 2, x + hl_w + padx, tag_y + tsize + pady - 4), radius=7, fill=(253, 243, 199))
d.text((x, tag_y), TAG_HL, font=tag_bold, fill=INK)
x += hl_w
d.text((x, tag_y), TAG_REST1, font=tag_f, fill=TAG)
d.text((cx, tag_y + line_h), TAG_LINE2, font=tag_f, fill=TAG)

# ---- bottom block: worked with / companies / url ----
url_y = card[3] - 56
cos_y = url_y - 48
wl_y = cos_y - 30
tracked(cx, wl_y, "WORKED WITH", font(16, 600), MUT2, 2.2)

x = cx
cos_f, dot_f = font(30, 700), font(30, 400)
for i, p in enumerate(COMPANIES):
    d.text((x, cos_y), p, font=cos_f, fill=INK)
    x += d.textlength(p, font=cos_f)
    if i < len(COMPANIES) - 1:
        x += 14
        d.text((x, cos_y), "·", font=dot_f, fill=(199, 204, 210))
        x += d.textlength("·", font=dot_f) + 14

d.text((cx, url_y), URL, font=font(20, 500), fill=MUT)

img.convert('RGB').save(OUT, quality=95)
print("saved", OUT, img.size)
