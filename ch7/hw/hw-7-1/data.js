/* Homework 7.1 — Integration by Parts (WebAssign, transcribed from the screenshots in img/).
 * Schema: see the header of assets/js/hw-engine.js. Answers match the graded submissions in the screenshots;
 * img/p12_fig.png is a clean copy of the option graphs (numbered 1–4, selection and feedback removed). */
(function () {
  const R = String.raw;
  const G = ["Graph 1", "Graph 2", "Graph 3", "Graph 4"];
  const ev = R`Evaluate the integral.`;
  const evC = R`Evaluate the integral. (Remember the constant of integration.)`;
  window.HW = {
    id: "mat231-hw-7-1", sec: "7.1", title: "Integration by Parts", deck: null, quiz: null,
    intro: R`$$\int u\,dv = uv - \int v\,du \qquad\qquad \int_a^b u\,dv = \big[uv\big]_a^b - \int_a^b v\,du$$ Pick $u$ so that $du$ is simpler (LIATE order: <b>L</b>og, <b>I</b>nverse trig, <b>A</b>lgebraic, <b>T</b>rig, <b>E</b>xponential). Polynomial × $e^{kx}$ or trig: $u$ = the polynomial, repeat until it is gone. $e^{ax}\times$ trig: parts twice, the original integral comes back — solve for it.`,
    problems: [
      { n: 1, tags: ["integration-by-parts", "exponential", "polynomial"], src: ["p1_.png"],
        prompt: R`Evaluate the integral using integration by parts with the indicated choices of $u$ and $dv$. (Remember the constant of integration.) $$\int x e^{8x}\,dx; \qquad u = x, \quad dv = e^{8x}\,dx$$`,
        a: R`$\dfrac{x e^{8x}}{8} - \dfrac{e^{8x}}{64} + C$`,
        w: R`<p>$du = dx$, $v = \frac18 e^{8x}$.
          $$\int x e^{8x}\,dx = \frac{x e^{8x}}{8} - \int \frac{e^{8x}}{8}\,dx = \frac{x e^{8x}}{8} - \frac{e^{8x}}{64} + C.$$</p>` },
      { n: 2, tags: ["integration-by-parts", "exponential", "polynomial"], src: ["p2_.png"],
        prompt: evC + R`$$\int t e^{-10t}\,dt$$`,
        a: R`$-\dfrac{t}{10}e^{-10t} - \dfrac{1}{100}e^{-10t} + C$`,
        w: R`<p>$u = t$, $dv = e^{-10t}dt$ → $du = dt$, $v = -\frac1{10}e^{-10t}$.
          $$\int t e^{-10t}dt = -\frac{t}{10}e^{-10t} + \frac1{10}\int e^{-10t}dt = -\frac{t}{10}e^{-10t} - \frac{1}{100}e^{-10t} + C.$$</p>` },
      { n: 3, tags: ["integration-by-parts", "trig", "polynomial"], src: ["p3_.png"],
        prompt: evC + R`$$\int 3x\cos(2x)\,dx$$`,
        a: R`$\dfrac{3x}{2}\sin(2x) + \dfrac34\cos(2x) + C$`,
        w: R`<p>$u = 3x$, $dv = \cos 2x\,dx$ → $du = 3\,dx$, $v = \frac12\sin 2x$.
          $$\int 3x\cos 2x\,dx = \frac{3x}{2}\sin 2x - \frac32\int \sin 2x\,dx = \frac{3x}{2}\sin 2x + \frac34\cos 2x + C.$$</p>` },
      { n: 4, tags: ["integration-by-parts", "inverse-trig", "substitution"], src: ["p4_.png"],
        prompt: evC + R`$$\int \cos^{-1}(x)\,dx$$`,
        a: R`$x\cos^{-1}(x) - \sqrt{1 - x^2} + C$`,
        w: R`<p>$u = \cos^{-1}x$, $dv = dx$ → $du = -\dfrac{dx}{\sqrt{1-x^2}}$, $v = x$.
          $$\int \cos^{-1}x\,dx = x\cos^{-1}x + \int \frac{x}{\sqrt{1-x^2}}\,dx.$$</p>
          <p>With $w = 1 - x^2$, $dw = -2x\,dx$: $\displaystyle\int \frac{x\,dx}{\sqrt{1-x^2}} = -\frac12\int w^{-1/2}dw = -\sqrt{1-x^2}$. So $x\cos^{-1}x - \sqrt{1-x^2} + C$.</p>` },
      { n: 5, tags: ["integration-by-parts", "logarithm", "polynomial"], src: ["p5_.png"],
        prompt: evC + R`$$\int t^6 \ln(t)\,dt$$`,
        a: R`$\dfrac{t^7\ln t}{7} - \dfrac{t^7}{49} + C$`,
        w: R`<p>Log goes first in LIATE: $u = \ln t$, $dv = t^6 dt$ → $du = \frac{dt}{t}$, $v = \frac{t^7}{7}$.
          $$\int t^6\ln t\,dt = \frac{t^7\ln t}{7} - \int \frac{t^6}{7}\,dt = \frac{t^7\ln t}{7} - \frac{t^7}{49} + C.$$</p>` },
      { n: 6, tags: ["integration-by-parts", "logarithm", "repeated-parts"], src: ["p6_.png"],
        prompt: evC + R`$$\int (\ln x)^2\,dx$$`,
        a: R`$x(\ln x)^2 - 2x\ln x + 2x + C$`,
        w: R`<p>$u = (\ln x)^2$, $dv = dx$ → $du = \frac{2\ln x}{x}dx$, $v = x$:
          $$\int(\ln x)^2dx = x(\ln x)^2 - 2\int \ln x\,dx.$$</p>
          <p>Parts again ($u = \ln x$, $dv = dx$): $\int \ln x\,dx = x\ln x - x$. So $x(\ln x)^2 - 2x\ln x + 2x + C$.</p>` },
      { n: 7, tags: ["integration-by-parts", "exponential", "trig", "solve-for-integral", "repeated-parts"], src: ["p7_.png"],
        prompt: evC + R`$$\int e^{8\theta}\sin(9\theta)\,d\theta$$`,
        a: R`$\dfrac{e^{8\theta}}{145}\big(8\sin(9\theta) - 9\cos(9\theta)\big) + C$`,
        w: R`<p>Call it $I$. Parts with $u = \sin 9\theta$, $dv = e^{8\theta}d\theta$:
          $$I = \frac{e^{8\theta}\sin 9\theta}{8} - \frac98\int e^{8\theta}\cos 9\theta\,d\theta.$$</p>
          <p>Again with $u = \cos 9\theta$: $\displaystyle\int e^{8\theta}\cos 9\theta\,d\theta = \frac{e^{8\theta}\cos 9\theta}{8} + \frac98 I$.</p>
          <p>So $I = \dfrac{e^{8\theta}\sin 9\theta}{8} - \dfrac{9e^{8\theta}\cos 9\theta}{64} - \dfrac{81}{64}I$, i.e. $\dfrac{145}{64}I = \dfrac{e^{8\theta}}{64}(8\sin 9\theta - 9\cos 9\theta)$, and
          $$I = \frac{e^{8\theta}}{145}\big(8\sin 9\theta - 9\cos 9\theta\big) + C.$$</p>
          <p>General form: $\displaystyle\int e^{a\theta}\sin b\theta\,d\theta = \frac{e^{a\theta}(a\sin b\theta - b\cos b\theta)}{a^2 + b^2} + C$.</p>` },
      { n: 8, tags: ["integration-by-parts", "exponential", "polynomial", "repeated-parts", "definite-integral"], src: ["p8_.png"],
        prompt: ev + R`$$\int_0^1 (x^2 + 1)e^{-x}\,dx$$`,
        a: R`$3 - \dfrac6e = \dfrac{3e - 6}{e} \approx 0.7927$`,
        w: R`<p>Tabular: differentiate $x^2 + 1 \to 2x \to 2 \to 0$, integrate $e^{-x} \to -e^{-x} \to e^{-x} \to -e^{-x}$, alternate signs:
          $$\int (x^2+1)e^{-x}dx = -e^{-x}\big(x^2 + 1 + 2x + 2\big) = -e^{-x}(x^2 + 2x + 3).$$</p>
          <p>$\big[-e^{-x}(x^2+2x+3)\big]_0^1 = -6e^{-1} + 3$.</p>` },
      { n: 9, tags: ["integration-by-parts", "trig", "double-angle", "definite-integral"], src: ["p9_.png"],
        prompt: ev + R`$$\int_0^{2\pi} x\sin(x)\cos(x)\,dx$$`,
        a: R`$-\dfrac{\pi}{2}$`,
        w: R`<p>$\sin x\cos x = \frac12\sin 2x$, so the integral is $\frac12\int_0^{2\pi} x\sin 2x\,dx$.</p>
          <p>$u = x$, $dv = \sin 2x\,dx$ → $v = -\frac12\cos 2x$:
          $$\int_0^{2\pi} x\sin 2x\,dx = \Big[-\frac{x}{2}\cos 2x\Big]_0^{2\pi} + \frac12\int_0^{2\pi}\cos 2x\,dx = -\pi + 0 = -\pi.$$</p>
          <p>Half of that: $-\frac\pi2$.</p>` },
      { n: 10, tags: ["integration-by-parts", "logarithm", "polynomial", "repeated-parts", "definite-integral"], src: ["p10_.png"],
        prompt: ev + R`$$\int_1^3 x^4(\ln x)^2\,dx$$`,
        a: R`$\dfrac{6075(\ln 3)^2 - 2430\ln 3 + 484}{125} \approx 41.173$`,
        w: R`<p>$u = (\ln x)^2$, $dv = x^4dx$ → $du = \frac{2\ln x}{x}dx$, $v = \frac{x^5}{5}$:
          $$\int x^4(\ln x)^2dx = \frac{x^5(\ln x)^2}{5} - \frac25\int x^4\ln x\,dx.$$</p>
          <p>$\int x^4\ln x\,dx = \frac{x^5\ln x}{5} - \frac{x^5}{25}$, so the antiderivative is
          $$F(x) = \frac{x^5(\ln x)^2}{5} - \frac{2x^5\ln x}{25} + \frac{2x^5}{125}.$$</p>
          <p>$F(3) = \frac{243(\ln3)^2}{5} - \frac{486\ln 3}{25} + \frac{486}{125}$, $F(1) = \frac{2}{125}$.
          Over 125: $\dfrac{6075(\ln3)^2 - 2430\ln3 + 486 - 2}{125}$.</p>` },
      { n: 11, tags: ["integration-by-parts", "substitution", "trig", "definite-integral"], src: ["p11_.png"],
        prompt: R`First make a substitution and then use integration by parts to evaluate the integral. $$\int_{\sqrt{\pi/2}}^{\sqrt{\pi}} \theta^3\cos(\theta^2)\,d\theta$$`,
        a: R`$-\dfrac{\pi + 2}{4} \approx -1.285$`,
        w: R`<p>$t = \theta^2$, $dt = 2\theta\,d\theta$, so $\theta^3 d\theta = \frac12 t\,dt$; limits $t = \frac\pi2 \to \pi$:
          $$\frac12\int_{\pi/2}^{\pi} t\cos t\,dt.$$</p>
          <p>$\int t\cos t\,dt = t\sin t + \cos t$. $\big[t\sin t + \cos t\big]_{\pi/2}^{\pi} = (0 - 1) - (\frac\pi2 + 0) = -1 - \frac\pi2$.</p>
          <p>Half: $-\frac12 - \frac\pi4 = -\frac{\pi + 2}{4}$.</p>` },
      { n: 12, tags: ["integration-by-parts", "exponential", "polynomial", "graph-check"], src: ["p12_.png"], fig: [{ img: "img/p12_fig.png", alt: "Four plots of f(x) = 5x e^(−2x) and an antiderivative F, numbered 1–4", wide: true }],
        prompt: R`Evaluate the indefinite integral. (Remember the constant of integration.) $$\int 5x e^{-2x}\,dx$$ Illustrate, and check that your answer is reasonable, by graphing both the function $f$ and its antiderivative $F$ (take $C = 0$) in the same viewing window.`,
        parts: [
          { l: "F", q: "Antiderivative", a: R`$-\dfrac54 e^{-2x}(2x + 1) + C$`,
            w: R`<p>$u = 5x$, $dv = e^{-2x}dx$ → $v = -\frac12 e^{-2x}$:
              $$\int 5xe^{-2x}dx = -\frac{5x}{2}e^{-2x} + \frac52\int e^{-2x}dx = -\frac{5x}{2}e^{-2x} - \frac54 e^{-2x} = -\frac54e^{-2x}(2x + 1) + C.$$</p>` },
          { l: "graph", q: "Which graph shows $f$ and $F$ (with $C = 0$)? (numbered badges, left to right)", opts: G, key: 0,
            w: R`<p>$f(0) = 0$, $f > 0$ for $x > 0$ with a small hump (max $\approx 0.92$ at $x = \frac12$), and $f \to -\infty$ steeply for $x < 0$.
              $F(0) = -\frac54$, $F$ has its minimum where $F' = f = 0$, i.e. at $x = 0$, and rises toward 0 for large $x$. Check: $F$ bottoms out exactly where $f$ crosses zero. Graph 1.</p>` },
        ] },
      { n: 13, tags: ["integration-by-parts", "reduction-formula", "logarithm"], src: ["p13_.png"],
        prompt: R`By using integration by parts, one can prove the following reduction formula. $$\int (\ln x)^n\,dx = x(\ln x)^n - n\int (\ln x)^{n-1}\,dx$$ Use this formula to find $\displaystyle 2\int (\ln x)^3\,dx$. (Remember the constant of integration.)`,
        a: R`$2x(\ln x)^3 - 6x(\ln x)^2 + 12x\ln x - 12x + C$`,
        w: R`<p>Apply the formula down to $n = 0$:
          $$\int(\ln x)^3dx = x(\ln x)^3 - 3\int(\ln x)^2dx,\quad \int(\ln x)^2dx = x(\ln x)^2 - 2\int\ln x\,dx,\quad \int\ln x\,dx = x\ln x - x.$$</p>
          <p>$\int(\ln x)^3dx = x(\ln x)^3 - 3x(\ln x)^2 + 6x\ln x - 6x$. Doubled: $2x(\ln x)^3 - 6x(\ln x)^2 + 12x\ln x - 12x + C$.</p>` },
      { n: 14, tags: ["integration-by-parts", "volume", "cylindrical-shells", "trig", "definite-integral"], src: ["p14_.png"],
        prompt: R`Use the method of cylindrical shells to find the volume $V$ generated by rotating the region bounded by the curves about the given axis. $$y = \cos\Big(\frac{\pi x}{4}\Big), \quad y = 0, \quad 0 \le x \le 2; \qquad \text{about the } y\text{-axis}$$`,
        a: R`$V = 16 - \dfrac{32}{\pi} \approx 5.814$`,
        w: R`<p>Shell radius $x$, height $\cos\frac{\pi x}{4}$:
          $$V = 2\pi\int_0^2 x\cos\frac{\pi x}{4}\,dx.$$</p>
          <p>$u = x$, $dv = \cos\frac{\pi x}{4}dx$ → $v = \frac4\pi\sin\frac{\pi x}{4}$:
          $$\int_0^2 x\cos\frac{\pi x}4dx = \Big[\frac{4x}{\pi}\sin\frac{\pi x}{4} + \frac{16}{\pi^2}\cos\frac{\pi x}{4}\Big]_0^2 = \frac8\pi - \frac{16}{\pi^2}.$$</p>
          <p>$V = 2\pi\big(\frac8\pi - \frac{16}{\pi^2}\big) = 16 - \frac{32}{\pi}$.</p>` },
      { n: 15, tags: ["integration-by-parts", "volume", "cylindrical-shells", "disk-method", "logarithm", "definite-integral"], src: ["p15_.png"],
        prompt: R`Calculate the volume generated by rotating the region bounded by the following curves about each axis. $$y = \ln(x), \quad y = 0, \quad x = 4$$`,
        parts: [
          { l: "a", q: R`the $y$-axis`, a: R`$2\pi\Big[8\ln 4 - \dfrac{15}{4}\Big] \approx 46.121$`,
            w: R`<p>The region runs from $x = 1$ (where $\ln x = 0$) to $x = 4$. Shells, radius $x$, height $\ln x$:
              $$V = 2\pi\int_1^4 x\ln x\,dx = 2\pi\Big[\frac{x^2\ln x}{2} - \frac{x^2}{4}\Big]_1^4 = 2\pi\Big(8\ln4 - 4 + \frac14\Big) = 2\pi\Big(8\ln4 - \frac{15}4\Big).$$</p>` },
          { l: "b", q: R`the $x$-axis`, a: R`$\pi\big(4(\ln 4)^2 - 8\ln 4 + 6\big) \approx 8.158$`,
            w: R`<p>Disks of radius $\ln x$:
              $$V = \pi\int_1^4(\ln x)^2dx = \pi\big[x(\ln x)^2 - 2x\ln x + 2x\big]_1^4 = \pi\big(4(\ln4)^2 - 8\ln4 + 8 - 2\big).$$</p>
              <p>(The antiderivative of $(\ln x)^2$ is problem 6.)</p>` },
        ] },
      { n: 16, tags: ["integration-by-parts", "inverse-trig", "substitution", "logarithm"], src: ["p16_.png"],
        prompt: evC + R`$$\int \arctan(8t)\,dt$$`,
        a: R`$t\arctan(8t) - \dfrac1{16}\ln\big(1 + 64t^2\big) + C$`,
        w: R`<p>$u = \arctan 8t$, $dv = dt$ → $du = \dfrac{8\,dt}{1 + 64t^2}$, $v = t$:
          $$\int\arctan 8t\,dt = t\arctan 8t - \int\frac{8t}{1+64t^2}\,dt.$$</p>
          <p>$w = 1 + 64t^2$, $dw = 128t\,dt$: $\displaystyle\int\frac{8t\,dt}{1+64t^2} = \frac{1}{16}\ln(1 + 64t^2)$.</p>` },
      { n: 17, tags: ["integration-by-parts", "exponential", "polynomial", "definite-integral"], src: ["p17_.png"],
        prompt: ev + R`$$\int_0^1 \frac{y}{e^{5y}}\,dy$$`,
        a: R`$\dfrac{1 - 6e^{-5}}{25} \approx 0.03838$`,
        w: R`<p>$\dfrac{y}{e^{5y}} = ye^{-5y}$. $u = y$, $v = -\frac15e^{-5y}$:
          $$\int ye^{-5y}dy = -\frac{y}{5}e^{-5y} - \frac1{25}e^{-5y} = -\frac{e^{-5y}}{25}(5y + 1).$$</p>
          <p>$\Big[-\frac{e^{-5y}}{25}(5y+1)\Big]_0^1 = -\frac{6e^{-5}}{25} + \frac1{25}$.</p>` },
      { n: 18, tags: ["integration-by-parts", "substitution", "trig", "square-root"], src: ["p18_.png"],
        prompt: R`First make a substitution and then use integration by parts to evaluate the integral. (Remember the constant of integration.) $$\int 7\cos(\sqrt{x})\,dx$$`,
        a: R`$14\big(\sqrt x\sin\sqrt x + \cos\sqrt x\big) + C$`,
        w: R`<p>$w = \sqrt x$, $x = w^2$, $dx = 2w\,dw$:
          $$\int 7\cos\sqrt x\,dx = 14\int w\cos w\,dw = 14(w\sin w + \cos w) + C.$$</p>
          <p>Back to $x$: $14(\sqrt x\sin\sqrt x + \cos\sqrt x) + C$.</p>` },
      { n: 19, tags: ["integration-by-parts", "logarithm", "rational-function", "definite-integral"], src: ["p19_.png"],
        prompt: ev + R`$$\int_1^8 7\,\frac{\ln x}{x^2}\,dx$$`,
        a: R`$\dfrac78\big(7 - 3\ln 2\big) \approx 4.305$`,
        w: R`<p>$u = \ln x$, $dv = x^{-2}dx$ → $v = -\frac1x$:
          $$\int\frac{\ln x}{x^2}dx = -\frac{\ln x}{x} + \int\frac{dx}{x^2} = -\frac{\ln x}{x} - \frac1x.$$</p>
          <p>$\Big[-\frac{\ln x + 1}{x}\Big]_1^8 = -\frac{\ln 8 + 1}{8} + 1 = \frac{7 - 3\ln 2}{8}$ (using $\ln 8 = 3\ln 2$). Times 7.</p>` },
      { n: 20, tags: ["integration-by-parts", "area", "exponential", "polynomial", "definite-integral"], src: ["p20_.png"],
        prompt: R`Find the area of the region bounded by the given curves. $$y = xe^{-0.2x}, \quad y = 0, \quad x = 4$$`,
        a: R`$25 - 45e^{-0.8} \approx 4.780$`,
        w: R`<p>$xe^{-0.2x} \ge 0$ on $[0, 4]$ and meets $y = 0$ at $x = 0$, so $A = \int_0^4 xe^{-0.2x}dx$.</p>
          <p>$u = x$, $v = -5e^{-0.2x}$: $\int xe^{-0.2x}dx = -5xe^{-0.2x} - 25e^{-0.2x}$.</p>
          <p>$\big[-5e^{-0.2x}(x + 5)\big]_0^4 = -45e^{-0.8} + 25$.</p>` },
    ],
  };
})();
