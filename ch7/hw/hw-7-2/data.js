/* Homework 7.2 — Trigonometric Integrals (WebAssign, transcribed from the screenshots in img/).
 * Schema: see the header of assets/js/hw-engine.js. Answers match the graded submissions in the screenshots;
 * img/pN_fig.png are clean copies of the option figures (Figure A–D, selection and feedback removed). */
(function () {
  const R = String.raw;
  const FIGS = ["Figure A", "Figure B", "Figure C", "Figure D"];
  const ev = R`Evaluate the integral.`;
  const evC = R`Evaluate the integral. (Remember the constant of integration.)`;
  const evAbs = R`Evaluate the integral. (Remember to use absolute values where appropriate. Remember the constant of integration.)`;
  const graphQ = R`Illustrate, and check that your answer is reasonable, by graphing both the integrand $f$ and its antiderivative $F$ (taking $C = 0$) in the same viewing window. (Select the correct figure.)`;
  window.HW = {
    id: "mat231-hw-7-2", sec: "7.2", title: "Trigonometric Integrals", deck: null, quiz: null,
    intro: R`$\int\sin^m x\cos^n x\,dx$: if a power is <b>odd</b>, peel off one factor of it for the differential and convert the rest with $\sin^2 + \cos^2 = 1$. Both even: half-angle, $\sin^2 x = \frac12(1 - \cos 2x)$, $\cos^2 x = \frac12(1 + \cos 2x)$.<br>$\int\tan^m x\sec^n x\,dx$: $\sec$ power even → save $\sec^2 x$, rest to $\tan$ ($\sec^2 = 1 + \tan^2$), $u = \tan x$. $\tan$ power odd → save $\sec x\tan x$, rest to $\sec$, $u = \sec x$.<br>Products like $\sin A\cos B$: $\sin A\cos B = \frac12[\sin(A - B) + \sin(A + B)]$, $\sin A\sin B = \frac12[\cos(A - B) - \cos(A + B)]$, $\cos A\cos B = \frac12[\cos(A - B) + \cos(A + B)]$.`,
    problems: [
      { n: 1, tags: ["trig-integral", "sin-cos-powers", "odd-power", "substitution"], src: ["p1_.png"],
        prompt: evC + R`$$\int 9\sin^2(x)\cos^3(x)\,dx$$`,
        a: R`$3\sin^3 x - \dfrac95\sin^5 x + C$`,
        w: R`<p>$\cos$ power is odd: $\cos^3 x = (1 - \sin^2 x)\cos x$. With $u = \sin x$, $du = \cos x\,dx$:
          $$9\int u^2(1 - u^2)\,du = 9\Big(\frac{u^3}{3} - \frac{u^5}{5}\Big) = 3\sin^3x - \frac95\sin^5x + C.$$</p>` },
      { n: 2, tags: ["trig-integral", "sin-cos-powers", "odd-power", "substitution", "definite-integral"], src: ["p2_.png"],
        prompt: ev + R`$$\int_0^{\pi/2}\cos^{11}(x)\sin^5(x)\,dx$$`,
        a: R`$\dfrac{1}{336}$`,
        w: R`<p>$\sin$ power is odd: $\sin^5 x = (1 - \cos^2x)^2\sin x$. $u = \cos x$, $du = -\sin x\,dx$, limits $1 \to 0$:
          $$\int_0^1 u^{11}(1 - u^2)^2\,du = \int_0^1(u^{11} - 2u^{13} + u^{15})\,du = \frac1{12} - \frac17 + \frac1{16} = \frac{28 - 48 + 21}{336} = \frac1{336}.$$</p>` },
      { n: 3, tags: ["trig-integral", "half-angle", "even-power", "definite-integral"], src: ["p3_.png"],
        prompt: ev + R`$$\int_0^{\pi/2} 3\cos^2(\theta)\,d\theta$$`,
        a: R`$\dfrac{3\pi}{4}$`,
        w: R`<p>$$3\int_0^{\pi/2}\frac{1 + \cos 2\theta}{2}\,d\theta = \frac32\Big[\theta + \frac{\sin 2\theta}{2}\Big]_0^{\pi/2} = \frac32\cdot\frac\pi2 = \frac{3\pi}{4}.$$</p>` },
      { n: 4, tags: ["trig-integral", "half-angle", "even-power", "double-angle", "definite-integral"], src: ["p4_.png"],
        prompt: ev + R`$$\int_0^{\pi/2}\sin^2(x)\cos^2(x)\,dx$$`,
        a: R`$\dfrac{\pi}{16}$`,
        w: R`<p>$\sin x\cos x = \frac12\sin 2x$, so $\sin^2x\cos^2x = \frac14\sin^2 2x = \frac18(1 - \cos 4x)$:
          $$\frac18\Big[x - \frac{\sin 4x}{4}\Big]_0^{\pi/2} = \frac18\cdot\frac\pi2 = \frac\pi{16}.$$</p>` },
      { n: 5, tags: ["trig-integral", "half-angle", "integration-by-parts", "polynomial"], src: ["p5_.png"],
        prompt: evC + R`$$\int 9t\sin^2(t)\,dt$$`,
        a: R`$\dfrac94t^2 - \dfrac94t\sin(2t) - \dfrac98\cos(2t) + C$`,
        w: R`<p>Half-angle first: $9t\sin^2t = \frac92 t - \frac92 t\cos 2t$.</p>
          <p>$\int t\cos 2t\,dt = \frac t2\sin 2t + \frac14\cos 2t$ (parts, $u = t$). So
          $$\frac94t^2 - \frac92\Big(\frac t2\sin 2t + \frac14\cos 2t\Big) = \frac94t^2 - \frac94t\sin 2t - \frac98\cos 2t + C.$$</p>` },
      { n: 6, tags: ["trig-integral", "sin-cos-powers", "odd-power", "substitution", "graph-check"], src: ["p6_.png"], fig: [{ img: "img/p6_fig.png", alt: "Figures A–D: plots of f = 5 sin⁵x cos³x and an antiderivative F on −3 ≤ x ≤ 3", wide: true }],
        prompt: R`Evaluate the indefinite integral. (Remember the constant of integration.) $$\int 5\sin^5(x)\cos^3(x)\,dx$$`,
        parts: [
          { l: "F", q: "Antiderivative", a: R`$\dfrac56\sin^6x - \dfrac58\sin^8x + C$`,
            w: R`<p>$\cos$ power odd: $\cos^3x = (1 - \sin^2x)\cos x$, $u = \sin x$:
              $$5\int u^5(1 - u^2)\,du = \frac56u^6 - \frac58u^8 + C.$$</p>` },
          { l: "graph", q: graphQ, opts: FIGS, key: 3,
            w: R`<p>$F = \frac56\sin^6x - \frac58\sin^8x = \sin^6 x\big(\frac56 - \frac58\sin^2 x\big) \ge 0$ everywhere, so $F$ never dips below the axis — that rules out A and C.
              $F$ is flat at 0 near $x = 0$ (it starts like $x^6$) and peaks at $\frac{5}{24} \approx 0.21$ where $\sin^2 x = 1$, $x = \pm\frac\pi2$; it returns to 0 at $x = \pm\pi$.
              $F' = f$: $F$ rises where $f > 0$ and falls where $f < 0$. On $0 < x < \frac\pi2$ both $\sin x$ and $\cos x$ are positive, so $f > 0$ there (e.g. $f(0.9) \approx 0.35$); Figure B has $f$ dipping negative on that interval, Figure D has it positive. Figure D.</p>` },
        ] },
      { n: 7, tags: ["trig-integral", "sin-cos-powers", "odd-power", "substitution", "radical"], src: ["p7_.png"],
        prompt: evC + R`$$\int\frac{7\cos^5(\alpha)}{\sqrt{\sin(\alpha)}}\,d\alpha$$`,
        a: R`$7\Big(\dfrac29\sin^{9/2}\alpha - \dfrac45\sin^{5/2}\alpha + 2\sin^{1/2}\alpha\Big) + C$`,
        w: R`<p>$\cos^5\alpha = (1 - \sin^2\alpha)^2\cos\alpha$, $u = \sin\alpha$:
          $$7\int\frac{(1 - u^2)^2}{u^{1/2}}\,du = 7\int\big(u^{-1/2} - 2u^{3/2} + u^{7/2}\big)\,du = 7\Big(2u^{1/2} - \frac45u^{5/2} + \frac29u^{9/2}\Big) + C.$$</p>` },
      { n: 8, tags: ["trig-integral", "double-angle", "logarithm", "absolute-value"], src: ["p8_.png"],
        prompt: evAbs + R`$$\int 9\,\frac{\cos(x) + \sin(2x)}{\sin(x)}\,dx$$`,
        a: R`$9\ln|\sin x| + 18\sin x + C$`,
        w: R`<p>Split, with $\sin 2x = 2\sin x\cos x$:
          $$9\int\Big(\frac{\cos x}{\sin x} + 2\cos x\Big)dx = 9\ln|\sin x| + 18\sin x + C.$$</p>` },
      { n: 9, tags: ["trig-integral", "odd-power", "substitution", "definite-integral"], src: ["p9_.png"],
        prompt: ev + R`$$\int_0^{\pi/2} 20\cos^5(x)\,dx$$`,
        a: R`$\dfrac{32}{3}$`,
        w: R`<p>$\cos^5x = (1 - \sin^2x)^2\cos x$, $u = \sin x$, limits $0 \to 1$:
          $$20\int_0^1(1 - 2u^2 + u^4)\,du = 20\Big(1 - \frac23 + \frac15\Big) = 20\cdot\frac{8}{15} = \frac{32}{3}.$$</p>` },
      { n: 10, tags: ["trig-integral", "tan-sec-powers", "substitution"], src: ["p10_.png"],
        prompt: evC + R`$$\int 4\tan(x)\sec^3(x)\,dx$$`,
        a: R`$\dfrac43\sec^3x + C$`,
        w: R`<p>Save $\sec x\tan x$: $4\int\sec^2x\,(\sec x\tan x\,dx)$, $u = \sec x$:
          $$4\int u^2\,du = \frac43\sec^3x + C.$$</p>` },
      { n: 11, tags: ["trig-integral", "tan-sec-powers", "pythagorean-identity"], src: ["p11_.png"],
        prompt: evC + R`$$\int 3\tan^2(x)\,dx$$`,
        a: R`$3\tan x - 3x + C$`,
        w: R`<p>$\tan^2x = \sec^2x - 1$: $\;3\int(\sec^2x - 1)\,dx = 3\tan x - 3x + C$.</p>` },
      { n: 12, tags: ["trig-integral", "tan-sec-powers", "even-power", "substitution"], src: ["p12_.png"],
        prompt: evC + R`$$\int 16\tan^4(x)\sec^6(x)\,dx$$`,
        a: R`$16\Big(\dfrac{\tan^9x}{9} + \dfrac{2\tan^7x}{7} + \dfrac{\tan^5x}{5}\Big) + C$`,
        w: R`<p>$\sec$ power even: save $\sec^2x$, $\sec^4x = (1 + \tan^2x)^2$, $u = \tan x$:
          $$16\int u^4(1 + u^2)^2\,du = 16\int(u^4 + 2u^6 + u^8)\,du = 16\Big(\frac{u^5}5 + \frac{2u^7}{7} + \frac{u^9}{9}\Big) + C.$$</p>` },
      { n: 13, tags: ["trig-integral", "tan-sec-powers", "odd-power", "substitution"], src: ["p13_.png"],
        prompt: evC + R`$$\int 4\tan^3(x)\sec(x)\,dx$$`,
        a: R`$4\Big(\dfrac{\sec^3x}{3} - \sec x\Big) + C$`,
        w: R`<p>$\tan$ power odd: save $\sec x\tan x$, $\tan^2x = \sec^2x - 1$, $u = \sec x$:
          $$4\int(u^2 - 1)\,du = 4\Big(\frac{u^3}{3} - u\Big) + C.$$</p>` },
      { n: 14, tags: ["trig-integral", "tan-sec-powers", "secant-cubed", "absolute-value", "logarithm"], src: ["p14_.png"],
        prompt: evAbs + R`$$\int 3\tan^2(x)\sec(x)\,dx$$`,
        a: R`$\dfrac32\big(\sec x\tan x - \ln|\sec x + \tan x|\big) + C$`,
        w: R`<p>Even $\tan$, odd $\sec$: neither shortcut applies. Rewrite $\tan^2x\sec x = \sec^3x - \sec x$ and use
          $$\int\sec^3x\,dx = \frac12\big(\sec x\tan x + \ln|\sec x + \tan x|\big), \qquad \int\sec x\,dx = \ln|\sec x + \tan x|.$$</p>
          <p>$3\Big[\frac12\sec x\tan x + \frac12\ln|\sec x + \tan x| - \ln|\sec x + \tan x|\Big] = \frac32\big(\sec x\tan x - \ln|\sec x + \tan x|\big) + C$.</p>
          <p>($\int\sec^3x$ comes from parts with $u = \sec x$, $dv = \sec^2x\,dx$, then solving for the integral.)</p>` },
      { n: 15, tags: ["trig-integral", "tan-sec-powers", "even-power", "substitution"], src: ["p15_.png"],
        prompt: evC + R`$$\int 15\,\frac{\tan^3(\theta)}{\cos^4(\theta)}\,d\theta$$`,
        a: R`$\dfrac{15}{2}\Big(\dfrac{\tan^4\theta}{2} + \dfrac{\tan^6\theta}{3}\Big) + C$`,
        w: R`<p>$\frac{1}{\cos^4\theta} = \sec^4\theta = (1 + \tan^2\theta)\sec^2\theta$, $u = \tan\theta$:
          $$15\int u^3(1 + u^2)\,du = 15\Big(\frac{u^4}{4} + \frac{u^6}{6}\Big) = \frac{15}{2}\Big(\frac{\tan^4\theta}{2} + \frac{\tan^6\theta}{3}\Big) + C.$$</p>` },
      { n: 16, tags: ["trig-integral", "double-angle", "pythagorean-identity"], src: ["p16_.png"],
        prompt: evC + R`$$\int\frac{5\big(1 - \tan^2(x)\big)}{\sec^2(x)}\,dx$$`,
        a: R`$\dfrac52\sin(2x) + C$`,
        w: R`<p>Multiply through by $\cos^2x$: $\dfrac{1 - \tan^2x}{\sec^2x} = \cos^2x - \sin^2x = \cos 2x$.
          $$5\int\cos 2x\,dx = \frac52\sin 2x + C.$$</p>` },
      { n: 17, tags: ["trig-integral", "cot-csc-powers", "pythagorean-identity", "definite-integral"], src: ["p17_.png"],
        prompt: ev + R`$$\int_{\pi/6}^{\pi/2} 7\cot^2(x)\,dx$$`,
        a: R`$7\Big(\sqrt3 - \dfrac\pi3\Big) \approx 4.794$`,
        w: R`<p>$\cot^2x = \csc^2x - 1$:
          $$7\big[-\cot x - x\big]_{\pi/6}^{\pi/2} = 7\Big[\Big(0 - \frac\pi2\Big) - \Big(-\sqrt3 - \frac\pi6\Big)\Big] = 7\Big(\sqrt3 - \frac\pi3\Big).$$</p>` },
      { n: 18, tags: ["trig-integral", "cot-csc-powers", "odd-power", "substitution", "definite-integral"], src: ["p18_.png"],
        prompt: ev + R`$$\int_{\pi/4}^{\pi/2}\cot^5(\phi)\csc^3(\phi)\,d\phi$$`,
        a: R`$\dfrac{22\sqrt2 - 8}{105} \approx 0.2201$`,
        w: R`<p>$\cot$ power odd: save $\csc\phi\cot\phi\,d\phi$ ($= -du$ for $u = \csc\phi$), $\cot^4\phi = (\csc^2\phi - 1)^2$. Limits: $\csc\frac\pi4 = \sqrt2$, $\csc\frac\pi2 = 1$:
          $$-\int_{\sqrt2}^{1}(u^2 - 1)^2u^2\,du = \int_1^{\sqrt2}(u^6 - 2u^4 + u^2)\,du = \Big[\frac{u^7}{7} - \frac{2u^5}{5} + \frac{u^3}{3}\Big]_1^{\sqrt2}.$$</p>
          <p>At $\sqrt2$: $\frac{8\sqrt2}{7} - \frac{8\sqrt2}{5} + \frac{2\sqrt2}{3} = \frac{22\sqrt2}{105}$. At 1: $\frac17 - \frac25 + \frac13 = \frac{8}{105}$. Difference $\frac{22\sqrt2 - 8}{105}$.</p>` },
      { n: 19, tags: ["trig-integral", "product-to-sum"], src: ["p19_.png"],
        prompt: evC + R`$$\int\sin(8x)\cos(5x)\,dx$$`,
        a: R`$\dfrac12\Big(-\dfrac{\cos 3x}{3} - \dfrac{\cos 13x}{13}\Big) + C$`,
        w: R`<p>$\sin 8x\cos 5x = \frac12\big[\sin 3x + \sin 13x\big]$:
          $$\frac12\int(\sin 3x + \sin 13x)\,dx = \frac12\Big(-\frac{\cos 3x}{3} - \frac{\cos 13x}{13}\Big) + C.$$</p>` },
      { n: 20, tags: ["trig-integral", "product-to-sum", "definite-integral"], src: ["p20_.png"],
        prompt: ev + R`$$\int_0^{\pi/2}\cos(9t)\cos(18t)\,dt$$`,
        a: R`$\dfrac{1}{27}$`,
        w: R`<p>$\cos 9t\cos 18t = \frac12\big[\cos 9t + \cos 27t\big]$:
          $$\frac12\Big[\frac{\sin 9t}{9} + \frac{\sin 27t}{27}\Big]_0^{\pi/2} = \frac12\Big(\frac{\sin\frac{9\pi}2}{9} + \frac{\sin\frac{27\pi}{2}}{27}\Big) = \frac12\Big(\frac19 - \frac1{27}\Big) = \frac{1}{27}.$$</p>
          <p>($\sin\frac{9\pi}{2} = \sin\frac\pi2 = 1$, $\sin\frac{27\pi}2 = \sin\frac{3\pi}{2} = -1$.)</p>` },
      { n: 21, tags: ["trig-integral", "product-to-sum", "graph-check"], src: ["p21_.png"], fig: [{ img: "img/p21_fig.png", alt: "Figures A–D: plots of f = 5 sin 3x sin 6x and an antiderivative F on −1.2 ≤ x ≤ 1.2", wide: true }],
        prompt: R`Evaluate the indefinite integral. (Remember the constant of integration.) $$\int 5\sin(3x)\sin(6x)\,dx$$`,
        parts: [
          { l: "F", q: "Antiderivative", a: R`$\dfrac{5}{18}\big(3\sin 3x - \sin 9x\big) + C$`,
            w: R`<p>$\sin 3x\sin 6x = \frac12[\cos 3x - \cos 9x]$:
              $$\frac52\Big(\frac{\sin 3x}{3} - \frac{\sin 9x}{9}\Big) = \frac5{18}(3\sin 3x - \sin 9x) + C.$$</p>` },
          { l: "graph", q: graphQ, opts: FIGS, key: 2,
            w: R`<p>$f = 5\sin 3x\sin 6x$ is even and positive just right of 0 ($f(0.25) \approx 3.4$), so the blue curve must rise from 0 on both sides of the origin — that rules out B and D.
              $F$ is odd with $F(0.5) = \frac5{18}(3\sin 1.5 - \sin 4.5) \approx 1.1 > 0$: positive hump on the right, negative on the left. Figure C.</p>
              <p class="src-note">The screenshot cuts off before the grade mark on this part; the choice is checked by hand.</p>` },
        ] },
      { n: 22, tags: ["trig-integral", "tan-sec-powers", "even-power", "substitution", "definite-integral"], src: ["p22_.png"],
        prompt: ev + R`$$\int_0^{\pi/3} 3\tan^5(x)\sec^4(x)\,dx$$`,
        a: R`$\dfrac{351}{8}$`,
        w: R`<p>Save $\sec^2x$, $\sec^2x = 1 + \tan^2x$, $u = \tan x$ from $0$ to $\sqrt3$:
          $$3\int_0^{\sqrt3}u^5(1 + u^2)\,du = 3\Big[\frac{u^6}{6} + \frac{u^8}{8}\Big]_0^{\sqrt3} = 3\Big(\frac{27}{6} + \frac{81}{8}\Big) = 3\cdot\frac{117}{8} = \frac{351}{8}.$$</p>` },
    ],
  };
})();
