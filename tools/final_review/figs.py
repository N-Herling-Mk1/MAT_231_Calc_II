"""Figures for the final-exam review (PNG for the site, PDF for LaTeX). Drawn from the equations, not copied."""
import numpy as np, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "fig") + os.sep
CY, INK, AX, AMB = "#00b4d8", "#00708a", "#3a4a55", "#d98c00"
plt.rcParams.update({"font.size": 10, "axes.edgecolor": "#9db4bd", "axes.linewidth": .8, "font.family": "DejaVu Sans"})
def base(xl, yl, w=4.2, h=3.2):
    f, a = plt.subplots(figsize=(w, h))
    a.set_xlim(*xl); a.set_ylim(*yl); a.grid(True, color="#e3eef2", lw=.7); a.set_axisbelow(True)
    a.axhline(0, color=AX, lw=.9); a.axvline(0, color=AX, lw=.9)
    return f, a
def save(f, name):
    f.tight_layout(pad=.4)
    f.savefig(OUT + name + ".pdf"); f.savefig(OUT + name + ".png", dpi=110)   # PNG sized for the site (~460 px)
    plt.close(f); print("[fig]", name)

# P7: triangle y=x, y=0, x=2; axis x=-1
f, a = base((-1.8, 3.2), (-0.6, 3.0))
a.fill([0, 2, 2], [0, 0, 2], color=CY, alpha=.35, lw=0)
xs = np.linspace(-.5, 2.8, 50); a.plot(xs, xs, color=INK, lw=1.8); a.plot([2, 2], [-.6, 3], color=INK, lw=1.2)
a.axvline(-1, color=AMB, lw=1.6, ls="--"); a.text(-0.95, 2.6, "axis $x=-1$", color=AMB)
a.text(1.0, 1.55, "$y=x$", color=INK); a.text(2.08, .3, "$x=2$", color=INK)
save(f, "p7")

# P8: y=sqrt(x), y=0, x=4; axis x=5
f, a = base((-0.5, 6.0), (-0.4, 2.8))
xs = np.linspace(0, 4, 200); a.fill_between(xs, 0, np.sqrt(xs), color=CY, alpha=.35, lw=0)
xx = np.linspace(0, 5.5, 200); a.plot(xx, np.sqrt(xx), color=INK, lw=1.8); a.plot([4, 4], [-.4, 2.8], color=INK, lw=1.2)
a.axvline(5, color=AMB, lw=1.6, ls="--"); a.text(5.08, 2.4, "axis\n$x=5$", color=AMB)
a.text(1.4, 1.45, r"$y=\sqrt{x}$", color=INK); a.text(3.3, .25, "$x=4$", color=INK)
save(f, "p8")

# P9: between y=x and y=x^2; axis x=-2
f, a = base((-2.5, 1.6), (-0.3, 1.6))
xs = np.linspace(0, 1, 200); a.fill_between(xs, xs**2, xs, color=CY, alpha=.35, lw=0)
xx = np.linspace(-.3, 1.3, 200); a.plot(xx, xx, color=INK, lw=1.8); a.plot(xx, xx**2, color=INK, lw=1.8, ls="-")
a.axvline(-2, color=AMB, lw=1.6, ls="--"); a.text(-1.93, 1.35, "axis $x=-2$", color=AMB)
a.annotate("$y=x$", xy=(1.25, 1.25), xytext=(.35, 1.3), color=INK, arrowprops=dict(arrowstyle="-", color=INK, lw=.8))
a.annotate("$y=x^2$", xy=(1.18, 1.39), xytext=(1.25, .55), color=INK, arrowprops=dict(arrowstyle="-", color=INK, lw=.8))
save(f, "p9")

def polar(rf, t0, t1, shade, xl, yl, label, name, sq=3.4):
    f, a = base(xl, yl, sq, sq); a.set_aspect("equal")
    th = np.linspace(t0, t1, 1200); r = rf(th); a.plot(r*np.cos(th), r*np.sin(th), color=INK, lw=1.8)
    s0, s1 = shade; ts = np.linspace(s0, s1, 600); rs = rf(ts)
    a.fill(np.r_[0, rs*np.cos(ts), 0], np.r_[0, rs*np.sin(ts), 0], color=CY, alpha=.4, lw=0)
    a.text(*label[:2], label[2], color=INK); save(f, name)
polar(lambda t: 3+3*np.cos(t), 0, 2*np.pi, (0, np.pi/2), (-1.5, 7), (-4.6, 4.6), (2.6, 4.2, r"$r=3+3\cos\theta$"), "p30")
polar(lambda t: np.cos(2*t), 0, 2*np.pi, (-np.pi/4, np.pi/4), (-1.2, 1.2), (-1.2, 1.2), (.15, .95, r"$r=\cos 2\theta$"), "p31")
polar(lambda t: 4*np.sin(t), 0, np.pi, (0, np.pi), (-3, 3), (-.6, 4.8), (1.3, 4.3, r"$r=4\sin\theta$"), "p32")
