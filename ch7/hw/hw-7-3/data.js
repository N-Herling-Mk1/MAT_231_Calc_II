/* Homework 7.3 — Trigonometric Substitution (WebAssign, transcribed from the screenshots in img/).
 * Schema: see the header of assets/js/hw-engine.js. Answers match the graded submissions in the screenshots;
 * img/pN_fig.png are clean copies of the option figures (numbered 1–4 or labeled A–D; selection and feedback removed). */
(function () {
  const R = String.raw;
  const T = ["Triangle 1", "Triangle 2", "Triangle 3", "Triangle 4"];
  const CH = ["Choice A", "Choice B", "Choice C", "Choice D"];
  const FIGS = ["Figure A", "Figure B", "Figure C", "Figure D"];
  const ev = R`Evaluate the integral.`;
  const evC = R`Evaluate the integral. (Remember the constant of integration.)`;
  const evAbs = R`Evaluate the integral. (Remember to use absolute values where appropriate. Remember the constant of integration.)`;
  const tri = R`Sketch and label the associated right triangle.`;
  window.HW = {
    id: "mat231-hw-7-3", sec: "7.3", title: "Trigonometric Substitution", deck: null, quiz: null,
    intro: R`$\sqrt{a^2 - x^2}$: $x = a\sin\theta$, $-\frac\pi2 \le \theta \le \frac\pi2$, $\sqrt{a^2 - x^2} = a\cos\theta$.<br>$\sqrt{a^2 + x^2}$: $x = a\tan\theta$, $-\frac\pi2 < \theta < \frac\pi2$, $\sqrt{a^2 + x^2} = a\sec\theta$.<br>$\sqrt{x^2 - a^2}$: $x = a\sec\theta$, $0 \le \theta < \frac\pi2$ or $\pi \le \theta < \frac{3\pi}2$, $\sqrt{x^2 - a^2} = a\tan\theta$.<br>To get back to $x$, draw the triangle from the substitution (e.g. $\sin\theta = \frac xa$: opposite $x$, hypotenuse $a$) and read the other trig functions off it. On a definite integral, change the limits to $\theta$ instead.`,
    problems: [
      { n: 1, tags: ["trig-substitution", "tangent-sub", "reference-triangle"], src: ["p1_.png"], fig: [{ img: "img/p1_fig.png", alt: "Four labeled right triangles, numbered 1–4 (left to right, then the bottom row)", wide: true }],
        prompt: R`Evaluate the integral using the indicated trigonometric substitution. (Use $C$ for the constant of integration.) $$\int\frac{x^3}{\sqrt{x^2 + 9}}\,dx, \qquad x = 3\tan(\theta)$$`,
        parts: [
          { l: "F", q: "Antiderivative", a: R`$\dfrac13(x^2 + 9)^{3/2} - 9(x^2 + 9)^{1/2} + C$`,
            w: R`<p>$dx = 3\sec^2\theta\,d\theta$, $\sqrt{x^2 + 9} = 3\sec\theta$:
              $$\int\frac{27\tan^3\theta}{3\sec\theta}\,3\sec^2\theta\,d\theta = 27\int\tan^3\theta\sec\theta\,d\theta = 27\int(\sec^2\theta - 1)\sec\theta\tan\theta\,d\theta = 27\Big(\frac{\sec^3\theta}{3} - \sec\theta\Big).$$</p>
              <p>$\sec\theta = \frac{\sqrt{x^2+9}}{3}$: $\;27\cdot\frac{(x^2+9)^{3/2}}{81} - 27\cdot\frac{\sqrt{x^2+9}}{3} = \frac13(x^2+9)^{3/2} - 9\sqrt{x^2+9}$.</p>
              <p>(Quicker without trig: $u = x^2 + 9$, $x^2 = u - 9$, $x\,dx = \frac12du$.)</p>` },
          { l: "triangle", q: tri + " (numbered badges, left to right, then the bottom row)", opts: T, key: 1,
            w: R`<p>$\tan\theta = \frac x3$: opposite $x$, adjacent $3$, hypotenuse $\sqrt{x^2 + 9}$. Triangle 2.</p>` },
        ] },
      { n: 2, tags: ["trig-substitution", "secant-sub", "reference-triangle", "inverse-trig"], src: ["p2_.png"], fig: [{ img: "img/p2_fig.png", alt: "Choices A–D: four labeled right triangles", wide: true }],
        prompt: R`Evaluate the integral using the indicated trigonometric substitution. (Remember the constant of integration.) $$\int\frac{\sqrt{x^2 - 49}}{x}\,dx, \qquad x = 7\sec(\theta)$$`,
        parts: [
          { l: "F", q: "Antiderivative", a: R`$\sqrt{x^2 - 49} - 7\,\text{arcsec}\Big(\dfrac x7\Big) + C$`,
            w: R`<p>$dx = 7\sec\theta\tan\theta\,d\theta$, $\sqrt{x^2 - 49} = 7\tan\theta$:
              $$\int\frac{7\tan\theta}{7\sec\theta}\,7\sec\theta\tan\theta\,d\theta = 7\int\tan^2\theta\,d\theta = 7\int(\sec^2\theta - 1)\,d\theta = 7\tan\theta - 7\theta.$$</p>
              <p>$7\tan\theta = \sqrt{x^2 - 49}$, $\theta = \text{arcsec}\frac x7$.</p>` },
          { l: "triangle", q: tri, opts: CH, key: 3,
            w: R`<p>$\sec\theta = \frac x7$: hypotenuse $x$, adjacent $7$, opposite $\sqrt{x^2 - 49}$. Choice D.</p>` },
        ] },
      { n: 3, tags: ["trig-substitution", "sine-sub", "setup"], src: ["p3_.png"],
        prompt: R`Consider the following function. $$\int\frac{x^3}{\sqrt{36 - x^2}}\,dx$$`,
        parts: [
          { l: "a", q: "Determine an appropriate trigonometric substitution.",
            opts: [
              R`Use $x = 6\sin(\theta)$, where $-\frac\pi2 \le \theta \le \frac\pi2$, since the integrand contains the expression $\sqrt{6^2 - x^2}$.`,
              R`Use $x = 6\tan(\theta)$, where $-\frac\pi2 < \theta < \frac\pi2$, since the integrand contains the expression $\sqrt{6^2 - x^2}$.`,
              R`Use $x = 6\sec(\theta)$, where $0 \le \theta < \frac\pi2$ or $\pi \le \theta < \frac{3\pi}2$, since the integrand contains the expression $\sqrt{6^2 - x^2}$.`,
            ], key: 0,
            w: R`<p>$\sqrt{a^2 - x^2}$ with $a = 6$ → $x = 6\sin\theta$. (WebAssign prints the same radical in all three options; the substitution is what differs.)</p>` },
          { l: "b", q: R`Apply the substitution to transform the integral into a trigonometric integral. Do not evaluate the integral. $\displaystyle\int\frac{x^3}{\sqrt{36 - x^2}}\,dx = \int\big(\ \square\ \big)\,d\theta$`, a: R`$6^3\sin^3\theta$`,
            w: R`<p>$x = 6\sin\theta$, $dx = 6\cos\theta\,d\theta$, $\sqrt{36 - x^2} = 6\cos\theta$:
              $$\frac{216\sin^3\theta}{6\cos\theta}\cdot 6\cos\theta\,d\theta = 216\sin^3\theta\,d\theta.$$</p>` },
        ] },
      { n: 4, tags: ["trig-substitution", "secant-sub", "reference-triangle"], src: ["p4_.png"],
        prompt: R`Evaluate the integral using the indicated trigonometric substitution. (Remember the constant of integration.) $$\int\frac{dx}{x^2\sqrt{x^2 - 9}}, \qquad x = 3\sec(\theta)$$`,
        a: R`$\dfrac19\cdot\dfrac{\sqrt{x^2 - 9}}{x} + C$`,
        w: R`<p>$dx = 3\sec\theta\tan\theta\,d\theta$, $\sqrt{x^2 - 9} = 3\tan\theta$:
          $$\int\frac{3\sec\theta\tan\theta\,d\theta}{9\sec^2\theta\cdot 3\tan\theta} = \frac19\int\cos\theta\,d\theta = \frac19\sin\theta + C.$$</p>
          <p>Triangle: hypotenuse $x$, adjacent 3, opposite $\sqrt{x^2 - 9}$, so $\sin\theta = \frac{\sqrt{x^2-9}}{x}$.</p>` },
      { n: 5, tags: ["trig-substitution", "tangent-sub", "secant-integral", "logarithm"], src: ["p5_.png"],
        prompt: evC + R`$$\int\frac{dx}{\sqrt{x^2 + 4}}$$`,
        a: R`$\ln\big(\sqrt{x^2 + 4} + x\big) + C$`,
        w: R`<p>$x = 2\tan\theta$, $dx = 2\sec^2\theta\,d\theta$, $\sqrt{x^2+4} = 2\sec\theta$:
          $$\int\frac{2\sec^2\theta}{2\sec\theta}\,d\theta = \int\sec\theta\,d\theta = \ln|\sec\theta + \tan\theta| = \ln\Big|\frac{\sqrt{x^2+4} + x}{2}\Big|.$$</p>
          <p>$\ln\frac{\cdot}{2} = \ln(\cdot) - \ln 2$ and $-\ln 2$ goes into $C$. The argument is always positive, so no absolute value is needed.</p>` },
      { n: 6, tags: ["trig-substitution", "sine-sub", "half-angle", "inverse-trig"], src: ["p6_.png"],
        prompt: evC + R`$$\int\frac{x^2}{\sqrt{25 - x^2}}\,dx$$`,
        a: R`$\dfrac{25}{2}\Big(\arcsin\Big(\dfrac x5\Big) - \dfrac1{25}x\sqrt{25 - x^2}\Big) + C$`,
        w: R`<p>$x = 5\sin\theta$, $dx = 5\cos\theta\,d\theta$, $\sqrt{25 - x^2} = 5\cos\theta$:
          $$\int\frac{25\sin^2\theta}{5\cos\theta}\,5\cos\theta\,d\theta = 25\int\sin^2\theta\,d\theta = \frac{25}{2}\big(\theta - \sin\theta\cos\theta\big).$$</p>
          <p>$\sin\theta = \frac x5$, $\cos\theta = \frac{\sqrt{25 - x^2}}{5}$, so $\sin\theta\cos\theta = \frac{x\sqrt{25 - x^2}}{25}$.</p>` },
      { n: 7, tags: ["trig-substitution", "sine-sub", "half-angle", "inverse-trig"], src: ["p7_.png"],
        prompt: evC + R`$$\int\sqrt{1 - 64x^2}\,dx$$`,
        a: R`$\dfrac1{16}\arcsin(8x) + \dfrac x2\sqrt{1 - 64x^2} + C$`,
        w: R`<p>$8x = \sin\theta$, $dx = \frac18\cos\theta\,d\theta$, $\sqrt{1 - 64x^2} = \cos\theta$:
          $$\frac18\int\cos^2\theta\,d\theta = \frac1{16}\big(\theta + \sin\theta\cos\theta\big) + C.$$</p>
          <p>$\theta = \arcsin 8x$, $\sin\theta\cos\theta = 8x\sqrt{1 - 64x^2}$, so the second term is $\frac{8x}{16}\sqrt{1 - 64x^2} = \frac x2\sqrt{1 - 64x^2}$.</p>` },
      { n: 8, tags: ["trig-substitution", "tangent-sub", "definite-integral", "parameter"], src: ["p8_.png"],
        prompt: ev + R`$$7\int_0^a\frac{dx}{(a^2 + x^2)^{3/2}}, \qquad a > 0$$`,
        a: R`$\dfrac{7}{a^2}\cdot\dfrac{\sqrt2}{2}$`,
        w: R`<p>$x = a\tan\theta$, $dx = a\sec^2\theta\,d\theta$, $(a^2 + x^2)^{3/2} = a^3\sec^3\theta$; limits $\theta = 0 \to \frac\pi4$:
          $$7\int_0^{\pi/4}\frac{a\sec^2\theta}{a^3\sec^3\theta}\,d\theta = \frac{7}{a^2}\int_0^{\pi/4}\cos\theta\,d\theta = \frac7{a^2}\sin\frac\pi4 = \frac{7}{a^2}\cdot\frac{\sqrt2}{2}.$$</p>` },
      { n: 9, tags: ["trig-substitution", "secant-sub", "definite-integral"], src: ["p9_.png"],
        prompt: ev + R`$$\int_2^3\frac{dx}{(x^2 - 1)^{3/2}}$$`,
        a: R`$\dfrac{2\sqrt3}{3} - \dfrac34\sqrt2 \approx 0.0940$`,
        w: R`<p>$x = \sec\theta$, $dx = \sec\theta\tan\theta\,d\theta$, $(x^2 - 1)^{3/2} = \tan^3\theta$:
          $$\int\frac{\sec\theta\tan\theta}{\tan^3\theta}\,d\theta = \int\frac{\sec\theta}{\tan^2\theta}\,d\theta = \int\frac{\cos\theta}{\sin^2\theta}\,d\theta = -\frac{1}{\sin\theta} = -\frac{x}{\sqrt{x^2 - 1}}.$$</p>
          <p>$\Big[-\frac{x}{\sqrt{x^2-1}}\Big]_2^3 = -\frac{3}{\sqrt8} + \frac{2}{\sqrt3} = \frac{2\sqrt3}{3} - \frac{3\sqrt2}{4}$.</p>` },
      { n: 10, tags: ["trig-substitution", "tangent-sub", "secant-integral", "definite-integral", "change-limits"], src: ["p10_.png"],
        prompt: R`Consider the following. $$\int_0^5\frac{dt}{\sqrt{25 + t^2}}$$ Let $t = 5\tan(\theta)$ and determine the following.`,
        parts: [
          { l: "dt", q: R`$dt = \big(\ \square\ \big)\,d\theta$`, a: R`$5\sec^2\theta$` },
          { l: "θ₀", q: R`$t = 0 \to \theta =$`, a: R`$0$` },
          { l: "θ₁", q: R`$t = 5 \to \theta =$`, a: R`$\dfrac\pi4$` },
          { l: "value", q: "Evaluate the integral.", a: R`$\ln\big(\sqrt2 + 1\big) \approx 0.8814$`,
            w: R`<p>$\sqrt{25 + t^2} = 5\sec\theta$:
              $$\int_0^{\pi/4}\frac{5\sec^2\theta}{5\sec\theta}\,d\theta = \int_0^{\pi/4}\sec\theta\,d\theta = \big[\ln|\sec\theta + \tan\theta|\big]_0^{\pi/4} = \ln(\sqrt2 + 1) - \ln 1.$$</p>` },
        ] },
      { n: 11, tags: ["trig-substitution", "secant-sub", "half-angle", "inverse-trig"], src: ["p11_.png"],
        prompt: evC + R`$$\int\frac{\sqrt{x^2 - 16}}{x^3}\,dx$$`,
        a: R`$\dfrac18\Big(\text{arcsec}\Big(\dfrac x4\Big) - \dfrac{4\sqrt{x^2 - 16}}{x^2}\Big) + C$`,
        w: R`<p>$x = 4\sec\theta$, $dx = 4\sec\theta\tan\theta\,d\theta$, $\sqrt{x^2 - 16} = 4\tan\theta$:
          $$\int\frac{4\tan\theta}{64\sec^3\theta}\,4\sec\theta\tan\theta\,d\theta = \frac14\int\frac{\tan^2\theta}{\sec^2\theta}\,d\theta = \frac14\int\sin^2\theta\,d\theta = \frac18\big(\theta - \sin\theta\cos\theta\big).$$</p>
          <p>Triangle: hypotenuse $x$, adjacent 4, opposite $\sqrt{x^2 - 16}$: $\sin\theta\cos\theta = \frac{\sqrt{x^2-16}}{x}\cdot\frac4x$.</p>` },
      { n: 12, tags: ["trig-substitution", "sine-sub", "double-angle", "half-angle", "definite-integral", "parameter"], src: ["p12_.png"],
        prompt: ev + R`$$\int_0^a 5x^2\sqrt{a^2 - x^2}\,dx$$`,
        a: R`$\dfrac{5a^4\pi}{16}$`,
        w: R`<p>$x = a\sin\theta$, $\theta = 0 \to \frac\pi2$:
          $$5\int_0^{\pi/2}a^2\sin^2\theta\cdot a\cos\theta\cdot a\cos\theta\,d\theta = 5a^4\int_0^{\pi/2}\sin^2\theta\cos^2\theta\,d\theta.$$</p>
          <p>$\sin^2\theta\cos^2\theta = \frac18(1 - \cos 4\theta)$, whose integral over $[0, \frac\pi2]$ is $\frac\pi{16}$ (same as 7.2 #4). Total $\frac{5\pi a^4}{16}$.</p>` },
      { n: 13, tags: ["trig-substitution", "tangent-sub", "logarithm", "absolute-value"], src: ["p13_.png"],
        prompt: evAbs + R`$$\int\frac{\sqrt{64 + x^2}}{x}\,dx$$`,
        a: R`$8\ln\Big|\dfrac{\sqrt{64 + x^2} - 8}{x}\Big| + \sqrt{64 + x^2} + C$`,
        w: R`<p>$x = 8\tan\theta$, $dx = 8\sec^2\theta\,d\theta$, $\sqrt{64 + x^2} = 8\sec\theta$:
          $$\int\frac{8\sec\theta}{8\tan\theta}\,8\sec^2\theta\,d\theta = 8\int\frac{\sec^3\theta}{\tan\theta}\,d\theta = 8\int\frac{\sec\theta(1 + \tan^2\theta)}{\tan\theta}\,d\theta = 8\int(\csc\theta + \sec\theta\tan\theta)\,d\theta.$$</p>
          <p>$= 8\ln|\csc\theta - \cot\theta| + 8\sec\theta$. With $\csc\theta = \frac{\sqrt{64+x^2}}{x}$, $\cot\theta = \frac8x$, $8\sec\theta = \sqrt{64 + x^2}$.</p>` },
      { n: 14, tags: ["trig-substitution", "sine-sub", "half-angle", "definite-integral"], src: ["p14_.png"],
        prompt: ev + R`$$\int_0^{0.4}\frac{x^2}{\sqrt{4 - 25x^2}}\,dx$$`,
        a: R`$\dfrac{\pi}{125}$`,
        w: R`<p>$5x = 2\sin\theta$, $x = \frac25\sin\theta$, $dx = \frac25\cos\theta\,d\theta$, $\sqrt{4 - 25x^2} = 2\cos\theta$. At $x = 0.4$: $\sin\theta = 1$, $\theta = \frac\pi2$.
          $$\int_0^{\pi/2}\frac{\frac4{25}\sin^2\theta}{2\cos\theta}\cdot\frac25\cos\theta\,d\theta = \frac{4}{125}\int_0^{\pi/2}\sin^2\theta\,d\theta = \frac{4}{125}\cdot\frac\pi4 = \frac\pi{125}.$$</p>` },
      { n: 15, tags: ["trig-substitution", "substitution", "sine-sub", "inverse-trig"], src: ["p15_.png"],
        prompt: evC + R`$$\int 5x\sqrt{1 - x^4}\,dx$$`,
        a: R`$\dfrac54\Big(\arcsin(x^2) + x^2\sqrt{1 - x^4}\Big) + C$`,
        w: R`<p>$u = x^2$, $du = 2x\,dx$: $\;\frac52\int\sqrt{1 - u^2}\,du$.</p>
          <p>$u = \sin\theta$: $\int\sqrt{1-u^2}\,du = \frac12(\theta + \sin\theta\cos\theta) = \frac12\big(\arcsin u + u\sqrt{1 - u^2}\big)$.</p>
          <p>$\frac52\cdot\frac12 = \frac54$, and $u = x^2$.</p>` },
      { n: 16, tags: ["trig-substitution", "secant-sub", "average-value", "definite-integral"], src: ["p16_.png"],
        prompt: R`Find the average value of $f(x) = \dfrac{\sqrt{x^2 - 1}}{x}$, $1 \le x \le 9$.`,
        a: R`$\dfrac18\big(\sqrt{80} - \text{arcsec}(9)\big) \approx 0.9356$`,
        w: R`<p>$f_{\text{avg}} = \frac1{9 - 1}\int_1^9\frac{\sqrt{x^2-1}}{x}\,dx$.</p>
          <p>$x = \sec\theta$: $\displaystyle\int\frac{\tan\theta}{\sec\theta}\sec\theta\tan\theta\,d\theta = \int\tan^2\theta\,d\theta = \tan\theta - \theta = \sqrt{x^2 - 1} - \text{arcsec}\,x$.</p>
          <p>$\big[\sqrt{x^2-1} - \text{arcsec}\,x\big]_1^9 = \sqrt{80} - \text{arcsec}\,9 - 0$. Divide by 8.</p>` },
      { n: 17, tags: ["trig-substitution", "secant-sub", "odd-power", "graph-check"], src: ["p17_.png"], fig: [{ img: "img/p17_fig.png", alt: "Figures A–D: plots of f = 1/(x⁴√(x²−2)) and an antiderivative F on −5 ≤ x ≤ 5", wide: true }],
        prompt: evC + R`$$\int\frac{dx}{x^4\sqrt{x^2 - 2}}$$`,
        parts: [
          { l: "F", q: "Antiderivative", a: R`$\dfrac14\Big(\dfrac{\sqrt{x^2 - 2}}{x} - \dfrac13\,\dfrac{\sqrt{(x^2 - 2)^3}}{x^3}\Big) + C$`,
            w: R`<p>$x = \sqrt2\sec\theta$, $dx = \sqrt2\sec\theta\tan\theta\,d\theta$, $\sqrt{x^2-2} = \sqrt2\tan\theta$:
              $$\int\frac{\sqrt2\sec\theta\tan\theta}{4\sec^4\theta\cdot\sqrt2\tan\theta}\,d\theta = \frac14\int\cos^3\theta\,d\theta = \frac14\Big(\sin\theta - \frac{\sin^3\theta}{3}\Big).$$</p>
              <p>$\sin\theta = \frac{\sqrt{x^2 - 2}}{x}$ (hypotenuse $x$, adjacent $\sqrt2$).</p>` },
          { l: "graph", q: R`Graph the integrand $f$ and its indefinite integral $F$ on the same screen (taking $C = 0$) and check that your answer is reasonable. (Select the correct figure.)`, opts: FIGS, key: 1,
            w: R`<p>$f > 0$ on its whole domain $|x| > \sqrt2$ and blows up at $x = \pm\sqrt2$: the blue curve must be above the axis on both sides. In A, C and D it dips below on at least one side; only B has it positive on both.</p>
              <p>$F$ is odd: $F \to 0$ as $x \to \sqrt2^+$ and $F \to \frac14(1 - \frac13) = \frac16 \approx 0.17$ as $x \to \infty$; mirror image ($-\frac16$) on the left. Figure B.</p>
              <p class="src-note">The screenshot cuts off before the grade mark on this part; the choice is checked by hand.</p>` },
        ] },
      { n: 18, tags: ["trig-substitution", "tangent-sub", "volume", "disk-method", "half-angle", "definite-integral"], src: ["p18_.png"],
        prompt: R`Find the volume of the solid obtained by rotating about the $x$-axis the region enclosed by the curves $y = \dfrac{16}{x^2 + 16}$, $y = 0$, $x = 0$, and $x = 4$.`,
        a: R`$\dfrac{\pi^2}{2} + \pi \approx 8.076$`,
        w: R`<p>Disks: $V = \pi\int_0^4\frac{256}{(x^2 + 16)^2}\,dx$.</p>
          <p>$x = 4\tan\theta$, $\theta = 0 \to \frac\pi4$, $(x^2+16)^2 = 256\sec^4\theta$, $dx = 4\sec^2\theta\,d\theta$:
          $$\pi\int_0^{\pi/4}\frac{256\cdot4\sec^2\theta}{256\sec^4\theta}\,d\theta = 4\pi\int_0^{\pi/4}\cos^2\theta\,d\theta = 2\pi\Big[\theta + \frac{\sin 2\theta}{2}\Big]_0^{\pi/4} = 2\pi\Big(\frac\pi4 + \frac12\Big).$$</p>` },
    ],
  };
})();
