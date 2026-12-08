/* Homework 8.1 — Arc Length (WebAssign, transcribed from the screenshots in img/).
 * Schema: see the header of assets/js/hw-engine.js. Answers match the graded submissions in the screenshots;
 * img/p2_fig.png is a clean copy of the given graph. */
(function () {
  const R = String.raw;
  const exact = R`Find the exact length of the curve.`;
  const setup = R`Set up, but do not evaluate, an integral for the length of the curve.`;
  window.HW = {
    id: "mat231-hw-8-1", sec: "8.1", title: "Arc Length", deck: null, quiz: null,
    intro: R`$$L = \int_a^b\sqrt{1 + \Big(\frac{dy}{dx}\Big)^2}\,dx \qquad\text{or, for } x = g(y):\qquad L = \int_c^d\sqrt{1 + \Big(\frac{dx}{dy}\Big)^2}\,dy$$ Most "exact length" problems are built so that $1 + (y')^2$ is a <b>perfect square</b>: if $y' = A - B$ with $4AB = 1$, then $1 + (y')^2 = (A + B)^2$ and the root disappears. Expand $(y')^2$, add 1, and look for it.`,
    problems: [
      { n: 1, tags: ["arc-length", "setup", "trig"], src: ["p1_.png"],
        prompt: setup + R`$$y = 9\cos(x), \qquad 0 \le x \le 2\pi$$`,
        a: R`$\displaystyle\int_0^{2\pi}\sqrt{1 + 81\sin^2(x)}\,dx \;\;(\approx 36.906)$`,
        w: R`<p>$y' = -9\sin x$, $(y')^2 = 81\sin^2x$. No closed form (an elliptic integral); the numerical value is only for reference.</p>` },
      { n: 2, tags: ["arc-length", "circle", "trig-substitution", "inverse-trig"], src: ["p2_.png"], fig: [{ img: "img/p2_fig.png", alt: "Quarter circle y = √(64 − x²) from (0, 8) to (8, 0)" }],
        prompt: R`Use the arc length formula to find the length of the curve $y = \sqrt{64 - x^2}$, $0 \le x \le 8$. Check your answer by noting that the curve is part of a circle.`,
        a: R`$4\pi$`,
        w: R`<p>$y' = \dfrac{-x}{\sqrt{64 - x^2}}$, so $1 + (y')^2 = \dfrac{64 - x^2 + x^2}{64 - x^2} = \dfrac{64}{64 - x^2}$:
          $$L = \int_0^8\frac{8}{\sqrt{64 - x^2}}\,dx = 8\Big[\arcsin\frac x8\Big]_0^8 = 8\cdot\frac\pi2 = 4\pi.$$</p>
          <p>(Improper at $x = 8$, but it converges.) Check: a quarter of a circle of radius 8 is $\frac14\cdot2\pi\cdot8 = 4\pi$.</p>` },
      { n: 3, tags: ["arc-length", "setup", "integrate-wrt-y", "trig"], src: ["p3_.png"],
        prompt: setup + R`$$x = 5\sin(y), \qquad 0 \le y \le \frac\pi2$$`,
        a: R`$\displaystyle\int_0^{\pi/2}\sqrt{1 + \big(5\cos y\big)^2}\,dy \;\;(\approx 5.348)$`,
        w: R`<p>$x$ is given as a function of $y$: $\frac{dx}{dy} = 5\cos y$, and the integral is in $y$.</p>` },
      { n: 4, tags: ["arc-length", "power-function", "substitution"], src: ["p4_.png"],
        prompt: exact + R`$$y = \frac23x^{3/2}, \qquad 0 \le x \le 1$$`,
        a: R`$\dfrac23\big(2\sqrt2 - 1\big) \approx 1.219$`,
        w: R`<p>$y' = x^{1/2}$, $1 + (y')^2 = 1 + x$:
          $$L = \int_0^1\sqrt{1 + x}\,dx = \frac23(1 + x)^{3/2}\Big|_0^1 = \frac23\big(2^{3/2} - 1\big) = \frac23\big(2\sqrt2 - 1\big).$$</p>` },
      { n: 5, tags: ["arc-length", "perfect-square", "radical"], src: ["p5_.png"],
        prompt: exact + R`$$y = \frac23(1 + x^2)^{3/2}, \qquad 0 \le x \le 5$$`,
        a: R`$\dfrac23(5)^3 + 5 = \dfrac{265}{3}$`,
        w: R`<p>$y' = \frac23\cdot\frac32(1 + x^2)^{1/2}\cdot2x = 2x\sqrt{1 + x^2}$, so $(y')^2 = 4x^2 + 4x^4$ and
          $$1 + (y')^2 = 1 + 4x^2 + 4x^4 = (1 + 2x^2)^2.$$</p>
          <p>$L = \int_0^5(1 + 2x^2)\,dx = 5 + \frac23\cdot125 = \frac{265}{3}$.</p>` },
      { n: 6, tags: ["arc-length", "perfect-square", "rational-function"], src: ["p6_.png"],
        prompt: exact + R`$$y = \frac{x^3}{3} + \frac{1}{4x}, \qquad 1 \le x \le 2$$`,
        a: R`$\dfrac{59}{24}$`,
        w: R`<p>$y' = x^2 - \dfrac{1}{4x^2}$. Here $A = x^2$, $B = \frac1{4x^2}$, $4AB = 1$, so $1 + (y')^2 = \Big(x^2 + \dfrac1{4x^2}\Big)^2$.</p>
          <p>$$L = \int_1^2\Big(x^2 + \frac1{4x^2}\Big)dx = \Big[\frac{x^3}{3} - \frac1{4x}\Big]_1^2 = \Big(\frac83 - \frac18\Big) - \Big(\frac13 - \frac14\Big) = \frac73 + \frac18 = \frac{59}{24}.$$</p>` },
      { n: 7, tags: ["arc-length", "trig", "logarithm", "secant-integral"], src: ["p7_.png"],
        prompt: exact + R`$$y = \ln(\sec x), \qquad 0 \le x \le \frac\pi3$$`,
        a: R`$\ln\big(2 + \sqrt3\big) \approx 1.317$`,
        w: R`<p>$y' = \dfrac{\sec x\tan x}{\sec x} = \tan x$, $1 + \tan^2x = \sec^2x$, and $\sec x > 0$ on the interval:
          $$L = \int_0^{\pi/3}\sec x\,dx = \big[\ln|\sec x + \tan x|\big]_0^{\pi/3} = \ln\big(2 + \sqrt3\big) - \ln 1.$$</p>` },
      { n: 8, tags: ["arc-length", "perfect-square", "logarithm"], src: ["p8_.png"],
        prompt: exact + R`$$y = \frac14x^2 - \frac12\ln(x), \qquad 1 \le x \le 8$$`,
        a: R`$\dfrac{63 + \ln(64)}{4} \approx 16.790$`,
        w: R`<p>$y' = \dfrac x2 - \dfrac1{2x}$; $4\cdot\frac x2\cdot\frac1{2x} = 1$, so $1 + (y')^2 = \Big(\dfrac x2 + \dfrac1{2x}\Big)^2$.</p>
          <p>$$L = \int_1^8\Big(\frac x2 + \frac1{2x}\Big)dx = \Big[\frac{x^2}4 + \frac{\ln x}{2}\Big]_1^8 = \frac{63}{4} + \frac{\ln 8}{2} = \frac{63 + \ln 64}{4}.$$</p>` },
      { n: 9, tags: ["arc-length", "perfect-square", "logarithm", "partial-fractions"], src: ["p9_.png"],
        prompt: exact + R`$$y = \ln\big(1 - x^2\big), \qquad 0 \le x \le \frac12$$`,
        a: R`$-\dfrac12 - \ln\Big(\dfrac13\Big) = \ln 3 - \dfrac12 \approx 0.5986$`,
        w: R`<p>$y' = \dfrac{-2x}{1 - x^2}$, $1 + (y')^2 = \dfrac{(1 - x^2)^2 + 4x^2}{(1 - x^2)^2} = \dfrac{(1 + x^2)^2}{(1 - x^2)^2}$.</p>
          <p>$\dfrac{1 + x^2}{1 - x^2} = -1 + \dfrac{2}{1 - x^2} = -1 + \dfrac{1}{1 - x} + \dfrac{1}{1 + x}$:
          $$L = \Big[-x + \ln\frac{1 + x}{1 - x}\Big]_0^{1/2} = -\frac12 + \ln\frac{3/2}{1/2} = -\frac12 + \ln 3.$$</p>` },
      { n: 10, tags: ["arc-length", "perfect-square", "power-function"], src: ["p10_.png"],
        prompt: exact + R`$$y = \frac{x^5}{6} + \frac{1}{10x^3}, \qquad 1 \le x \le 3$$`,
        a: R`$\dfrac{3^5}{6} - \dfrac{1}{3^3\cdot 10} - \dfrac1{15} = \dfrac{5458}{135} \approx 40.430$`,
        w: R`<p>$y' = \dfrac{5x^4}{6} - \dfrac{3}{10x^4}$; $4\cdot\frac{5x^4}6\cdot\frac{3}{10x^4} = 1$, so $1 + (y')^2 = \Big(\dfrac{5x^4}{6} + \dfrac{3}{10x^4}\Big)^2$.</p>
          <p>$$L = \Big[\frac{x^5}{6} - \frac{1}{10x^3}\Big]_1^3 = \Big(\frac{243}{6} - \frac{1}{270}\Big) - \Big(\frac16 - \frac1{10}\Big).$$</p>` },
      { n: 11, tags: ["arc-length", "applied", "parabola", "trig-substitution"], src: ["p11_.png"],
        prompt: R`A graphing calculator is recommended. A hawk flying at 19 m/s at an altitude of 228 m accidentally drops its prey. The parabolic trajectory of the falling prey is described by the equation $$y = 228 - \frac{x^2}{57}$$ until it hits the ground, where $y$ is its height above the ground and $x$ is its horizontal distance traveled in meters. Calculate the distance traveled (in m) by the prey from the time it is dropped until the time it hits the ground. Express your answer correct to the nearest tenth of a meter.`,
        a: R`$264.9\ \text{m}$`,
        w: R`<p>Hits the ground when $y = 0$: $x^2 = 228\cdot57 = 12996$, $x = 114$.</p>
          <p>$y' = -\dfrac{2x}{57}$: $\;L = \displaystyle\int_0^{114}\sqrt{1 + \Big(\frac{2x}{57}\Big)^2}\,dx$. With $u = \frac{2x}{57}$ ($u$ from 0 to 4):
          $$L = \frac{57}{2}\int_0^4\sqrt{1 + u^2}\,du = \frac{57}{4}\Big[u\sqrt{1 + u^2} + \ln\big(u + \sqrt{1 + u^2}\big)\Big]_0^4 = \frac{57}{4}\big(4\sqrt{17} + \ln(4 + \sqrt{17})\big) \approx 264.87.$$</p>
          <p>($\int\sqrt{1 + u^2}\,du$ by $u = \tan\theta$ and $\int\sec^3\theta$, 7.2 #14.)</p>` },
    ],
  };
})();
