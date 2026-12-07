/* Homework 6.1 — Areas Between Curves (WebAssign, transcribed from the screenshots in img/).
 * Schema: see the header of assets/js/hw-engine.js. Answers match the graded submissions in the screenshots where they show one;
 * img/pN_fig.png are clean copies of the figures (option graphs numbered 1–4, selections and feedback removed). */
(function () {
  const R = String.raw;
  const G = ["Graph 1", "Graph 2", "Graph 3", "Graph 4"];
  const fig = (n, alt) => [{ img: `img/p${n}_fig.png`, alt, wide: true }];
  const sketch = R`Sketch the region enclosed by the given curves. Decide whether to integrate with respect to $x$ or $y$. Draw a typical approximating rectangle.`;
  const pick = R`Which graph shows the region? (numbered badges, left to right, then the bottom row)`;
  const ADD = `<span class="added">added for study — the screenshot shows only the sketch</span>`;
  const NS = `<p class="src-note">The screenshot does not show a graded answer; worked out here.</p>`;
  window.HW = {
    id: "mat231-hw-6-1", sec: "6.1", title: "Areas Between Curves", deck: null, quiz: null,
    intro: R`Recipe: find where the curves meet, decide which is on top (or on the right), and integrate <b>top − bottom</b> in $x$ (or <b>right − left</b> in $y$). When the curves cross inside the interval, split the integral there.`,
    problems: [
      { n: 1, tags: ["area-between-curves", "intersection-points", "parabola"], src: ["p1_.png"], fig: [{ img: "img/p1_fig.png", alt: "y = 7x − x² above y = 2x between x = 0 and the intersection (5, 10)" }],
        prompt: R`Find the area of the shaded region, bounded by $y = 7x - x^2$ (top) and $y = 2x$ (bottom).`,
        a: R`$\dfrac{125}{6} \approx 20.833$`,
        w: R`<p>Intersections: $7x - x^2 = 2x \Rightarrow x(5 - x) = 0 \Rightarrow x = 0,\ 5$.</p>
            <p>$$A = \int_0^5 \big[(7x - x^2) - 2x\big]\,dx = \int_0^5 (5x - x^2)\,dx = \Big[\tfrac52 x^2 - \tfrac13 x^3\Big]_0^5 = \tfrac{125}{2} - \tfrac{125}{3} = \tfrac{125}{6}.$$</p>${NS}` },
      { n: 2, tags: ["area-between-curves", "integrate-wrt-y", "exponential", "parabola"], src: ["p2_.png"], fig: [{ img: "img/p2_fig.png", alt: "Region between x = y² − 5 on the left and x = e^y on the right, for −1 ≤ y ≤ 1" }],
        prompt: R`Set up an integral for the area of the shaded region, bounded by $x = y^2 - 5$, $x = e^y$, $y = -1$ and $y = 1$. Evaluate the integral to find the area of the shaded region.`,
        parts: [
          { l: "integral", q: "Set up", a: R`$\displaystyle A = \int_{-1}^{1} \big[e^y - (y^2 - 5)\big]\,dy$`,
            w: R`<p>Horizontal strips: right curve $x_R = e^y$, left curve $x_L = y^2 - 5$, width $x_R - x_L$, for $-1 \le y \le 1$.</p>` },
          { l: "area", q: "Evaluate", a: R`$e - e^{-1} + \dfrac{28}{3} \approx 11.684$`,
            w: R`<p>$$\int_{-1}^{1} (e^y - y^2 + 5)\,dy = \Big[e^y - \tfrac{y^3}{3} + 5y\Big]_{-1}^{1} = (e - \tfrac13 + 5) - (e^{-1} + \tfrac13 - 5) = e - e^{-1} + \tfrac{28}{3}.$$</p>${NS}` },
        ] },
      { n: 3, tags: ["area-between-curves", "sketch-region", "rational-function", "logarithm"], src: ["p3_.png"], fig: fig(3, "Four candidate sketches for y = 2/x, y = 2/x², x = 5, numbered 1–4"),
        prompt: sketch + R`$$y = \frac{2}{x}, \qquad y = \frac{2}{x^2}, \qquad x = 5$$`,
        parts: [
          { l: "sketch", q: pick, opts: G, key: 1,
            w: R`<p>Both curves are positive for $x > 0$ and meet where $\frac2x = \frac2{x^2}$, i.e. $x = 1$ (at $y = 2$). For $x > 1$, $\frac2x > \frac2{x^2}$. Graph 2 is the region between them from $x = 1$ to $x = 5$, cut with vertical rectangles (integrate in $x$).</p>` },
          { l: "area", q: R`Find the area of the region. ${ADD}`, a: R`$2\ln 5 - \dfrac85 \approx 1.619$`,
            w: R`<p>$$A = \int_1^5 \Big(\frac2x - \frac2{x^2}\Big)dx = \Big[2\ln x + \frac2x\Big]_1^5 = \Big(2\ln5 + \tfrac25\Big) - 2 = 2\ln 5 - \tfrac85.$$</p>` },
        ] },
      { n: 4, tags: ["area-between-curves", "sketch-region", "integrate-wrt-y", "parabola"], src: ["p4_.png"], fig: fig(4, "Four candidate sketches for x = 4 − y², x = y² − 4, numbered 1–4"),
        prompt: sketch + R`$$x = 4 - y^2, \qquad x = y^2 - 4$$`,
        parts: [
          { l: "sketch", q: pick, opts: G, key: 0,
            w: R`<p>Both are sideways parabolas: $x = 4 - y^2$ opens left with vertex $(4, 0)$, $x = y^2 - 4$ opens right with vertex $(-4, 0)$. They meet where $4 - y^2 = y^2 - 4$, so $y = \pm 2$ (at $x = 0$). Graph 1: the lens from $x = -4$ to $4$, with horizontal rectangles — integrate with respect to $y$.</p>` },
          { l: "area", q: R`Find the area of the region. ${ADD}`, a: R`$\dfrac{64}{3}$`,
            w: R`<p>$$A = \int_{-2}^{2} \big[(4 - y^2) - (y^2 - 4)\big]dy = \int_{-2}^{2} (8 - 2y^2)\,dy = 32 - \tfrac{32}{3} = \tfrac{64}{3}.$$</p>` },
        ] },
      { n: 5, tags: ["area-between-curves", "sketch-region", "parabola", "symmetry"], src: ["p5_.png"], fig: fig(5, "Four candidate sketches for y = 15 − x², y = x² − 3, numbered 1–4"),
        prompt: R`Sketch the region enclosed by the given curves. $$y = 15 - x^2, \qquad y = x^2 - 3$$`,
        parts: [
          { l: "sketch", q: pick, opts: G, key: 3,
            w: R`<p>$y = 15 - x^2$ opens down from $(0, 15)$; $y = x^2 - 3$ opens up from $(0, -3)$. They meet where $2x^2 = 18$, $x = \pm 3$ (at $y = 6$). Graph 4 is the lens spanning $-3 \le y \le 15$.</p>` },
          { l: "area", q: R`Find the area of the region. ${ADD}`, a: "$72$",
            w: R`<p>$$A = \int_{-3}^{3}\big[(15 - x^2) - (x^2 - 3)\big]dx = \int_{-3}^{3} (18 - 2x^2)\,dx = 108 - 36 = 72.$$</p>` },
        ] },
      { n: 6, tags: ["area-between-curves", "sketch-region", "symmetry", "cube-root"], src: ["p6_.png"], fig: fig(6, "Four candidate sketches for y = cube root of 5x, y = x/5, numbered 1–4"),
        prompt: R`Sketch the region enclosed by the given curves. $$y = \sqrt[3]{5x}, \qquad y = \tfrac15 x$$`,
        parts: [
          { l: "sketch", q: pick, opts: G, key: 0,
            w: R`<p>$\sqrt[3]{5x} = \frac x5 \Rightarrow 5x = \frac{x^3}{125} \Rightarrow x(x^2 - 625) = 0$, so $x = 0, \pm 25$ (points $(\pm25, \pm5)$). Both curves are odd, so the region is two congruent pieces: Graph 1 (scale to $\pm 30$).</p>` },
          { l: "area", q: R`Find the area of the region. ${ADD}`, a: R`$\dfrac{125}{2}$`,
            w: R`<p>On $[0, 25]$ the cube root is on top. By symmetry
              $$A = 2\int_0^{25}\Big(5^{1/3}x^{1/3} - \frac x5\Big)dx = 2\Big[\tfrac34\, 5^{1/3} x^{4/3} - \tfrac{x^2}{10}\Big]_0^{25}.$$
              $5^{1/3}\cdot 25^{4/3} = 5^{1/3}\cdot 5^{8/3} = 125$, so $A = 2\big(\tfrac{375}{4} - \tfrac{125}{2}\big) = 2\cdot\tfrac{125}{4} = \tfrac{125}2$.</p>` },
        ] },
      { n: 7, tags: ["area-between-curves", "sketch-region", "split-integral", "square-root"], src: ["p7_.png"], fig: fig(7, "Four candidate sketches for y = √x, y = x/5, 0 ≤ x ≤ 36, numbered 1–4"),
        prompt: R`Sketch the region enclosed by the given curves. $$y = \sqrt{x}, \qquad y = \tfrac15 x, \qquad 0 \le x \le 36$$`,
        parts: [
          { l: "sketch", q: pick, opts: G, key: 1,
            w: R`<p>$\sqrt x = \frac x5 \Rightarrow x = 0$ or $x = 25$ (at $y = 5$). The curves swap at $x = 25$: $\sqrt x$ is on top on $[0,25]$, the line on top on $[25,36]$ (where it reaches $7.2$ vs $6$). Graph 2 has exactly that, with $y$ up to about 7.</p>` },
          { l: "area", q: R`Find the area of the region. ${ADD}`, a: R`$\dfrac{409}{15} \approx 27.267$`,
            w: R`<p>$$A = \int_0^{25}\Big(\sqrt x - \frac x5\Big)dx + \int_{25}^{36}\Big(\frac x5 - \sqrt x\Big)dx$$
              First piece: $\tfrac23(125) - \tfrac{625}{10} = \tfrac{125}{6}$. Second: $\tfrac{1296 - 625}{10} - \tfrac23(216 - 125) = \tfrac{671}{10} - \tfrac{182}{3} = \tfrac{193}{30}$. Total $\tfrac{625 + 193}{30} = \tfrac{409}{15}$.</p>` },
        ] },
      { n: 8, tags: ["area-between-curves", "sketch-region", "trig", "split-integral", "double-angle"], src: ["p8_.png"], fig: fig(8, "Four candidate sketches for y = cos x, y = sin 2x on [0, π/2], numbered 1–4"),
        prompt: R`Sketch the region enclosed by the given curves. $$y = \cos x, \qquad y = \sin(2x), \qquad 0 \le x \le \frac{\pi}{2}$$`,
        parts: [
          { l: "sketch", q: pick, opts: G, key: 2,
            w: R`<p>$\sin 2x = 2\sin x\cos x = \cos x \Rightarrow \cos x\,(2\sin x - 1) = 0$, so $x = \frac\pi6$ or $x = \frac\pi2$. Both curves are between 0 and 1 on the interval: $\cos x$ on top on $[0, \frac\pi6]$, $\sin 2x$ on top on $[\frac\pi6, \frac\pi2]$. That is Graph 3.</p>` },
          { l: "area", q: R`Find the area of the region. ${ADD}`, a: R`$\dfrac12$`,
            w: R`<p>$$\int_0^{\pi/6}(\cos x - \sin 2x)\,dx = \Big[\sin x + \tfrac12\cos 2x\Big]_0^{\pi/6} = \tfrac12 + \tfrac14 - \tfrac12 = \tfrac14,$$
              $$\int_{\pi/6}^{\pi/2}(\sin 2x - \cos x)\,dx = \Big[-\tfrac12\cos 2x - \sin x\Big]_{\pi/6}^{\pi/2} = \big(\tfrac12 - 1\big) - \big(-\tfrac14 - \tfrac12\big) = \tfrac14.$$ Total $\tfrac12$.</p>` },
        ] },
      { n: 9, tags: ["area-between-curves", "sketch-region", "trig", "symmetry"], src: ["p9_.png"], fig: fig(9, "Four candidate sketches for y = sec² x, y = 8 cos x on [−π/3, π/3], numbered 1–4"),
        prompt: R`Sketch the region enclosed by the given curves. $$y = \sec^2 x, \qquad y = 8\cos x, \qquad -\frac{\pi}{3} \le x \le \frac{\pi}{3}$$`,
        parts: [
          { l: "sketch", q: pick, opts: G, key: 2,
            w: R`<p>$\sec^2 x = 8\cos x \Rightarrow \cos^3 x = \tfrac18 \Rightarrow \cos x = \tfrac12$, i.e. $x = \pm\frac\pi3$ — exactly the ends of the interval (at $y = 4$). In between $8\cos x$ (peak 8) is above $\sec^2 x$ (minimum 1). Both are positive: Graph 3.</p>` },
          { l: "area", q: R`Find the area of the region. ${ADD}`, a: R`$6\sqrt3 \approx 10.392$`,
            w: R`<p>$$A = \int_{-\pi/3}^{\pi/3}(8\cos x - \sec^2 x)\,dx = 2\Big[8\sin x - \tan x\Big]_0^{\pi/3} = 2\big(4\sqrt3 - \sqrt3\big) = 6\sqrt3.$$</p>` },
        ] },
      { n: 10, tags: ["area-between-curves", "sketch-region", "trig", "symmetry", "polynomial"], src: ["p10_.png"], fig: fig(10, "Four candidate sketches for y = sin(πx/2), y = x³, numbered 1–4"),
        prompt: R`Sketch the region enclosed by the given curves. $$y = \sin\!\Big(\frac{\pi x}{2}\Big), \qquad y = x^3$$`,
        parts: [
          { l: "sketch", q: pick, opts: G, key: 1,
            w: R`<p>They meet at $x = 0$ and $x = \pm1$ (both equal $\pm1$ there). On $(0,1)$, $\sin\frac{\pi x}2 > x^3$; both curves are odd, so the second loop is the mirror image through the origin. Increasing curves through $(\pm1, \pm1)$: Graph 2.</p>` },
          { l: "area", q: R`Find the area of the region. ${ADD}`, a: R`$\dfrac4\pi - \dfrac12 \approx 0.773$`,
            w: R`<p>$$A = 2\int_0^1\Big(\sin\frac{\pi x}{2} - x^3\Big)dx = 2\Big[-\frac2\pi\cos\frac{\pi x}2 - \frac{x^4}4\Big]_0^1 = 2\Big(\frac2\pi - \frac14\Big) = \frac4\pi - \frac12.$$</p>` },
        ] },
      { n: 11, tags: ["area-between-curves", "net-area", "absolute-value"], src: ["p11_.png"], fig: [{ img: "img/p11_fig.png", alt: "Curves f and g crossing at x = 2; area 12 between them on [0,2] (g above), 24 on [2,5] (f above)" }],
        prompt: R`The graphs of two functions are shown with the areas of the regions between the curves indicated (12 on $[0, 2]$ where $g$ is on top, 24 on $[2, 5]$ where $f$ is on top).`,
        parts: [
          { l: "(a)", q: R`What is the total area between the curves for $0 \le x \le 5$?`, a: "$36$",
            w: R`<p>Area counts both pieces as positive: $12 + 24 = 36$ (this is $\int_0^5 |f - g|\,dx$).</p>` },
          { l: "(b)", q: R`What is the value of $\displaystyle\int_0^5 \big[f(x) - g(x)\big]\,dx$?`, a: "$12$",
            w: R`<p>Signed: on $[0,2]$, $f < g$ contributes $-12$; on $[2,5]$, $f > g$ contributes $+24$. Total $-12 + 24 = 12$.</p>` },
        ] },
      { n: 12, tags: ["area-between-curves", "sketch-region", "rational-function", "logarithm", "u-substitution"], src: ["p12_.png"], fig: fig(12, "Four candidate sketches for y = 5x/(1+x²), y = 5x²/(1+x³), numbered 1–4"),
        prompt: R`Sketch the region enclosed by the given curves. $$y = \frac{5x}{1 + x^2}, \qquad y = \frac{5x^2}{1 + x^3}$$`,
        parts: [
          { l: "sketch", q: pick, opts: G, key: 1,
            w: R`<p>Equal when $x(1 + x^3) = x^2(1 + x^2)$, i.e. $x + x^4 = x^2 + x^4$, so $x = x^2$: $x = 0$ or $1$ (at $y = 2.5$). At $x = \tfrac12$: $\frac{5x}{1+x^2} = 2 > \frac{5x^2}{1+x^3} \approx 1.11$. A thin region on $[0,1]$ reaching $y = 2.5$: Graph 2.</p>` },
          { l: "area", q: R`Find the area of the region. ${ADD}`, a: R`$\dfrac56\ln 2 \approx 0.578$`,
            w: R`<p>$$A = \int_0^1\Big(\frac{5x}{1+x^2} - \frac{5x^2}{1+x^3}\Big)dx = \Big[\tfrac52\ln(1 + x^2) - \tfrac53\ln(1 + x^3)\Big]_0^1 = \tfrac52\ln2 - \tfrac53\ln2 = \tfrac56\ln 2.$$
              (Each piece is a $u$-substitution: $u = 1 + x^2$, $u = 1 + x^3$.)</p>` },
        ] },
      { n: 13, tags: ["area-between-curves", "sketch-region", "logarithm", "u-substitution"], src: ["p13_.png"], fig: fig(13, "Four candidate sketches for y = ln x / x, y = (ln x)² / x, numbered 1–4"),
        prompt: R`Sketch the region enclosed by the given curves. $$y = \frac{\ln x}{x}, \qquad y = \frac{(\ln x)^2}{x}$$`,
        parts: [
          { l: "sketch", q: pick, opts: G, key: 1,
            w: R`<p>Equal when $\ln x = (\ln x)^2$: $\ln x = 0$ or $1$, so $x = 1$ and $x = e \approx 2.72$. Between them $0 < \ln x < 1$, so $\ln x > (\ln x)^2$ and both are positive: the region sits above the axis on $[1, e]$ — Graph 2.</p>` },
          { l: "area", q: R`Find the area of the region. ${ADD}`, a: R`$\dfrac16$`,
            w: R`<p>Let $u = \ln x$, $du = dx/x$ ($u$: 0 to 1):
              $$A = \int_1^e \frac{\ln x - (\ln x)^2}{x}\,dx = \int_0^1 (u - u^2)\,du = \tfrac12 - \tfrac13 = \tfrac16.$$</p>` },
        ] },
      { n: 14, tags: ["area-between-curves", "absolute-value", "trig", "double-angle", "split-integral"], src: ["p14_.png"], fig: fig(14, "Four candidate sketches for 9 sin x and 9 cos 2x, numbered 1–4"),
        prompt: R`Evaluate the integral and interpret it as the area of a region. $$\int_0^{\pi/2} \big|\,9\sin x - 9\cos(2x)\big|\,dx$$`,
        parts: [
          { l: "value", q: "Evaluate", a: R`$9\Big[\dfrac{3\sqrt3}{2} - 1\Big] \approx 14.383$`,
            w: R`<p>Where do they cross? $\sin x = \cos 2x = 1 - 2\sin^2 x \Rightarrow 2s^2 + s - 1 = 0 \Rightarrow (2s - 1)(s + 1) = 0$, so $\sin x = \tfrac12$, $x = \frac\pi6$.</p>
                <p>$[0, \frac\pi6]$: $\cos 2x \ge \sin x$. $\displaystyle\int_0^{\pi/6}(\cos2x - \sin x)\,dx = \Big[\tfrac12\sin2x + \cos x\Big]_0^{\pi/6} = \tfrac{\sqrt3}4 + \tfrac{\sqrt3}2 - 1 = \tfrac{3\sqrt3}{4} - 1$.</p>
                <p>$[\frac\pi6, \frac\pi2]$: $\sin x \ge \cos 2x$. $\displaystyle\int_{\pi/6}^{\pi/2}(\sin x - \cos 2x)\,dx = \Big[-\cos x - \tfrac12\sin2x\Big]_{\pi/6}^{\pi/2} = 0 - \big(-\tfrac{\sqrt3}2 - \tfrac{\sqrt3}4\big) = \tfrac{3\sqrt3}{4}$.</p>
                <p>Sum $\tfrac{3\sqrt3}{2} - 1$, times 9.</p>` },
          { l: "sketch", q: "Sketch the region. " + pick, opts: G, key: 1,
            w: R`<p>The area between $y = 9\sin x$ and $y = 9\cos 2x$ on $[0, \frac\pi2]$: $9\cos 2x$ starts at 9 and falls to $-9$, $9\sin x$ rises from 0 to 9, crossing at $x = \frac\pi6$. Graph 2.</p>` },
        ] },
      { n: 15, tags: ["midpoint-rule", "area", "applied", "numerical-integration"], src: ["p15_.png"], fig: [{ img: "img/p15_fig.png", alt: "Airplane wing cross-section, 240 cm long" }],
        prompt: R`A cross-section of an airplane wing is shown in the figure (length 240 cm). Measurements of the thickness of the wing, in centimeters, at 24-centimeter intervals are 6.2, 20.5, 26.3, 29.0, 27.8, 27.1, 24.2, 20.7, 15.4, 8.5, and 2.5. Use the Midpoint Rule with $n = 5$ to estimate the area (in cm²) of the wing's cross-section. (Assume the thickness of the edges is nonzero.)`,
        a: R`$5078.4\ \text{cm}^2$`,
        w: R`<p>$n = 5$ on $[0, 240]$: $\Delta x = 48$, midpoints $24, 72, 120, 168, 216$ — the 2nd, 4th, 6th, 8th and 10th measurements.</p>
            <p>$$A \approx 48\,(20.5 + 29.0 + 27.1 + 20.7 + 8.5) = 48(105.8) = 5078.4.$$</p>` },
    ],
  };
})();
