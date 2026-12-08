/* Homework 7.5 — Strategy for Integration (WebAssign, transcribed from the screenshots in img/).
 * Schema: see the header of assets/js/hw-engine.js. Answers match the graded submissions in the screenshots.
 * From problem 4 on, WebAssign shows these as [0 / 0 Points] (ungraded practice); the answers still carry its green check. */
(function () {
  const R = String.raw;
  const ev = R`Evaluate the integral.`;
  const evC = R`Evaluate the integral. (Remember the constant of integration.)`;
  const evAbs = R`Evaluate the integral. (Remember to use absolute values where appropriate. Remember the constant of integration.)`;
  window.HW = {
    id: "mat231-hw-7-5", sec: "7.5", title: "Strategy for Integration", deck: null, quiz: null,
    intro: R`No technique is named, so choosing is the skill. Checklist: <b>1. Simplify</b> (algebra, trig identities, split the fraction). <b>2. Obvious substitution</b> — is some piece the derivative of another? <b>3. Classify by form</b>: trig powers (7.2), $\sqrt{a^2 \pm x^2}$ or $\sqrt{x^2 - a^2}$ (7.3), rational function (7.4), product of unlike types → parts (7.1), $\sqrt[n]{\cdots}$ → substitute $u = \sqrt[n]{\cdots}$. <b>4. Try again</b>: rewrite, combine methods, multiply by a clever 1.`,
    problems: [
      { n: 1, tags: ["strategy", "substitution", "inverse-trig", "partial-fractions", "logarithm"], src: ["p1_.png"],
        prompt: R`Three integrals are given that, although they look similar, may require different techniques of integration. Evaluate the integrals. (Remember the constant of integration. Remember to use absolute values where appropriate.)`,
        parts: [
          { l: "a", q: R`$$\int\frac{6x}{1 + x^2}\,dx$$`, a: R`$3\ln(1 + x^2) + C$`,
            w: R`<p>The numerator is (a multiple of) the derivative of the denominator: $u = 1 + x^2$, $du = 2x\,dx$, $\;\int\frac{3\,du}{u} = 3\ln u$.</p>` },
          { l: "b", q: R`$$\int\frac{6}{1 + x^2}\,dx$$`, a: R`$6\arctan(x) + C$`,
            w: R`<p>No $x$ upstairs: it's the arctangent form, $\int\frac{dx}{1 + x^2} = \arctan x$.</p>` },
          { l: "c", q: R`$$\int\frac{6}{1 - x^2}\,dx$$`, a: R`$3\ln\Big|\dfrac{x + 1}{x - 1}\Big| + C$`,
            w: R`<p>The sign flip makes the denominator factor: $1 - x^2 = (1 - x)(1 + x)$, so partial fractions:
              $$\frac{6}{(1-x)(1+x)} = \frac{3}{1 - x} + \frac{3}{1 + x} \;\Rightarrow\; -3\ln|1 - x| + 3\ln|1 + x| = 3\ln\Big|\frac{x + 1}{x - 1}\Big|.$$</p>` },
        ] },
      { n: 2, tags: ["strategy", "trig-integral", "half-angle", "odd-power", "substitution"], src: ["p2_.png"],
        prompt: R`Three integrals are given that, although they look similar, may require different techniques of integration. Evaluate the integrals. (Remember the constant of integration.)`,
        parts: [
          { l: "a", q: R`$$\int 2\sin^2(x)\,dx$$`, a: R`$x - \dfrac{\sin(2x)}{2} + C$`,
            w: R`<p>Even power: half-angle, $2\sin^2x = 1 - \cos 2x$.</p>` },
          { l: "b", q: R`$$\int 2\sin^3(x)\,dx$$`, a: R`$-2\Big(\cos x - \dfrac13\cos^3x\Big) + C$`,
            w: R`<p>Odd power: $\sin^3x = (1 - \cos^2x)\sin x$, $u = \cos x$, $du = -\sin x\,dx$: $\;-2\int(1 - u^2)\,du = -2\big(u - \frac{u^3}{3}\big)$.</p>` },
          { l: "c", q: R`$$\int 2\sin(2x)\,dx$$`, a: R`$-\cos(2x) + C$`,
            w: R`<p>Not a power at all — direct: $\int\sin 2x\,dx = -\frac12\cos 2x$.</p>` },
        ] },
      { n: 3, tags: ["strategy", "substitution", "logarithm", "absolute-value"], src: ["p3_.png"],
        prompt: evAbs + R`$$\int\frac{\cos(x)}{6 - \sin(x)}\,dx$$`,
        a: R`$-\ln|6 - \sin x| + C$`,
        w: R`<p>$u = 6 - \sin x$, $du = -\cos x\,dx$: $\;-\int\frac{du}{u} = -\ln|u|$. (Since $6 - \sin x > 0$ always, the bars are optional.)</p>` },
      { n: 4, tags: ["strategy", "integration-by-parts", "logarithm", "radical", "definite-integral"], src: ["p4_.png"],
        prompt: ev + R`$$\int_1^9\sqrt{y}\,\ln(y)\,dy$$`,
        a: R`$18\ln 9 - \dfrac{104}{9} \approx 27.99$`,
        w: R`<p>Product of unlike types → parts, $u = \ln y$, $dv = y^{1/2}dy$, $v = \frac23y^{3/2}$:
          $$\int y^{1/2}\ln y\,dy = \frac23y^{3/2}\ln y - \frac23\int y^{1/2}dy = \frac23y^{3/2}\ln y - \frac49y^{3/2}.$$</p>
          <p>At 9 ($9^{3/2} = 27$): $18\ln 9 - 12$. At 1: $-\frac49$. Difference: $18\ln 9 - 12 + \frac49 = 18\ln 9 - \frac{104}{9}$.</p>` },
      { n: 5, tags: ["strategy", "substitution", "inverse-trig"], src: ["p5_.png"],
        prompt: evC + R`$$\int\frac{x}{x^4 + 4}\,dx$$`,
        a: R`$\dfrac14\arctan\Big(\dfrac{x^2}{2}\Big) + C$`,
        w: R`<p>$x^4 = (x^2)^2$ and $x\,dx$ is half of $d(x^2)$: $u = x^2$, $du = 2x\,dx$:
          $$\frac12\int\frac{du}{u^2 + 4} = \frac12\cdot\frac12\arctan\frac u2 = \frac14\arctan\frac{x^2}{2} + C.$$</p>` },
      { n: 6, tags: ["strategy", "partial-fractions", "irreducible-quadratic", "inverse-trig", "logarithm", "absolute-value"], src: ["p6_.png"],
        prompt: evAbs + R`$$\int\frac{2x - 3}{x^3 + 3x}\,dx$$`,
        a: R`$\ln\Big(\dfrac{(x^2 + 3)^{1/2}}{|x|}\Big) + \dfrac{2}{\sqrt3}\arctan\Big(\dfrac{x}{\sqrt3}\Big) + C$`,
        w: R`<p>$x^3 + 3x = x(x^2 + 3)$. $\;2x - 3 = A(x^2 + 3) + (Bx + C)x$: $x = 0 \Rightarrow A = -1$; $x^2$: $0 = A + B$, $B = 1$; $x$: $C = 2$.</p>
          <p>$$\int\Big(-\frac1x + \frac{x}{x^2+3} + \frac{2}{x^2+3}\Big)dx = -\ln|x| + \frac12\ln(x^2+3) + \frac{2}{\sqrt3}\arctan\frac x{\sqrt3} + C.$$</p>` },
      { n: 7, tags: ["strategy", "integration-by-parts", "trig", "secant-integral", "absolute-value"], src: ["p7_.png"],
        prompt: evAbs + R`$$\int x\sec(x)\tan(x)\,dx$$`,
        a: R`$x\sec x - \ln|\sec x + \tan x| + C$`,
        w: R`<p>$\sec x\tan x$ is the derivative of $\sec x$, so parts with $u = x$, $dv = \sec x\tan x\,dx$, $v = \sec x$:
          $$x\sec x - \int\sec x\,dx = x\sec x - \ln|\sec x + \tan x| + C.$$</p>` },
      { n: 8, tags: ["strategy", "integration-by-parts", "substitution", "inverse-trig", "radical"], src: ["p8_.png"],
        prompt: evC + R`$$\int 16\arctan(\sqrt{x})\,dx$$`,
        a: R`$16\arctan(\sqrt x)(x + 1) - 16\sqrt x + C$`,
        w: R`<p>Root first: $w = \sqrt x$, $x = w^2$, $dx = 2w\,dw$: $\;16\int 2w\arctan w\,dw$.</p>
          <p>Parts, $u = \arctan w$, $dv = 2w\,dw$, $v = w^2 + 1$ (choosing the constant 1 cancels the denominator):
          $$\int 2w\arctan w\,dw = (w^2 + 1)\arctan w - \int\frac{w^2 + 1}{1 + w^2}\,dw = (w^2 + 1)\arctan w - w.$$</p>
          <p>Times 16, $w = \sqrt x$: $16(x + 1)\arctan\sqrt x - 16\sqrt x + C$.</p>` },
      { n: 9, tags: ["strategy", "substitution", "exponential", "definite-integral"], src: ["p9_.png"],
        prompt: ev + R`$$\int_1^4\frac{e^{4/x}}{x^2}\,dx$$`,
        a: R`$\dfrac{e^4 - e}{4} \approx 12.97$`,
        w: R`<p>$u = \frac4x$, $du = -\frac4{x^2}dx$; $x = 1 \to u = 4$, $x = 4 \to u = 1$:
          $$-\frac14\int_4^1 e^u\,du = \frac14\int_1^4 e^u\,du = \frac{e^4 - e}{4}.$$</p>` },
      { n: 10, tags: ["strategy", "trig-integral", "tan-sec-powers", "substitution", "definite-integral"], src: ["p10_.png"],
        prompt: ev + R`$$\int_0^{\pi/4}\tan^8(\theta)\sec^2(\theta)\,d\theta$$`,
        a: R`$\dfrac19$`,
        w: R`<p>$u = \tan\theta$, $du = \sec^2\theta\,d\theta$, $u$ from 0 to 1: $\;\int_0^1u^8\,du = \frac19$.</p>` },
      { n: 11, tags: ["strategy", "trig-identity", "substitution", "logarithm", "absolute-value"], src: ["p11_.png"],
        prompt: evAbs + R`$$\int\frac{5\sec(\theta)\tan(\theta)}{\sec^2(\theta) - \sec(\theta)}\,d\theta$$`,
        a: R`$5\ln\Big|\dfrac{\sec\theta - 1}{\sec\theta}\Big| + C$`,
        w: R`<p>$u = \sec\theta$, $du = \sec\theta\tan\theta\,d\theta$: $\;5\int\frac{du}{u^2 - u} = 5\int\Big(\frac1{u - 1} - \frac1u\Big)du = 5\ln\Big|\frac{u - 1}{u}\Big|$.</p>
          <p>(Equivalently $5\ln|1 - \cos\theta| + C$.)</p>` },
      { n: 12, tags: ["strategy", "integration-by-parts", "trig", "pythagorean-identity", "absolute-value"], src: ["p12_.png"],
        prompt: evAbs + R`$$\int 9\theta\tan^2(\theta)\,d\theta$$`,
        a: R`$9\theta\tan\theta + 9\ln|\cos\theta| - \dfrac92\theta^2 + C$`,
        w: R`<p>$\tan^2\theta = \sec^2\theta - 1$: $\;9\int\theta\sec^2\theta\,d\theta - 9\int\theta\,d\theta$.</p>
          <p>Parts on the first, $u = \theta$, $v = \tan\theta$: $\int\theta\sec^2\theta\,d\theta = \theta\tan\theta - \int\tan\theta\,d\theta = \theta\tan\theta + \ln|\cos\theta|$.</p>` },
      { n: 13, tags: ["strategy", "trig-substitution", "tangent-sub", "logarithm", "absolute-value"], src: ["p13_.png"],
        prompt: evAbs + R`$$\int\frac{dx}{x\sqrt{9x^2 + 1}}$$`,
        a: R`$\ln\Big|\dfrac{\sqrt{9x^2 + 1} - 1}{3x}\Big| + C$`,
        w: R`<p>$3x = \tan\theta$, $dx = \frac13\sec^2\theta\,d\theta$, $\sqrt{9x^2 + 1} = \sec\theta$:
          $$\int\frac{\frac13\sec^2\theta}{\frac13\tan\theta\sec\theta}\,d\theta = \int\frac{\sec\theta}{\tan\theta}\,d\theta = \int\csc\theta\,d\theta = \ln|\csc\theta - \cot\theta|.$$</p>
          <p>Triangle: opposite $3x$, adjacent 1, hypotenuse $\sqrt{9x^2 + 1}$: $\csc\theta - \cot\theta = \frac{\sqrt{9x^2+1}}{3x} - \frac{1}{3x}$.</p>` },
      { n: 14, tags: ["strategy", "integration-by-parts", "half-angle", "polynomial", "trig"], src: ["p14_.png"],
        prompt: evC + R`$$\int\big(7x + 9\sin(x)\big)^2\,dx$$`,
        a: R`$\dfrac{49}{3}x^3 + 126\big(-x\cos x + \sin x\big) + 81\Big(\dfrac x2 - \dfrac{\sin(2x)}{4}\Big) + C$`,
        w: R`<p>Expand: $49x^2 + 126x\sin x + 81\sin^2x$. Three pieces:</p>
          <p>$\int 49x^2 = \frac{49}{3}x^3$; $\;\int x\sin x\,dx = -x\cos x + \sin x$ (parts); $\;\int\sin^2x\,dx = \frac x2 - \frac{\sin 2x}{4}$ (half-angle).</p>` },
      { n: 15, tags: ["strategy", "rationalizing-substitution", "radical", "partial-fractions", "logarithm"], src: ["p15_.png"],
        prompt: evC + R`$$\int\frac{27\,dx}{3x + x\sqrt x}$$`,
        a: R`$18\ln\Big|\dfrac{\sqrt x}{\sqrt x + 3}\Big| + C$`,
        w: R`<p>$u = \sqrt x$, $x = u^2$, $dx = 2u\,du$; denominator $3u^2 + u^3 = u^2(u + 3)$:
          $$\int\frac{27\cdot 2u\,du}{u^2(u + 3)} = 54\int\frac{du}{u(u + 3)} = 18\int\Big(\frac1u - \frac1{u + 3}\Big)du = 18\ln\Big|\frac{u}{u + 3}\Big|.$$</p>` },
      { n: 16, tags: ["strategy", "trig-substitution", "secant-sub"], src: ["p16_.png"],
        prompt: evC + R`$$\int\frac{11\,dx}{x^2\sqrt{36x^2 - 1}}$$`,
        a: R`$\dfrac{11\sqrt{36x^2 - 1}}{x} + C$`,
        w: R`<p>$6x = \sec\theta$, $dx = \frac16\sec\theta\tan\theta\,d\theta$, $\sqrt{36x^2 - 1} = \tan\theta$, $x^2 = \frac{\sec^2\theta}{36}$:
          $$11\int\frac{\frac16\sec\theta\tan\theta}{\frac1{36}\sec^2\theta\tan\theta}\,d\theta = 66\int\cos\theta\,d\theta = 66\sin\theta.$$</p>
          <p>Triangle: hypotenuse $6x$, adjacent 1, opposite $\sqrt{36x^2-1}$, so $\sin\theta = \frac{\sqrt{36x^2 - 1}}{6x}$ and $66\sin\theta = \frac{11\sqrt{36x^2-1}}{x}$.</p>` },
      { n: 17, tags: ["strategy", "exponential", "simplify-first"], src: ["p17_.png"],
        prompt: evC + R`$$\int\frac{4^x + 14^x}{2^x}\,dx$$`,
        a: R`$\dfrac{2^x}{\ln 2} + \dfrac{7^x}{\ln 7} + C$`,
        w: R`<p>Simplify first: $\frac{4^x}{2^x} = 2^x$, $\frac{14^x}{2^x} = 7^x$. And $\int a^x\,dx = \frac{a^x}{\ln a}$.</p>` },
      { n: 18, tags: ["strategy", "integration-by-parts", "trig-integral", "odd-power"], src: ["p18_.png"],
        prompt: evC + R`$$\int 4x\sin^2(x)\cos(x)\,dx$$`,
        a: R`$\dfrac43x\sin^3x - \dfrac49\cos^3x + \dfrac43\cos x + C$`,
        w: R`<p>Parts, $u = 4x$, $dv = \sin^2x\cos x\,dx$, $v = \frac{\sin^3x}{3}$:
          $$\frac43x\sin^3x - \frac43\int\sin^3x\,dx.$$</p>
          <p>$\int\sin^3x\,dx = \int(1 - \cos^2x)\sin x\,dx = -\cos x + \frac{\cos^3x}{3}$. So $-\frac43\big(-\cos x + \frac{\cos^3x}3\big) = \frac43\cos x - \frac49\cos^3x$.</p>` },
      { n: 19, tags: ["strategy", "substitution", "trig"], src: ["p19_.png"],
        prompt: evC + R`$$\int\cos(x)\big(4 + 5\sin^2(x)\big)\,dx$$`,
        a: R`$4\sin x + \dfrac53\sin^3x + C$`,
        w: R`<p>$u = \sin x$, $du = \cos x\,dx$: $\;\int(4 + 5u^2)\,du = 4u + \frac53u^3$.</p>` },
      { n: 20, tags: ["strategy", "trig-identity", "cosecant-integral", "absolute-value"], src: ["p20_.png"],
        prompt: evAbs + R`$$\int\frac{9\sin(x) + 4\sec(x)}{\tan(x)}\,dx$$`,
        a: R`$9\sin x + 4\ln|\csc x - \cot x| + C$`,
        w: R`<p>Split: $\frac{9\sin x}{\tan x} = 9\cos x$ and $\frac{4\sec x}{\tan x} = \frac{4/\cos x}{\sin x/\cos x} = 4\csc x$.</p>
          <p>$\int\csc x\,dx = \ln|\csc x - \cot x|$.</p>` },
      { n: 21, tags: ["strategy", "integration-by-parts", "logarithm", "polynomial", "definite-integral"], src: ["p21_.png"],
        prompt: ev + R`$$\int_1^3 3r^4\ln(r)\,dr$$`,
        a: R`$\dfrac{3}{25}\big(3^5(5\ln 3 - 1) + 1\big) \approx 131.14$`,
        w: R`<p>$u = \ln r$, $v = \frac{r^5}{5}$: $\;\int r^4\ln r\,dr = \frac{r^5\ln r}{5} - \frac{r^5}{25} = \frac{r^5(5\ln r - 1)}{25}$.</p>
          <p>$\Big[\frac{r^5(5\ln r - 1)}{25}\Big]_1^3 = \frac{3^5(5\ln3 - 1)}{25} + \frac1{25}$. Times 3.</p>` },
      { n: 22, tags: ["strategy", "partial-fractions", "repeated-linear", "definite-integral"], src: ["p22_.png"],
        prompt: R`Evaluate the integral. (Remember to use absolute values where appropriate.) $$\int_0^3\frac{8t}{(t - 4)^2}\,dt$$`,
        a: R`$24 - 8\ln 4 \approx 12.91$`,
        w: R`<p>$\frac{t}{(t-4)^2} = \frac{(t - 4) + 4}{(t-4)^2} = \frac1{t - 4} + \frac{4}{(t-4)^2}$:
          $$8\Big[\ln|t - 4| - \frac4{t - 4}\Big]_0^3 = 8\big[(0 + 4) - (\ln 4 + 1)\big] = 8(3 - \ln 4).$$</p>` },
      { n: 23, tags: ["strategy", "substitution", "trig-integral", "odd-power"], src: ["p23_.png"],
        prompt: evC + R`$$\int 56\cos(x)\cos^3\big(\sin(x)\big)\,dx$$`,
        a: R`$56\Big(\sin(\sin x) - \dfrac{\sin^3(\sin x)}{3}\Big) + C$`,
        w: R`<p>$u = \sin x$: $\;56\int\cos^3u\,du$. Odd power: $\cos^3u = (1 - \sin^2u)\cos u$, $w = \sin u$:
          $$56\int(1 - w^2)\,dw = 56\Big(w - \frac{w^3}3\Big),\quad w = \sin(\sin x).$$</p>` },
      { n: 24, tags: ["strategy", "partial-fractions", "irreducible-quadratic", "inverse-trig", "logarithm", "absolute-value"], src: ["p24_.png"],
        prompt: evAbs + R`$$\int\frac{1}{(x - 3)(x^2 + 16)}\,dx$$`,
        a: R`$\dfrac1{25}\ln|x - 3| - \dfrac{3}{100}\arctan\Big(\dfrac x4\Big) - \dfrac1{50}\ln(x^2 + 16) + C$`,
        w: R`<p>$1 = A(x^2 + 16) + (Bx + C)(x - 3)$. $\;x = 3$: $A = \frac1{25}$. $\;x^2$: $B = -\frac1{25}$. $\;$Constant: $1 = 16A - 3C$, $C = -\frac{3}{25}$.</p>
          <p>$$\int\Big(\frac{1/25}{x - 3} - \frac{1}{25}\cdot\frac{x}{x^2+16} - \frac{3}{25}\cdot\frac{1}{x^2+16}\Big)dx = \frac{\ln|x-3|}{25} - \frac{\ln(x^2+16)}{50} - \frac{3}{100}\arctan\frac x4 + C.$$</p>` },
    ],
  };
})();
