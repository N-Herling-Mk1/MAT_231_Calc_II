/* Homework 10.3 — Polar Coordinates (WebAssign, transcribed from the screenshots in img/).
 * Schema: see the header of assets/js/hw-engine.js. Answers match the graded submissions in the screenshots;
 * img/pN_fig*.png are clean copies of the option figures (labeled A–D, or numbered 1–4; selections and feedback removed).
 * The upload's 1_.png is a second copy of 1_a.png (same question, same answer) and is not used. */
(function () {
  const R = String.raw;
  const FIGS = ["Figure A", "Figure B", "Figure C", "Figure D"];
  const G = ["Graph 1", "Graph 2", "Graph 3", "Graph 4"];
  const plotQ = "Plot the point (numbered badges, left to right).";
  const sk = R`Sketch the curve with the given polar equation by first sketching the graph of $r$ as a function of $\theta$ in Cartesian coordinates. (Select the correct figure.)`;
  const reg = R`Sketch the region in the plane consisting of points whose polar coordinates satisfy the given conditions. (Select the correct figure.)`;
  const cart = R`Find a Cartesian equation for the curve.`;
  const ident = R`Identify the curve.`;
  const polarEq = R`Find a polar equation for the curve represented by the given Cartesian equation. (Assume $0 \le \theta &lt; 2\pi$.)`;
  window.HW = {
    id: "mat231-hw-10-3", sec: "10.3", title: "Polar Coordinates", deck: null, quiz: null,
    intro: R`$x = r\cos\theta$, $\;y = r\sin\theta$, $\;r^2 = x^2 + y^2$, $\;\tan\theta = \frac yx$.<br>A point has many polar names: $(r, \theta) = (r, \theta + 2\pi) = (-r, \theta + \pi)$. Negative $r$ means "go the opposite way". When using $\tan\theta = \frac yx$, pick the $\theta$ in the right quadrant.<br>Polar → Cartesian: multiply through by $r$ to make $r\cos\theta$, $r\sin\theta$, $r^2$ appear (e.g. $r = 5\cos\theta \Rightarrow r^2 = 5r\cos\theta \Rightarrow x^2 + y^2 = 5x$).<br>Shapes: $r = a(1 \pm \cos\theta)$ cardioid; $r = a + b\cos\theta$ limaçon (inner loop if $|b| > |a|$); $r = a\cos n\theta$ rose ($n$ petals if $n$ odd, $2n$ if even); $r^2 = a^2\sin 2\theta$ lemniscate.`,
    problems: [
      { n: 1, tags: ["polar-coordinates", "polar-to-cartesian", "plot-point"], src: ["p1_a.png", "p1_b.png", "p1_c.png"],
        fig: [{ img: "img/p1_fig_a.png", alt: "(a) four candidate plots of a point, numbered 1–4", wide: true }, { img: "img/p1_fig_b.png", alt: "(b) four candidate plots of a point, numbered 1–4", wide: true }, { img: "img/p1_fig_c.png", alt: "(c) four candidate plots of a point, numbered 1–4", wide: true }],
        prompt: R`Plot the point whose polar coordinates are given. Then find the Cartesian coordinates of the point. (Figures: first row is (a), second (b), third (c).)`,
        parts: [
          { l: "a: plot", q: R`(a) $\Big(3,\ \dfrac{3\pi}{2}\Big)$ — ` + plotQ, opts: G, key: 0,
            w: R`<p>Angle $\frac{3\pi}2$ points straight down; 3 units: on the negative $y$-axis. Graph 1.</p>` },
          { l: "a: (x, y)", q: "$(x, y) =$", a: R`$(0,\ -3)$`, w: R`<p>$x = 3\cos\frac{3\pi}2 = 0$, $y = 3\sin\frac{3\pi}2 = -3$.</p>` },
          { l: "b: plot", q: R`(b) $\Big(4\sqrt2,\ \dfrac{\pi}{4}\Big)$ — ` + plotQ, opts: G, key: 0,
            w: R`<p>First quadrant on the line $y = x$. Graph 1.</p>` },
          { l: "b: (x, y)", q: "$(x, y) =$", a: R`$(4,\ 4)$`, w: R`<p>$x = 4\sqrt2\cdot\frac{\sqrt2}2 = 4$, same for $y$.</p>` },
          { l: "c: plot", q: R`(c) $\Big(-9,\ -\dfrac{\pi}{6}\Big)$ — ` + plotQ, opts: G, key: 3,
            w: R`<p>$-\frac\pi6$ points into quadrant IV; $r &lt; 0$ flips it to quadrant II. Graph 4 (point near $(-7.8, 4.5)$).</p>` },
          { l: "c: (x, y)", q: "$(x, y) =$", a: R`$\Big(-\dfrac{9\sqrt3}{2},\ \dfrac92\Big)$`,
            w: R`<p>$x = -9\cos(-\frac\pi6) = -\frac{9\sqrt3}2$, $\;y = -9\sin(-\frac\pi6) = -9\cdot(-\frac12) = \frac92$.</p>` },
        ] },
      { n: 2, tags: ["polar-coordinates", "cartesian-to-polar", "negative-r"], src: ["p2_.png"],
        prompt: R`The Cartesian coordinates of a point are given. Find the polar coordinates.`,
        parts: [
          { l: "a: r²", q: R`(a) $(-2, 2)$: $\;r^2 =$`, a: "$8$" },
          { l: "a: tan θ", q: R`$\tan\theta =$`, a: "$-1$" },
          { l: "a(i)", q: R`$(r, \theta)$ with $r > 0$ and $0 \le \theta &lt; 2\pi$`, a: R`$\Big(2\sqrt2,\ \dfrac{3\pi}{4}\Big)$`,
            w: R`<p>$\tan\theta = -1$ has solutions $\frac{3\pi}4$ (quadrant II) and $\frac{7\pi}4$ (quadrant IV). $(-2, 2)$ is in quadrant II, so with $r > 0$: $\frac{3\pi}4$.</p>` },
          { l: "a(ii)", q: R`$(r, \theta)$ with $r &lt; 0$ and $0 \le \theta &lt; 2\pi$`, a: R`$\Big(-2\sqrt2,\ \dfrac{7\pi}{4}\Big)$`,
            w: R`<p>Negative $r$: use the opposite angle, $\frac{3\pi}4 + \pi = \frac{7\pi}4$.</p>` },
          { l: "b: r²", q: R`(b) $(4, 4\sqrt3)$: $\;r^2 =$`, a: "$64$" },
          { l: "b: tan θ", q: R`$\tan\theta =$`, a: R`$\sqrt3$` },
          { l: "b(i)", q: R`$(r, \theta)$ with $r > 0$`, a: R`$\Big(8,\ \dfrac{\pi}{3}\Big)$`, w: R`<p>Quadrant I: $\theta = \frac\pi3$.</p>` },
          { l: "b(ii)", q: R`$(r, \theta)$ with $r &lt; 0$`, a: R`$\Big(-8,\ \dfrac{4\pi}{3}\Big)$`, w: R`<p>$\frac\pi3 + \pi = \frac{4\pi}3$.</p>` },
        ] },
      { n: 3, tags: ["polar-coordinates", "polar-region", "sketch-region"], src: ["p3_.png"], fig: [{ img: "img/p3_fig.png", alt: "Figures A–D: shaded polar regions", wide: true }],
        prompt: R`Consider the following conditions. $$0 \le r \le 8, \qquad -\frac\pi2 \le \theta \le \frac\pi2$$` + reg,
        opts: FIGS, key: 1,
        w: R`<p>All radii up to 8, for angles from straight down to straight up through the positive $x$-axis: the right half of the disk of radius 8. Figure B. (A and C have radius 3; D is the left half.)</p>
          <p class="src-note">This screenshot has no grade mark on the figure choice, and a fragment of problem 2 (part (ii), $(-8, \frac{4\pi}3)$) is pasted at its bottom. The choice is checked by hand.</p>` },
      { n: 4, tags: ["polar-coordinates", "polar-region", "sketch-region", "annulus"], src: ["p4_.png"], fig: [{ img: "img/p4_fig.png", alt: "Figures A–D: shaded polar regions", wide: true }],
        prompt: R`Consider the following conditions. $$1 \le r &lt; 3, \qquad \frac{3\pi}{4} \le \theta \le \frac{7\pi}{4}$$` + reg,
        opts: FIGS, key: 2,
        w: R`<p>$\frac{3\pi}4$ to $\frac{7\pi}4$ is the half-plane below the line $y = -x$. $1 \le r$ cuts out the unit disk (solid inner arc, included); $r &lt; 3$ makes the outer arc dashed (excluded). Figure C. (A and B have no hole; D is the wrong half.)</p>` },
      { n: 5, tags: ["polar-coordinates", "polar-to-cartesian", "circle", "identify-curve"], src: ["p5_.png"],
        prompt: cart + R`$$r^2 = 3$$`,
        parts: [
          { l: "Cartesian", q: "", a: R`$x^2 + y^2 = 3$` },
          { l: "curve", q: ident, opts: ["limaçon", "circle", "ellipse", "hyperbola", "line"], key: 1, w: R`<p>Circle of radius $\sqrt3$ centered at the origin.</p>` },
        ] },
      { n: 6, tags: ["polar-coordinates", "polar-to-cartesian", "circle", "completing-square", "identify-curve"], src: ["p6_.png"],
        prompt: cart + R`$$r = 5\cos(\theta)$$`,
        parts: [
          { l: "Cartesian", q: "", a: R`$\Big(x - \dfrac52\Big)^2 + y^2 = \dfrac{25}{4}$`,
            w: R`<p>Multiply by $r$: $r^2 = 5r\cos\theta$, $x^2 + y^2 = 5x$. Complete the square: $x^2 - 5x + \frac{25}4 + y^2 = \frac{25}4$.</p>` },
          { l: "curve", q: ident, opts: ["hyperbola", "ellipse", "line", "circle", "limaçon"], key: 3, w: R`<p>Circle centered at $(\frac52, 0)$, radius $\frac52$.</p>` },
        ] },
      { n: 7, tags: ["polar-coordinates", "polar-to-cartesian", "double-angle", "hyperbola", "identify-curve"], src: ["p7_.png"],
        prompt: R`Consider the following curve. $$r^2\cos(2\theta) = 25$$`,
        parts: [
          { l: "sin, cos", q: R`Write an equation for the curve in terms of $\sin(\theta)$ and $\cos(\theta)$.`, a: R`$r^2\big(\cos^2\theta - \sin^2\theta\big) = 25$`,
            w: R`<p>$\cos 2\theta = \cos^2\theta - \sin^2\theta$.</p>` },
          { l: "Cartesian", q: cart, a: R`$x^2 - y^2 = 25$`, w: R`<p>$r^2\cos^2\theta = x^2$, $r^2\sin^2\theta = y^2$.</p>` },
          { l: "curve", q: ident, opts: ["circle", "ellipse", "hyperbola", "limaçon", "line"], key: 2 },
        ] },
      { n: 8, tags: ["polar-coordinates", "cartesian-to-polar", "line"], src: ["p8_.png"],
        prompt: polarEq + R`$$y = \frac{\sqrt3\,x}{3}$$`,
        a: R`$\theta = \dfrac{\pi}{6}$`,
        w: R`<p>A line through the origin with slope $\frac{\sqrt3}{3} = \tan\frac\pi6$. Every point on it has angle $\frac\pi6$ (negative $r$ covers the other half), so $\theta = \frac\pi6$.</p>` },
      { n: 9, tags: ["polar-coordinates", "cartesian-to-polar", "circle"], src: ["p9_.png"],
        prompt: polarEq + R`$$x^2 + y^2 = 6y$$`,
        a: R`$r = 6\sin(\theta)$`,
        w: R`<p>$r^2 = 6r\sin\theta$; divide by $r$ (the origin is still on the curve, at $\theta = 0$): $r = 6\sin\theta$.</p>` },
      { n: 10, tags: ["polar-curves", "cardioid", "sketch-curve"], src: ["p10_.png"], fig: [{ img: "img/p10_fig.png", alt: "Figures A–D: candidate cardioids", wide: true }],
        prompt: R`Consider the following polar equation. $$r = 5\big(1 + \cos(\theta)\big)$$` + sk,
        opts: FIGS, key: 3,
        w: R`<p>Cardioid: $r$ goes $10 \to 5 \to 0 \to 5 \to 10$ as $\theta$ goes $0 \to \frac\pi2 \to \pi \to \frac{3\pi}2 \to 2\pi$. Farthest point $(10, 0)$ on the right, cusp at the origin (where $\theta = \pi$), crosses the $y$-axis at $\pm5$. Figure D. (A opens the other way: that is $1 - \cos\theta$; B and C are the $\sin$ versions.)</p>` },
      { n: 11, tags: ["polar-curves", "spiral", "sketch-curve"], src: ["p11_.png"], fig: [{ img: "img/p11_fig.png", alt: "Figures A–D: candidate spirals", wide: true }],
        prompt: R`Consider the following polar equation. $$r = \theta, \qquad \theta \ge 0$$` + sk,
        opts: FIGS, key: 0,
        w: R`<p>Spiral of Archimedes, counterclockwise and growing: $\theta = \frac\pi2$: $(0, 1.57)$; $\pi$: $(-3.14, 0)$; $\frac{3\pi}2$: $(0, -4.71)$; $2\pi$: $(6.28, 0)$. Figure A matches those crossings. (D is the mirror image, i.e. traced clockwise; B and C have their crossings in the wrong places.)</p>` },
      { n: 12, tags: ["polar-curves", "rose", "sketch-curve"], src: ["p12_.png"], fig: [{ img: "img/p12_fig.png", alt: "Figures A–D: candidate rose curves", wide: true }],
        prompt: R`Consider the following polar equation. $$r = 4\cos(2\theta)$$` + sk,
        opts: FIGS, key: 1,
        w: R`<p>Rose $r = a\cos n\theta$ with $n = 2$ (even): $2n = 4$ petals of length 4. $r = 4$ at $\theta = 0$, and $r = -4$ at $\theta = \frac\pi2$ puts a petal at the bottom of the $y$-axis; so the petals lie <b>on the axes</b>. Figure B. (A and C have 8 petals; D's petals sit on the diagonals and are only 3 long.)</p>` },
      { n: 13, tags: ["polar-curves", "limacon", "inner-loop", "sketch-curve"], src: ["p13_.png"], fig: [{ img: "img/p13_fig.png", alt: "Figures A–D: candidate limaçons with inner loops", wide: true }],
        prompt: R`Consider the following polar equation. $$r = 1 + 9\cos(\theta)$$` + sk,
        opts: FIGS, key: 3,
        w: R`<p>$|9| > |1|$: a limaçon with an inner loop. $r = 10$ at $\theta = 0$ (point $(10, 0)$), and $r = 0$ where $\cos\theta = -\frac19$; for $\theta$ near $\pi$, $r = 1 - 9 = -8$, giving the inner loop on the right out to $(8, 0)$. Figure D. (A and C are the $\sin$ versions; B points left.)</p>` },
      { n: 14, tags: ["polar-curves", "lemniscate", "sketch-curve"], src: ["p14_.png"], fig: [{ img: "img/p14_fig.png", alt: "Figures A–D: candidate lemniscates and roses", wide: true }],
        prompt: R`Consider the following polar equation. $$r^2 = 9\sin(2\theta)$$` + sk,
        opts: FIGS, key: 2,
        w: R`<p>$r^2 \ge 0$ needs $\sin 2\theta \ge 0$: $\theta \in [0, \frac\pi2]$ or $[\pi, \frac{3\pi}2]$, i.e. quadrants I and III only. Two loops (a lemniscate), longest at $\theta = \frac\pi4$ with $r = 3$, so the tips reach about $(2.1, 2.1)$. Figure C. (D is $r^2 = 9\cos 2\theta$, on the $x$-axis; A and B have four loops.)</p>` },
    ],
  };
})();
