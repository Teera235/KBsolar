"""Draws the hand-drawn "How it works" figure of the README, with real photos and pages in it.

Run from anywhere:  python3 docs/readme/draw_flow.py
Writes .github/readme/flow{,-phone}-{light,dark}.webp
"""
from io import BytesIO
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.font_manager as fm
import matplotlib.pyplot as plt
from matplotlib.patches import FancyArrowPatch, FancyBboxPatch
from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / ".github" / "readme"
WORK = ROOT / "public" / "media" / "work" / "sm"

fm.fontManager.addfont(str(HERE / "fonts" / "Humor-Sans.ttf"))
plt.xkcd(scale=1, length=100, randomness=2)
plt.rcParams.update({"font.family": "Humor Sans", "path.effects": []})

JOBS = [Image.open(WORK / f"{n}.webp").convert("RGB") for n in ("19-12-2026-2-2", "14-12-2026-2-2", "16-12-2026-2-2")]
HOME = Image.open(OUT / "home.webp").convert("RGB")
PHONES = Image.open(OUT / "phones.webp").convert("RGB")  # four screens, 420px wide, 460px apart
PHONE_HOME = PHONES.crop((8, 8, 412, 900))
PHONE_JOB = PHONES.crop((468, 8, 872, 660))


class Sketch:
    def __init__(self, w, h, dark):
        self.ink, self.red, self.paper = ("#f0f6fc", "#ff7b61", "#0d1117") if dark else ("#222222", "#d9381e", "#ffffff")
        self.fig = plt.figure(figsize=(w, h))
        self.ax = self.fig.add_axes((0, 0, 1, 1))
        self.ax.set(xlim=(0, w), ylim=(0, h))
        self.ax.axis("off")
        self.z = 2

    def box(self, x, y, w, h, lw=2.2, fill=True, ls="-", r=0.14):
        self.z += 1
        p = FancyBboxPatch((x, y), w, h, boxstyle=f"round,pad=0,rounding_size={r}", lw=lw, ls=ls, ec=self.ink,
                           fc=self.paper if fill else "none", zorder=self.z)
        self.ax.add_patch(p)

    def photo(self, img, x, y, w, h, lw=2.4, r=0.12):
        """A picture cropped from the top to fit, inside a hand-drawn frame."""
        ratio, (iw, ih) = w / h, img.size
        cw, ch = (iw, int(iw / ratio)) if iw / ih < ratio else (int(ih * ratio), ih)
        left = (iw - cw) // 2
        self.box(x, y, w, h, lw=lw + 5, r=r)
        self.ax.patches[-1].set_edgecolor(self.paper)  # a gap between overlapping pictures
        self.z += 1
        shown = self.ax.imshow(img.crop((left, 0, left + cw, ch)), extent=(x, x + w, y, y + h), zorder=self.z,
                               aspect="auto", interpolation="lanczos")
        clip = FancyBboxPatch((x, y), w, h, boxstyle=f"round,pad=0,rounding_size={r}", transform=self.ax.transData)
        clip.set_sketch_params(None)
        shown.set_clip_path(clip)
        self.box(x, y, w, h, lw=lw, fill=False, r=r)

    def text(self, x, y, s, size=15, color=None, ha="center"):
        self.ax.text(x, y, s, fontsize=size, color=color or self.ink, ha=ha, va="center", zorder=99, linespacing=1.25)

    def arrow(self, points, color=None):
        color = color or self.ink
        for a, b in zip(points[:-2], points[1:-1]):
            self.ax.plot(*zip(a, b), color=color, lw=2.2, zorder=1, solid_capstyle="round")
        self.ax.add_patch(FancyArrowPatch(points[-2], points[-1], arrowstyle="-|>", mutation_scale=20, lw=2.2,
                                          color=color, shrinkA=0, shrinkB=0, zorder=1))

    def jobs(self, x, y):
        for i, img in enumerate(JOBS):
            self.photo(img, x + 0.62 - 0.31 * i, y + 0.8 - 0.4 * i, 1.75, 1.22)

    def pages(self, x, y):
        self.box(x + 0.44, y + 0.26, 1.3, 2.08)
        self.box(x + 0.22, y + 0.13, 1.3, 2.08)
        self.photo(PHONE_JOB, x, y, 1.3, 2.08)

    def screens(self, x, y):
        self.photo(HOME, x, y + 0.2, 2.95, 1.84)
        self.photo(PHONE_HOME, x + 2.5, y - 0.02, 0.88, 1.88)

    def save(self, name):
        buf = BytesIO()
        self.fig.savefig(buf, dpi=150, transparent=True)
        plt.close(self.fig)
        img = Image.open(buf)
        img.save(OUT / f"{name}.webp", quality=86, method=6)
        print(name, img.size, (OUT / f"{name}.webp").stat().st_size // 1024, "KB")


def wide(dark):
    s = Sketch(13.2, 5.5, dark)
    s.text(6.6, 5.15, "every quote request is saved twice, so one failure does not lose a customer", 18)
    s.jobs(0.15, 2.15)
    s.text(1.33, 1.62, "88 jobs, guides, prices\nin src/data", 14)
    s.arrow([(2.68, 3.2), (3.5, 3.2)])
    s.text(3.08, 3.45, "build", 13)
    s.pages(3.68, 2.08)
    s.text(4.5, 1.62, "116 finished pages\nreact + prerender", 14)
    s.arrow([(5.58, 3.2), (6.42, 3.2)])
    s.text(5.98, 3.45, "vercel", 13)
    s.screens(6.55, 2.18)
    s.text(8.2, 1.62, "visitor\nphone or computer", 14)
    s.box(10.78, 1.95, 2.28, 2.62, lw=1.6, fill=False, ls="--")
    s.text(11.92, 4.3, "saved twice", 13)
    s.box(11.0, 3.2, 1.84, 0.8); s.text(11.92, 3.6, "email", 15)
    s.box(11.0, 2.17, 1.84, 0.8); s.text(11.92, 2.57, "google sheet", 15)
    s.arrow([(10.02, 3.2), (10.4, 3.2), (10.4, 3.6), (10.9, 3.6)])
    s.arrow([(10.4, 3.2), (10.4, 2.57), (10.9, 2.57)])
    s.arrow([(11.92, 1.9), (11.92, 0.62), (8.2, 0.62), (8.2, 1.25)], s.red)
    s.text(10.06, 0.35, "both fail: offer line or phone", 14, s.red)
    s.save(f"flow-{'dark' if dark else 'light'}")


def phone(dark):
    s = Sketch(5.2, 14.6, dark)
    s.text(2.6, 14.0, "every quote request is\nsaved twice, so one failure\ndoes not lose a customer", 19)
    s.jobs(1.4, 11.15)
    s.text(2.6, 10.6, "88 jobs, guides, prices\nin src/data", 17)
    s.arrow([(2.6, 10.12), (2.6, 9.42)]); s.text(2.8, 9.8, "build", 16, ha="left")
    s.pages(1.73, 6.95)
    s.text(2.6, 6.5, "116 finished pages\nreact + prerender", 17)
    s.arrow([(2.6, 6.02), (2.6, 5.32)]); s.text(2.8, 5.7, "vercel", 16, ha="left")
    s.screens(0.95, 3.12)
    s.text(2.6, 2.62, "visitor on phone or computer", 17)
    s.arrow([(2.6, 2.35), (2.6, 2.1), (1.4, 2.1), (1.4, 1.72)])
    s.arrow([(2.6, 2.1), (3.8, 2.1), (3.8, 1.72)])
    s.box(0.35, 0.92, 2.1, 0.75); s.text(1.4, 1.3, "email", 17)
    s.box(2.75, 0.92, 2.1, 0.75); s.text(3.8, 1.3, "google sheet", 17)
    s.text(2.6, 0.45, "both fail: offer line or phone", 17, s.red)
    s.save(f"flow-phone-{'dark' if dark else 'light'}")


for dark in (False, True):
    wide(dark)
    phone(dark)
