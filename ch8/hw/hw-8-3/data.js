/* Homework 8.3 — Applications to Physics and Engineering: centroids (WebAssign, transcribed from the screenshots in img/).
 * Schema: see the header of assets/js/hw-engine.js. Answers match the graded submissions in the screenshots;
 * img/pN_fig.png are clean copies of the figures (option graphs numbered 1–4, selections and feedback removed).
 * Problems 5 and 6 are the same problem in the WebAssign set (a mix-up in the class's assignment); kept as two entries to match the numbering. */
(function () {
  const R = String.raw;
  const G = ["Graph 1", "Graph 2", "Graph 3", "Graph 4"];
  const find = R`Find the centroid of the region bounded by the given curve.`;
  const pick = R`Sketch the region bounded by the curves, and visually estimate the location of the centroid. Which graph? (numbered badges, left to right)`;
  const READ = `<p class="src-note">Graph readings: measured from the figure's pixels (gridlines at 33.5 px per unit) and rounded to one decimal; they reproduce the accepted answer exactly.</p>`;
  const c56 = {
    prompt: find + R`$$y = \sin(2x), \qquad y = \sin(x), \qquad 0 \le x \le \frac\pi3$$`,
    a: R`$(\bar x, \bar y) = \Big(\pi - \dfrac{3\sqrt3}{2},\ \dfrac{3\sqrt3}{8}\Big) \approx (0.5435,\ 0.6495)$`,
    w: R`<p>On $[0, \frac\pi3]$, $\sin 2x \ge \sin x$ (they meet at $0$ and where $2\cos x = 1$, $x = \frac\pi3$). Top $\sin 2x$, bottom $\sin x$.</p>
      <p>$A = \int_0^{\pi/3}(\sin 2x - \sin x)\,dx = \Big[-\frac{\cos 2x}2 + \cos x\Big]_0^{\pi/3} = \Big(\frac14 + \frac12\Big) - \Big(-\frac12 + 1\Big) = \frac14$.</p>
      <p>$\bar x = \frac1A\int_0^{\pi/3}x(\sin 2x - \sin x)\,dx$. Parts: $\int x\sin 2x = -\frac x2\cos 2x + \frac14\sin 2x$, $\int x\sin x = -x\cos x + \sin x$. On $[0, \frac\pi3]$:
      $\big(\frac\pi{12} + \frac{\sqrt3}8\big) - \big(-\frac\pi6 + \frac{\sqrt3}2\big) = \frac\pi4 - \frac{3\sqrt3}{8}$. Times $4$: $\bar x = \pi - \frac{3\sqrt3}{2}$.</p>
      <p>$\bar y = \frac1A\int_0^{\pi/3}\frac12(\sin^2 2x - \sin^2 x)\,dx$. With half-angles: $\sin^2 2x - \sin^2 x = \frac12(\cos 2x - \cos 4x)$, so
      $\frac14\Big[\frac{\sin 2x}{2} - \frac{\sin 4x}{4}\Big]_0^{\pi/3} = \frac14\Big(\frac{\sqrt3}{4} + \frac{\sqrt3}{8}\Big) = \frac{3\sqrt3}{32}$. Times $4$: $\bar y = \frac{3\sqrt3}{8}$.</p>` };
  window.HW = {
    id: "mat231-hw-8-3", sec: "8.3", title: "Centroids (Physics and Engineering)", deck: null, quiz: null,
    intro: R`Region between $y = f(x)$ (top) and $y = g(x)$ (bottom) on $[a, b]$, area $A = \int_a^b(f - g)\,dx$:
      $$\bar x = \frac1A\int_a^b x\,\big[f(x) - g(x)\big]\,dx, \qquad \bar y = \frac1A\int_a^b\frac12\Big[f(x)^2 - g(x)^2\Big]\,dx.$$
      Symmetry first: a region symmetric about $x = c$ has $\bar x = c$. Sanity check: the centroid must sit inside the region's "bulk".`,
    problems: [
      { n: 1, tags: ["centroid", "symmetry", "parabola"], src: ["p1_.png"], fig: [{ img: "img/p1_fig.png", alt: "Region under y = 9 − x² above the x-axis, −3 ≤ x ≤ 3" }],
        prompt: R`Visually estimate the location of the centroid of the region shown. Then find the exact coordinates of the centroid. $$y = 9 - x^2, \qquad y = 0$$`,
        a: R`$(\bar x, \bar y) = \Big(0,\ \dfrac{18}{5}\Big)$`,
        w: R`<p>Symmetric about the $y$-axis, so $\bar x = 0$. $A = \int_{-3}^3(9 - x^2)\,dx = 54 - 18 = 36$.</p>
          <p>$$\bar y = \frac1{36}\int_{-3}^3\frac12(9 - x^2)^2\,dx = \frac1{36}\int_0^3(81 - 18x^2 + x^4)\,dx = \frac{1}{36}\Big(243 - 162 + \frac{243}{5}\Big) = \frac{1}{36}\cdot\frac{648}{5} = \frac{18}{5}.$$</p>
          <p class="src-note">WebAssign shows this one as [0 / 0 Points] (practice); the answer has its green check.</p>` },
      { n: 2, tags: ["centroid", "triangle", "sketch-region"], src: ["p2_.png"], fig: [{ img: "img/p2_fig.png", alt: "Four sketches of the triangle under y = 2x on [0, 1] with a candidate centroid dot, numbered 1–4", wide: true }],
        prompt: R`$$y = 2x, \qquad y = 0, \qquad x = 1$$`,
        parts: [
          { l: "sketch", q: pick, opts: G, key: 2,
            w: R`<p>The centroid of a triangle is the average of its vertices $(0,0)$, $(1,0)$, $(1,2)$: $\big(\frac23, \frac23\big)$ — inside, toward the tall side. Graph 3. (Graph 1's dot is too far left and low, graph 2's is on the edge, graph 4's is on the edge $x = 1$.)</p>` },
          { l: "exact", q: "Find the exact coordinates of the centroid.", a: R`$(\bar x, \bar y) = \Big(\dfrac23,\ \dfrac23\Big)$`,
            w: R`<p>$A = 1$. $\;\bar x = \int_0^1 x\cdot2x\,dx = \frac23$. $\;\bar y = \int_0^1\frac12(2x)^2dx = \frac23$.</p>` },
        ] },
      { n: 3, tags: ["centroid", "exponential", "integration-by-parts", "sketch-region"], src: ["p3_.png"], fig: [{ img: "img/p3_fig.png", alt: "Four sketches of regions involving y = eˣ with a candidate centroid dot, numbered 1–4", wide: true }],
        prompt: R`$$y = e^x, \qquad y = 0, \qquad x = 0, \qquad x = 3$$`,
        parts: [
          { l: "sketch", q: pick, opts: G, key: 1,
            w: R`<p>The region is <em>under</em> $e^x$ from 0 to 3 (graphs 1 and 2; 3 and 4 shade the region above the curve). Most of the area is near $x = 3$, so $\bar x \approx 2.2$, and $\bar y \approx 5.3$ — inside the region, not on the curve. Graph 2.</p>` },
          { l: "exact", q: "Find the exact coordinates of the centroid.", a: R`$(\bar x, \bar y) = \Big(\dfrac{2e^3 + 1}{e^3 - 1},\ \dfrac{e^3 + 1}{4}\Big) \approx (2.157,\ 5.271)$`,
            w: R`<p>$A = \int_0^3e^x\,dx = e^3 - 1$.</p>
              <p>$\int_0^3xe^x\,dx = \big[e^x(x - 1)\big]_0^3 = 2e^3 + 1$ (parts), so $\bar x = \frac{2e^3 + 1}{e^3 - 1}$.</p>
              <p>$\int_0^3\frac12e^{2x}\,dx = \frac{e^6 - 1}{4} = \frac{(e^3 - 1)(e^3 + 1)}{4}$, so $\bar y = \frac{e^3 + 1}{4}$.</p>` },
        ] },
      { n: 4, tags: ["centroid", "parabola"], src: ["p4_.png"], fig: [{ img: "img/p4_fig.png", alt: "Region under y = x²/5 from x = 0 to x = 2" }],
        prompt: R`Visually estimate the location of the centroid of the region shown. Then find the exact coordinates of the centroid. (Region under $y = \frac15x^2$, $0 \le x \le 2$.)`,
        a: R`$(\bar x, \bar y) = \Big(\dfrac32,\ \dfrac{6}{25}\Big)$`,
        w: R`<p>$A = \int_0^2\frac{x^2}{5}\,dx = \frac{8}{15}$.</p>
          <p>$\bar x = \frac{15}{8}\int_0^2\frac{x^3}{5}\,dx = \frac{15}{8}\cdot\frac{16}{20} = \frac32$. $\;\bar y = \frac{15}{8}\int_0^2\frac12\cdot\frac{x^4}{25}\,dx = \frac{15}{8}\cdot\frac{32}{250} = \frac{6}{25}$.</p>` },
      Object.assign({ n: 5, tags: ["centroid", "trig", "integration-by-parts", "half-angle", "duplicate"], src: ["p5_.png"] }, c56),
      Object.assign({ n: 6, tags: ["centroid", "trig", "integration-by-parts", "half-angle", "duplicate"], src: ["p6_.png"] }, c56,
        { w: c56.w + `<p class="src-note">Same problem as #5: the class's assignment lists it twice (#5 worth 1 point, #6 worth 3).</p>` }),
      { n: 7, tags: ["centroid", "integrate-wrt-y", "polynomial", "split-integral"], src: ["p7_.png"],
        prompt: R`Find the centroid of the region bounded by the given curves. $$y = x^3, \qquad x + y = 10, \qquad y = 0$$`,
        a: R`$(\bar x, \bar y) = \Big(\dfrac{584}{135},\ \dfrac{496}{189}\Big) \approx (4.326,\ 2.624)$`,
        w: R`<p>$x^3 = 10 - x$ at $x = 2$ (point $(2, 8)$). The top boundary changes there, so either split at $x = 2$ or slice horizontally: for $0 \le y \le 8$, $x$ runs from $y^{1/3}$ to $10 - y$.</p>
          <p>$A = \int_0^8(10 - y - y^{1/3})\,dy = 80 - 32 - 12 = 36$.</p>
          <p>$\bar x$ (vertical strips): $\int_0^2x\cdot x^3dx + \int_2^{10}x(10 - x)\,dx = \frac{32}5 + \Big[5x^2 - \frac{x^3}3\Big]_2^{10} = \frac{32}{5} + \frac{500}{3} - \frac{52}{3} = \frac{32}{5} + \frac{448}{3} = \frac{2336}{15}$. $\;\bar x = \frac{2336}{15\cdot36} = \frac{584}{135}$.</p>
          <p>$\bar y$ (vertical strips, $\frac12 f^2$): $\int_0^2\frac{x^6}{2}dx + \int_2^{10}\frac{(10 - x)^2}{2}dx = \frac{64}{7} + \frac{512}{6} = \frac{64}{7} + \frac{256}{3} = \frac{1984}{21}$. $\;\bar y = \frac{1984}{21\cdot36} = \frac{496}{189}$.</p>` },
      { n: 8, tags: ["centroid", "simpsons-rule", "approximate-integration", "graph-reading"], src: ["p8_.png"], fig: [{ img: "img/p8_fig.png", alt: "Region under a curve on [0, 8] with a hump near x = 2 and a peak of 4 at x = 6" }],
        prompt: R`Use Simpson's Rule to estimate the centroid of the region shown. (Round your answer to two decimal places.)`,
        a: R`$(\bar x, \bar y) \approx (4.39,\ 1.45)$`,
        w: R`<p>$\Delta x = 1$, $n = 8$. Readings $f(0..8) = 0,\ 2.0,\ 2.6,\ 2.3,\ 2.2,\ 3.3,\ 4.0,\ 3.2,\ 0$. Simpson weights $1, 4, 2, 4, 2, 4, 2, 4, 1$, times $\frac13$.</p>
          <p>$A \approx \frac13\big[4(2.0 + 2.3 + 3.3 + 3.2) + 2(2.6 + 2.2 + 4.0)\big] = \frac13(43.2 + 17.6) = 20.27$.</p>
          <p>$\int xf \approx \frac13\big[4(2.0 + 6.9 + 16.5 + 22.4) + 2(5.2 + 8.8 + 24)\big] = \frac13(191.2 + 76) = 89.07$, so $\bar x \approx \frac{89.07}{20.27} = 4.39$.</p>
          <p>$\int\frac12f^2 \approx \frac13\cdot\frac12\big[4(4 + 5.29 + 10.89 + 10.24) + 2(6.76 + 4.84 + 16)\big] = \frac16(121.68 + 55.2) = 29.48$, so $\bar y \approx \frac{29.48}{20.27} = 1.45$.</p>${READ}` },
      { n: 9, tags: ["centroid", "polynomial", "intersection-points"], src: ["p9_.png"],
        prompt: R`Find the centroid of the region bounded by the curves $y = x^3 - x$ and $y = x^2 - 1$. Sketch the region and plot the centroid to see if your answer is reasonable.`,
        a: R`$(\bar x, \bar y) = \Big(-\dfrac15,\ -\dfrac{12}{35}\Big)$`,
        w: R`<p>Intersections: $x^3 - x = x^2 - 1 \Rightarrow (x - 1)(x^2 - 1) = 0 \Rightarrow (x-1)^2(x+1) = 0$, so $x = -1, 1$ (tangent at $x = 1$). At $x = 0$: $0 > -1$, so the cubic is on top.</p>
          <p>$A = \int_{-1}^1(x^3 - x^2 - x + 1)\,dx = -\frac23 + 2 = \frac43$ (odd terms vanish).</p>
          <p>$\bar x = \frac34\int_{-1}^1(x^4 - x^3 - x^2 + x)\,dx = \frac34\Big(\frac25 - \frac23\Big) = -\frac15$.</p>
          <p>$\bar y = \frac34\int_{-1}^1\frac12\big[(x^3 - x)^2 - (x^2 - 1)^2\big]dx$. Expand: $(x^6 - 2x^4 + x^2) - (x^4 - 2x^2 + 1) = x^6 - 3x^4 + 3x^2 - 1$; over $[-1,1]$: $\frac27 - \frac65 + 2 - 2 = -\frac{32}{35}$. So $\bar y = \frac34\cdot\frac12\cdot\big(-\frac{32}{35}\big) = -\frac{12}{35}$.</p>
          <p>Reasonable: the region lies below the $x$-axis and leans left (it is wide near $x = -0.3$ and pinches to a point at $x = 1$).</p>` },
    ],
  };
})();
