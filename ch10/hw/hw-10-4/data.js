/* Homework 10.4 — Calculus in Polar Coordinates (WebAssign, transcribed from the screenshots in img/).
 * Schema: see the header of assets/js/hw-engine.js. Answers match the graded submissions in the screenshots;
 * img/pN_fig.png are clean copies of the given figures. */
(function () {
  const R = String.raw;
  const shaded = R`Find the area of the shaded region.`;
  const inout = R`Find the area of the region that lies inside the first curve and outside the second curve.`;
  const slope = R`Find the slope of the tangent line to the given polar curve at the point specified by the value of $\theta$.`;
  window.HW = {
    id: "mat231-hw-10-4", sec: "10.4", title: "Calculus in Polar Coordinates", deck: null, quiz: null,
    intro: R`Area swept out from the origin: $\displaystyle A = \int_a^b\frac12r^2\,d\theta$. Between two curves (outer $r_o$, inner $r_i$): $\displaystyle A = \int_a^b\frac12\big(r_o^2 - r_i^2\big)\,d\theta$, with $a$, $b$ from where the curves meet — and use symmetry.<br>Tangent slope ($x = r\cos\theta$, $y = r\sin\theta$, $r' = \frac{dr}{d\theta}$):
      $$\frac{dy}{dx} = \frac{r'\sin\theta + r\cos\theta}{r'\cos\theta - r\sin\theta}.$$
      Arc length: $L = \int_a^b\sqrt{r^2 + (r')^2}\,d\theta$.`,
    problems: [
      { n: 1, tags: ["polar-area", "lemniscate", "setup"], src: ["p1_.png"], fig: [{ img: "img/p1_fig.png", alt: "Lemniscate r² = sin 2θ with its first-quadrant loop shaded" }],
        prompt: R`Consider the following curve. $$r^2 = \sin(2\theta)$$`,
        parts: [
          { l: "setup", q: R`Set up an integral that can be used to find the shaded region. $\;A = \displaystyle\int_0^{\square}\big[\ \square\ \big]\,d\theta$`, a: R`$\displaystyle A = \int_0^{\pi/2}\frac{\sin(2\theta)}{2}\,d\theta$`,
            w: R`<p>The shaded loop is the one in quadrant I, where $\sin 2\theta \ge 0$ for $0 \le \theta \le \frac\pi2$. $\frac12r^2 = \frac12\sin 2\theta$.</p>` },
          { l: "area", q: "Find the area of the shaded region.", a: R`$\dfrac12$`,
            w: R`<p>$\Big[-\frac{\cos 2\theta}{4}\Big]_0^{\pi/2} = \frac14 + \frac14 = \frac12$.</p>` },
        ] },
      { n: 2, tags: ["polar-area", "spiral"], src: ["p2_.png"], fig: [{ img: "img/p2_fig.png", alt: "Spiral r = √θ with the region in quadrant IV, between the origin and the outer turn, shaded" }],
        prompt: shaded + R`$$r = \sqrt\theta$$`,
        a: R`$\dfrac{7\pi^2}{16} \approx 4.318$`,
        w: R`<p>The spiral grows with $\theta$. The shaded piece is quadrant IV, bounded by the outer edge of the first turn: $\frac{3\pi}2 \le \theta \le 2\pi$.</p>
          <p>$$A = \int_{3\pi/2}^{2\pi}\frac12\theta\,d\theta = \frac14\Big(4\pi^2 - \frac{9\pi^2}{4}\Big) = \frac14\cdot\frac{7\pi^2}{4} = \frac{7\pi^2}{16}.$$</p>` },
      { n: 3, tags: ["polar-area", "limacon", "half-angle"], src: ["p3_.png"], fig: [{ img: "img/p3_fig.png", alt: "Limaçon r = 4 + 3 sin θ with its right half (x ≥ 0) shaded" }],
        prompt: shaded + R`$$r = 4 + 3\sin(\theta)$$`,
        a: R`$\dfrac{41\pi}{4} \approx 32.20$`,
        w: R`<p>The shaded part is the right half, $-\frac\pi2 \le \theta \le \frac\pi2$:
          $$A = \frac12\int_{-\pi/2}^{\pi/2}\big(16 + 24\sin\theta + 9\sin^2\theta\big)\,d\theta.$$</p>
          <p>$\int 16 = 16\pi$; $\int 24\sin\theta = 0$ (odd); $\int 9\sin^2\theta = 9\cdot\frac\pi2$. So $A = \frac12\big(16\pi + \frac{9\pi}2\big) = 8\pi + \frac{9\pi}{4} = \frac{41\pi}{4}$.</p>` },
      { n: 4, tags: ["polar-area", "rose", "half-angle"], src: ["p4_.png"],
        prompt: R`Find the area of the region enclosed by one loop of the curve. $$r = \sin(4\theta)$$`,
        a: R`$\dfrac{\pi}{16}$`,
        w: R`<p>One petal: $r$ goes from 0 back to 0 for $0 \le \theta \le \frac\pi4$.
          $$A = \frac12\int_0^{\pi/4}\sin^2 4\theta\,d\theta = \frac14\int_0^{\pi/4}(1 - \cos 8\theta)\,d\theta = \frac14\cdot\frac\pi4 = \frac\pi{16}.$$</p>` },
      { n: 5, tags: ["polar-area", "between-curves", "lemniscate", "circle", "intersection-points"], src: ["p5_.png"],
        prompt: inout + R`$$r^2 = 50\cos(2\theta), \qquad r = 5$$`,
        a: R`$50\Big(\dfrac{\sqrt3}{2} - \dfrac\pi6\Big) \approx 17.12$`,
        w: R`<p>Meet where $50\cos 2\theta = 25$: $\cos 2\theta = \frac12$, $\theta = \pm\frac\pi6$ (right loop; the left loop is its mirror image).</p>
          <p>Right loop, outside the circle:
          $$\frac12\int_{-\pi/6}^{\pi/6}(50\cos 2\theta - 25)\,d\theta = \int_0^{\pi/6}(50\cos 2\theta - 25)\,d\theta = \big[25\sin 2\theta - 25\theta\big]_0^{\pi/6} = \frac{25\sqrt3}{2} - \frac{25\pi}{6}.$$</p>
          <p>Both loops: double it, $25\sqrt3 - \frac{25\pi}3 = 50\big(\frac{\sqrt3}2 - \frac\pi6\big)$.</p>` },
      { n: 6, tags: ["polar-area", "between-curves", "cardioid", "circle", "intersection-points"], src: ["p6_.png"],
        prompt: inout + R`$$r = 3\cos(\theta), \qquad r = 1 + \cos(\theta)$$`,
        a: R`$\pi$`,
        w: R`<p>Meet where $3\cos\theta = 1 + \cos\theta$: $\cos\theta = \frac12$, $\theta = \pm\frac\pi3$. By symmetry, double the upper half:
          $$A = 2\cdot\frac12\int_0^{\pi/3}\big(9\cos^2\theta - (1 + \cos\theta)^2\big)\,d\theta = \int_0^{\pi/3}\big(8\cos^2\theta - 2\cos\theta - 1\big)\,d\theta.$$</p>
          <p>$8\cos^2\theta = 4 + 4\cos 2\theta$: $\;\big[3\theta + 2\sin 2\theta - 2\sin\theta\big]_0^{\pi/3} = \pi + \sqrt3 - \sqrt3 = \pi$.</p>` },
      { n: 7, tags: ["polar-tangent", "slope", "circle"], src: ["p7_.png"],
        prompt: slope + R`$$r = 4\sin(\theta), \qquad \theta = \frac\pi6$$`,
        a: R`$\sqrt3$`,
        w: R`<p>$r' = 4\cos\theta$:
          $$\frac{dy}{dx} = \frac{4\cos\theta\sin\theta + 4\sin\theta\cos\theta}{4\cos^2\theta - 4\sin^2\theta} = \frac{\sin 2\theta}{\cos 2\theta} = \tan 2\theta.$$</p>
          <p>At $\theta = \frac\pi6$: $\tan\frac\pi3 = \sqrt3$.</p>` },
      { n: 8, tags: ["polar-tangent", "slope", "spiral"], src: ["p8_.png"],
        prompt: R`Find the slope of the tangent line to the graph of the polar equation at the point specified by the value of $\theta$. $$r = \frac2\theta, \qquad \theta = \pi$$`,
        a: R`$-\pi$`,
        w: R`<p>$r = \frac2\pi$, $r' = -\frac{2}{\theta^2} = -\frac{2}{\pi^2}$; $\sin\pi = 0$, $\cos\pi = -1$:
          $$\frac{dy}{dx} = \frac{r'\cdot 0 + r(-1)}{r'(-1) - r\cdot 0} = \frac{-\frac2\pi}{\frac{2}{\pi^2}} = -\pi.$$</p>` },
      { n: 9, tags: ["polar-tangent", "slope", "rose"], src: ["p9_.png"],
        prompt: slope + R`$$r = \sin(3\theta), \qquad \theta = \frac\pi4$$`,
        a: R`$\dfrac12$`,
        w: R`<p>At $\frac\pi4$: $r = \sin\frac{3\pi}4 = \frac{\sqrt2}2$, $r' = 3\cos\frac{3\pi}4 = -\frac{3\sqrt2}2$, $\sin\theta = \cos\theta = \frac{\sqrt2}2$.</p>
          <p>Numerator $r's + rc = -\frac32 + \frac12 = -1$; denominator $r'c - rs = -\frac32 - \frac12 = -2$. Slope $\frac12$.</p>` },
    ],
  };
})();
