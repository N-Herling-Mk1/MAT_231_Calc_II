/* MAT 231 Final Exam Review — all 32 problems with worked solutions.
 * Generated from the review sheet (MAT231_Final_Exam_Review.pdf); every answer checked with sympy / mpmath and matching the sheet's
 * own solutions. Same schema as the homework sets (see assets/js/hw-engine.js); HW.sections drives the section tiles.
 * The printable version is MAT231_Final_Exam_Review_Solutions.pdf in this folder. */
(function () {
  const R = String.raw;
  window.HW = {
    id: "mat231-final-review", sec: "Final", kicker: "Final Exam", title: "Final Exam Review", heading: "Final Exam Review", source: "Final Exam Review sheet", root: "../../", chRoot: "../../",
    deck: null, quiz: null,
    intro: R`Thirty-two review problems in ten sections, from the course's final-exam review sheet. <b>Blind</b> to practice, <b>Answers</b> to check, <b>Work</b> for the full solution. The tiles above jump between sections. <a href="MAT231_Final_Exam_Review_Solutions.pdf" target="_blank" rel="noopener">Printable PDF of all solutions ↗</a> (one or two problems per page).`,
    sections: [{"n": 1, "title": "Integration by Parts", "secs": "7.1", "first": 1, "last": 3}, {"n": 2, "title": "Improper Integrals", "secs": "7.8", "first": 4, "last": 6}, {"n": 3, "title": "Volumes of Revolution", "secs": "6.2 & 6.3", "first": 7, "last": 9}, {"n": 4, "title": "Arc Length", "secs": "8.1", "first": 10, "last": 12}, {"n": 5, "title": "Convergence Tests", "secs": "11.4 & 11.6", "first": 13, "last": 18}, {"n": 6, "title": "Partial Fractions", "secs": "7.4", "first": 19, "last": 20}, {"n": 7, "title": "Trigonometric Integrals", "secs": "7.2", "first": 21, "last": 23}, {"n": 8, "title": "Power Series from a Known Series", "secs": "11.10", "first": 24, "last": 26}, {"n": 9, "title": "Slopes of Parametric Curves", "secs": "10.2", "first": 27, "last": 29}, {"n": 10, "title": "Area in Polar Coordinates", "secs": "10.4", "first": 30, "last": 32}],
    problems: [
    { n: 1, tags: ["final-review", "integration-by-parts", "exponential"], src: [],
      prompt: String.raw`<div class="rev-sec"><b>1. Integration by Parts</b> <span>Stewart 7.1</span></div><p>Evaluate $\displaystyle\int x e^{3x}\,dx$.</p>`,
      a: String.raw`$\dfrac{x}{3}e^{3x} - \dfrac{1}{9}e^{3x} + C$`,
      w: String.raw`<p>LIATE: the algebraic factor $x$ gets simpler when differentiated, so $u = x$, $dv = e^{3x}\,dx$. Then $du = dx$, $v = \frac13 e^{3x}$.</p>
$$\int x e^{3x}\,dx = \frac{x}{3}e^{3x} - \int \frac13 e^{3x}\,dx = \frac{x}{3}e^{3x} - \frac19 e^{3x} + C.$$
<p>Check: $\frac{d}{dx}\big[\frac x3 e^{3x} - \frac19 e^{3x}\big] = \frac13 e^{3x} + x e^{3x} - \frac13 e^{3x} = x e^{3x}$.</p>` },
    { n: 2, tags: ["final-review", "integration-by-parts", "trig"], src: [],
      prompt: String.raw`<p>Evaluate $\displaystyle\int x\cos x\,dx$.</p>`,
      a: String.raw`$x\sin x + \cos x + C$`,
      w: String.raw`<p>$u = x$, $dv = \cos x\,dx$, so $du = dx$, $v = \sin x$.</p>
$$\int x\cos x\,dx = x\sin x - \int \sin x\,dx = x\sin x + \cos x + C.$$
<p>Check: $\frac{d}{dx}[x\sin x + \cos x] = \sin x + x\cos x - \sin x = x\cos x$.</p>` },
    { n: 3, tags: ["final-review", "integration-by-parts", "logarithm"], src: [],
      prompt: String.raw`<p>Evaluate $\displaystyle\int x\ln x\,dx$.</p>`,
      a: String.raw`$\dfrac{x^2}{2}\ln x - \dfrac{x^2}{4} + C$`,
      w: String.raw`<p>Logarithm comes first in LIATE: $u = \ln x$, $dv = x\,dx$, so $du = \frac1x\,dx$, $v = \frac{x^2}{2}$.</p>
$$\int x\ln x\,dx = \frac{x^2}{2}\ln x - \int \frac{x^2}{2}\cdot\frac1x\,dx = \frac{x^2}{2}\ln x - \frac{x^2}{4} + C.$$
<p>(Choosing $u = x$ instead would leave $\int \ln x$-type terms that are harder, not easier.)</p>` },
    { n: 4, tags: ["final-review", "improper-integral", "type-1", "convergent"], src: [],
      prompt: String.raw`<div class="rev-sec"><b>2. Improper Integrals</b> <span>Stewart 7.8</span></div><p class="rev-sec-intro">Determine whether each improper integral converges or diverges. If it converges, find its value.</p><p>$\displaystyle\int_1^{\infty}\frac{1}{(x+2)^2}\,dx$</p>`,
      a: String.raw`Converges to $\dfrac13$`,
      w: String.raw`$$\int_1^{\infty}(x+2)^{-2}\,dx = \lim_{b\to\infty}\Big[-\frac{1}{x+2}\Big]_1^{b} = \lim_{b\to\infty}\Big(-\frac{1}{b+2} + \frac13\Big) = \frac13.$$
<p>The limit is finite, so the integral <b>converges</b> to $\frac13$. (It behaves like $\int^\infty x^{-2}\,dx$, a $p$-integral with $p = 2 > 1$.)</p>` },
    { n: 5, tags: ["final-review", "improper-integral", "type-1", "exponential", "convergent"], src: [],
      prompt: String.raw`<p>$\displaystyle\int_0^{\infty} e^{-2x}\,dx$</p>`,
      a: String.raw`Converges to $\dfrac12$`,
      w: String.raw`$$\int_0^{\infty}e^{-2x}\,dx = \lim_{b\to\infty}\Big[-\frac12 e^{-2x}\Big]_0^{b} = \lim_{b\to\infty}\Big(-\frac12 e^{-2b} + \frac12\Big) = \frac12.$$
<p>$e^{-2b}\to 0$, so the integral <b>converges</b> to $\frac12$.</p>` },
    { n: 6, tags: ["final-review", "improper-integral", "type-1", "p-integral", "divergent"], src: [],
      prompt: String.raw`<p>$\displaystyle\int_1^{\infty}\frac{1}{\sqrt{x}}\,dx$</p>`,
      a: String.raw`Diverges`,
      w: String.raw`$$\int_1^{\infty}x^{-1/2}\,dx = \lim_{b\to\infty}\big[2\sqrt{x}\big]_1^{b} = \lim_{b\to\infty}\big(2\sqrt b - 2\big) = \infty.$$
<p>The integral <b>diverges</b>. This is a $p$-integral with $p = \frac12 \le 1$.</p>` },
    { n: 7, tags: ["final-review", "volume", "cylindrical-shells", "washer-method", "axis-not-origin"], src: [],
      fig: [{ img: "fig/p7.png", alt: "Figure for problem 7" }],
      prompt: String.raw`<div class="rev-sec"><b>3. Volumes of Revolution</b> <span>Stewart 6.2 & 6.3</span></div><p>Find the volume of the solid obtained by rotating the region bounded by $y = x$, $y = 0$, and $x = 2$ about the line $x = -1$.</p>`,
      a: String.raw`$V = \dfrac{28\pi}{3}$`,
      w: String.raw`<p>The region is the triangle with corners $(0,0)$, $(2,0)$, $(2,2)$. The axis $x = -1$ is vertical and to the left.</p>
<p><b>Method 1 (shells, integrate in $x$).</b> A vertical strip at $x$ has height $h = x$ and sits at distance $r = x - (-1) = x + 1$ from the axis.</p>
$$\begin{aligned}V &= 2\pi\int_0^2 (x+1)(x)\,dx = 2\pi\Big[\frac{x^3}{3} + \frac{x^2}{2}\Big]_0^2\\ &= 2\pi\Big(\frac83 + 2\Big) = \frac{28\pi}{3}.\end{aligned}$$
<p><b>Method 2 (washers, integrate in $y$).</b> At height $y$ ($0 \le y \le 2$) the region runs from $x = y$ to $x = 2$. Outer radius $R = 2 - (-1) = 3$; inner radius $r = y - (-1) = y + 1$.</p>
$$\begin{aligned}V &= \pi\int_0^2\big[3^2 - (y+1)^2\big]dy = \pi\int_0^2(8 - 2y - y^2)\,dy\\ &= \pi\Big[8y - y^2 - \frac{y^3}{3}\Big]_0^2 = \pi\Big(16 - 4 - \frac83\Big) = \frac{28\pi}{3}.\end{aligned}$$` },
    { n: 8, tags: ["final-review", "volume", "cylindrical-shells", "washer-method", "axis-not-origin", "radical"], src: [],
      fig: [{ img: "fig/p8.png", alt: "Figure for problem 8" }],
      prompt: String.raw`<p>Find the volume of the solid obtained by rotating the region bounded by $y = \sqrt{x}$, $y = 0$, and $x = 4$ about the line $x = 5$.</p>`,
      a: String.raw`$V = \dfrac{416\pi}{15}$`,
      w: String.raw`<p>The axis $x = 5$ is to the <b>right</b> of the region ($0 \le x \le 4$), so distances to it are $5 - x$.</p>
<p><b>Method 1 (shells).</b> Radius $r = 5 - x$, height $h = \sqrt x$:</p>
$$\begin{aligned}V &= 2\pi\int_0^4(5 - x)\sqrt x\,dx = 2\pi\int_0^4\big(5x^{1/2} - x^{3/2}\big)dx = 2\pi\Big[\frac{10}{3}x^{3/2} - \frac25 x^{5/2}\Big]_0^4\\ &= 2\pi\Big(\frac{80}{3} - \frac{64}{5}\Big) = 2\pi\cdot\frac{208}{15} = \frac{416\pi}{15}.\end{aligned}$$
<p><b>Method 2 (washers, in $y$).</b> $x = y^2$; $0 \le y \le 2$. At height $y$ the region runs from $x = y^2$ to $x = 4$. The far edge from the axis is $x = y^2$: $R = 5 - y^2$; the near edge is $x = 4$: $r = 1$.</p>
$$\begin{aligned}V &= \pi\int_0^2\big[(5 - y^2)^2 - 1\big]dy = \pi\int_0^2(24 - 10y^2 + y^4)\,dy\\ &= \pi\Big(48 - \frac{80}{3} + \frac{32}{5}\Big) = \frac{416\pi}{15}.\end{aligned}$$` },
    { n: 9, tags: ["final-review", "volume", "cylindrical-shells", "washer-method", "axis-not-origin", "intersection-points"], src: [],
      fig: [{ img: "fig/p9.png", alt: "Figure for problem 9" }],
      prompt: String.raw`<p>Find the volume of the solid obtained by rotating the region bounded by $y = x$ and $y = x^2$ about the line $x = -2$.</p>`,
      a: String.raw`$V = \dfrac{5\pi}{6}$`,
      w: String.raw`<p>The curves meet where $x = x^2$: $x = 0$ and $x = 1$. On $[0,1]$, $x \ge x^2$, so $y = x$ is on top. The axis $x = -2$ is to the left.</p>
<p><b>Method 1 (shells).</b> Radius $r = x + 2$, height $h = x - x^2$:</p>
$$\begin{aligned}V &= 2\pi\int_0^1(x+2)(x - x^2)\,dx = 2\pi\int_0^1(2x - x^2 - x^3)\,dx\\ &= 2\pi\Big(1 - \frac13 - \frac14\Big) = 2\pi\cdot\frac{5}{12} = \frac{5\pi}{6}.\end{aligned}$$
<p><b>Method 2 (washers, in $y$).</b> $y = x \Rightarrow x = y$ (left edge); $y = x^2 \Rightarrow x = \sqrt y$ (right edge), $0 \le y \le 1$. Far edge: $R = \sqrt y + 2$; near edge: $r = y + 2$.</p>
$$\begin{aligned}V &= \pi\int_0^1\big[(\sqrt y + 2)^2 - (y + 2)^2\big]dy = \pi\int_0^1\big(4\sqrt y - 3y - y^2\big)dy\\ &= \pi\Big(\frac83 - \frac32 - \frac13\Big) = \frac{5\pi}{6}.\end{aligned}$$` },
    { n: 10, tags: ["final-review", "arc-length", "setup", "numerical", "trig"], src: [],
      prompt: String.raw`<div class="rev-sec"><b>4. Arc Length</b> <span>Stewart 8.1</span></div><p>Set up an integral for the length of the curve $y = \sin x$, $0 \le x \le \pi$. Then approximate the length using your calculator or Desmos.</p>`,
      a: String.raw`$L = \displaystyle\int_0^{\pi}\sqrt{1 + \cos^2 x}\,dx \approx 3.820$`,
      w: String.raw`<p>$y' = \cos x$, so $1 + (y')^2 = 1 + \cos^2 x$:</p>
$$L = \int_0^{\pi}\sqrt{1 + \cos^2 x}\,dx \approx 3.8202.$$
<p>No elementary antiderivative (it is an elliptic integral), so a numerical value is the answer. Sanity check: the straight line from $(0,0)$ to $(\pi, 0)$ has length $\pi \approx 3.14$, and the arch must be longer.</p>` },
    { n: 11, tags: ["final-review", "arc-length", "setup", "numerical", "polynomial"], src: [],
      prompt: String.raw`<p>Set up an integral for the length of the curve $y = x^2$, $0 \le x \le 1$. Then approximate the length using your calculator or Desmos.</p>`,
      a: String.raw`$L = \displaystyle\int_0^{1}\sqrt{1 + 4x^2}\,dx \approx 1.479$`,
      w: String.raw`<p>$y' = 2x$:</p>
$$L = \int_0^1\sqrt{1 + 4x^2}\,dx \approx 1.4789.$$
<p>This one does have a closed form (trig substitution $2x = \tan\theta$ and $\int\sec^3\theta$): $L = \frac{\sqrt5}{2} + \frac14\ln\big(2 + \sqrt5\big) \approx 1.4789$. Sanity check: the chord from $(0,0)$ to $(1,1)$ is $\sqrt2 \approx 1.414$.</p>` },
    { n: 12, tags: ["final-review", "arc-length", "power-function", "substitution"], src: [],
      prompt: String.raw`<p>Find the exact length of the curve $y = \frac23 x^{3/2}$, $0 \le x \le 3$.</p>`,
      a: String.raw`$L = \dfrac{14}{3}$`,
      w: String.raw`<p>$y' = x^{1/2}$, so $1 + (y')^2 = 1 + x$:</p>
$$L = \int_0^3\sqrt{1 + x}\,dx = \Big[\frac23(1 + x)^{3/2}\Big]_0^3 = \frac23\big(4^{3/2} - 1\big) = \frac23(8 - 1) = \frac{14}{3}.$$` },
    { n: 13, tags: ["final-review", "series", "direct-comparison", "p-series", "convergent"], src: [],
      prompt: String.raw`<div class="rev-sec"><b>5. Convergence Tests</b> <span>Stewart 11.4 & 11.6</span></div><p class="rev-sec-intro">For each series, (a) name the convergence test you use and (b) state whether the series converges or diverges. Show the argument that supports your conclusion.</p><p>$\displaystyle\sum_{n=1}^{\infty}\frac{n}{n^3 + 2}$</p>`,
      a: String.raw`(a) Direct Comparison Test with $b_n = \dfrac1{n^2}$. (b) Converges.`,
      w: String.raw`<p>For large $n$ the terms look like $\frac{n}{n^3} = \frac1{n^2}$. For every $n \ge 1$, making the denominator smaller makes the fraction larger:</p>
$$0 < \frac{n}{n^3 + 2} < \frac{n}{n^3} = \frac1{n^2}.$$
<p>$\sum\frac1{n^2}$ is a convergent $p$-series ($p = 2 > 1$), and our terms are smaller, so the series <b>converges</b>.</p>` },
    { n: 14, tags: ["final-review", "series", "limit-comparison", "harmonic", "divergent"], src: [],
      prompt: String.raw`<p>$\displaystyle\sum_{n=1}^{\infty}\frac{2n + 1}{n^2 + 5}$</p>`,
      a: String.raw`(a) Limit Comparison Test with $b_n = \dfrac1n$. (b) Diverges.`,
      w: String.raw`<p>Dominant terms: $\frac{2n}{n^2} = \frac2n$, so compare with $b_n = \frac1n$:</p>
$$\lim_{n\to\infty}\frac{\frac{2n + 1}{n^2 + 5}}{\frac1n} = \lim_{n\to\infty}\frac{2n^2 + n}{n^2 + 5} = 2.$$
<p>$0 < 2 < \infty$ and $\sum\frac1n$ (harmonic) diverges, so the series <b>diverges</b>.</p>
<p>(Direct comparison also works: $\frac{2n+1}{n^2+5} \ge \frac1n$ for $n \ge 2$, since $2n^2 + n \ge n^2 + 5$ there.)</p>` },
    { n: 15, tags: ["final-review", "series", "direct-comparison", "geometric", "convergent"], src: [],
      prompt: String.raw`<p>$\displaystyle\sum_{n=1}^{\infty}\frac{1}{3^n + 5}$</p>`,
      a: String.raw`(a) Direct Comparison Test with $b_n = \left(\dfrac13\right)^n$. (b) Converges.`,
      w: String.raw`<p>For $n \ge 1$:</p>
$$0 < \frac{1}{3^n + 5} < \frac{1}{3^n} = \Big(\frac13\Big)^n.$$
<p>$\sum\big(\frac13\big)^n$ is geometric with $|r| = \frac13 < 1$, so it converges; the smaller series <b>converges</b>.</p>` },
    { n: 16, tags: ["final-review", "series", "ratio-test", "divergence-test", "divergent"], src: [],
      prompt: String.raw`<p>$\displaystyle\sum_{n=1}^{\infty}\frac{2^n}{n^2}$</p>`,
      a: String.raw`(a) Ratio Test, $L = 2$. (b) Diverges.`,
      w: String.raw`$$\lim_{n\to\infty}\frac{a_{n+1}}{a_n} = \lim_{n\to\infty}\frac{2^{n+1}}{(n+1)^2}\cdot\frac{n^2}{2^n} = \lim_{n\to\infty}2\Big(\frac{n}{n+1}\Big)^2 = 2.$$
<p>$L = 2 > 1$, so the series <b>diverges</b>. (The Divergence Test also settles it: $\frac{2^n}{n^2} \to \infty \ne 0$.)</p>` },
    { n: 17, tags: ["final-review", "series", "ratio-test", "convergent"], src: [],
      prompt: String.raw`<p>$\displaystyle\sum_{n=1}^{\infty}\frac{n^2}{3^n}$</p>`,
      a: String.raw`(a) Ratio Test, $L = \dfrac13$. (b) Converges.`,
      w: String.raw`$$\lim_{n\to\infty}\frac{(n+1)^2}{3^{n+1}}\cdot\frac{3^n}{n^2} = \lim_{n\to\infty}\frac13\Big(\frac{n+1}{n}\Big)^2 = \frac13.$$
<p>$L = \frac13 < 1$, so the series <b>converges</b> (absolutely).</p>` },
    { n: 18, tags: ["final-review", "series", "ratio-test", "factorial", "convergent"], src: [],
      prompt: String.raw`<p>$\displaystyle\sum_{n=0}^{\infty}\frac{5^n}{n!}$</p>`,
      a: String.raw`(a) Ratio Test, $L = 0$. (b) Converges.`,
      w: String.raw`$$\lim_{n\to\infty}\frac{5^{n+1}}{(n+1)!}\cdot\frac{n!}{5^n} = \lim_{n\to\infty}\frac{5}{n+1} = 0.$$
<p>$L = 0 < 1$, so the series <b>converges</b>. (In fact $\sum\frac{5^n}{n!} = e^5$.)</p>` },
    { n: 19, tags: ["final-review", "partial-fractions", "distinct-linear", "logarithm"], src: [],
      prompt: String.raw`<div class="rev-sec"><b>6. Partial Fractions</b> <span>Stewart 7.4</span></div><p>Evaluate $\displaystyle\int\frac{x + 7}{x^2 - x - 6}\,dx$.</p>`,
      a: String.raw`$2\ln|x - 3| - \ln|x + 2| + C$`,
      w: String.raw`<p>Factor: $x^2 - x - 6 = (x - 3)(x + 2)$. Write $\dfrac{x + 7}{(x-3)(x+2)} = \dfrac{A}{x - 3} + \dfrac{B}{x + 2}$, so $x + 7 = A(x + 2) + B(x - 3)$.</p>
<ul><li>$x = 3$: $10 = 5A$, so $A = 2$.</li><li>$x = -2$: $5 = -5B$, so $B = -1$.</li></ul>
$$\int\Big(\frac{2}{x - 3} - \frac{1}{x + 2}\Big)dx = 2\ln|x - 3| - \ln|x + 2| + C.$$` },
    { n: 20, tags: ["final-review", "partial-fractions", "distinct-linear", "logarithm"], src: [],
      prompt: String.raw`<p>Evaluate $\displaystyle\int\frac{5x - 1}{x^2 - 1}\,dx$.</p>`,
      a: String.raw`$2\ln|x - 1| + 3\ln|x + 1| + C$`,
      w: String.raw`<p>$x^2 - 1 = (x - 1)(x + 1)$; $\;5x - 1 = A(x + 1) + B(x - 1)$.</p>
<ul><li>$x = 1$: $4 = 2A$, so $A = 2$.</li><li>$x = -1$: $-6 = -2B$, so $B = 3$.</li></ul>
$$\int\Big(\frac{2}{x - 1} + \frac{3}{x + 1}\Big)dx = 2\ln|x - 1| + 3\ln|x + 1| + C.$$` },
    { n: 21, tags: ["final-review", "trig-integral", "odd-power", "substitution"], src: [],
      prompt: String.raw`<div class="rev-sec"><b>7. Trigonometric Integrals</b> <span>Stewart 7.2</span></div><p>Evaluate $\displaystyle\int\sin^3 x\cos^2 x\,dx$.</p>`,
      a: String.raw`$-\dfrac{\cos^3 x}{3} + \dfrac{\cos^5 x}{5} + C$`,
      w: String.raw`<p>The power of sine is odd: save one $\sin x$ and convert $\sin^2 x = 1 - \cos^2 x$. Let $u = \cos x$, $du = -\sin x\,dx$:</p>
$$\int(1 - \cos^2 x)\cos^2 x\sin x\,dx = -\int(u^2 - u^4)\,du = -\frac{u^3}{3} + \frac{u^5}{5} + C = -\frac{\cos^3 x}{3} + \frac{\cos^5 x}{5} + C.$$` },
    { n: 22, tags: ["final-review", "trig-integral", "odd-power", "substitution"], src: [],
      prompt: String.raw`<p>Evaluate $\displaystyle\int\cos^5 x\sin^2 x\,dx$.</p>`,
      a: String.raw`$\dfrac{\sin^3 x}{3} - \dfrac{2\sin^5 x}{5} + \dfrac{\sin^7 x}{7} + C$`,
      w: String.raw`<p>The power of cosine is odd: save one $\cos x$ and write $\cos^4 x = (1 - \sin^2 x)^2$. Let $u = \sin x$, $du = \cos x\,dx$:</p>
$$\int(1 - u^2)^2u^2\,du = \int(u^2 - 2u^4 + u^6)\,du = \frac{u^3}{3} - \frac{2u^5}{5} + \frac{u^7}{7} + C.$$
<p>With $u = \sin x$: $\dfrac{\sin^3 x}{3} - \dfrac{2\sin^5 x}{5} + \dfrac{\sin^7 x}{7} + C$.</p>` },
    { n: 23, tags: ["final-review", "trig-integral", "half-angle", "even-power"], src: [],
      prompt: String.raw`<p>Evaluate $\displaystyle\int\sin^2 x\,dx$.</p>`,
      a: String.raw`$\dfrac{x}{2} - \dfrac{\sin 2x}{4} + C$`,
      w: String.raw`<p>Even power, nothing to peel off: use the half-angle identity $\sin^2 x = \frac12(1 - \cos 2x)$.</p>
$$\int\frac12(1 - \cos 2x)\,dx = \frac{x}{2} - \frac{\sin 2x}{4} + C.$$` },
    { n: 24, tags: ["final-review", "power-series", "maclaurin", "substitution-into-series"], src: [],
      prompt: String.raw`<div class="rev-sec"><b>8. Power Series from a Known Series</b> <span>Stewart 11.10</span></div><p class="rev-sec-intro">Use the known power series $\displaystyle\sin x = \sum_{n=0}^{\infty}\frac{(-1)^n x^{2n+1}}{(2n+1)!}$ for Problems 24 and 25.</p><p>(a) Find and simplify a power series representation for $f(x) = x^2\sin(3x)$. (b) Write out the first four nonzero terms.</p>`,
      a: String.raw`(a) $\displaystyle\sum_{n=0}^{\infty}\frac{(-1)^n 3^{2n+1}x^{2n+3}}{(2n+1)!}$ (b) $3x^3 - \dfrac92x^5 + \dfrac{81}{40}x^7 - \dfrac{243}{560}x^9 + \cdots$`,
      w: String.raw`<p>Replace $x$ by $3x$ in the sine series, then multiply by $x^2$:</p>
$$x^2\sin(3x) = x^2\sum_{n=0}^{\infty}\frac{(-1)^n(3x)^{2n+1}}{(2n+1)!} = \sum_{n=0}^{\infty}\frac{(-1)^n 3^{2n+1}x^{2n+3}}{(2n+1)!}.$$
<p>$n = 0, 1, 2, 3$: $\dfrac{3x^3}{1!} - \dfrac{27x^5}{3!} + \dfrac{243x^7}{5!} - \dfrac{2187x^9}{7!}$, which simplifies to</p>
$$3x^3 - \frac92x^5 + \frac{81}{40}x^7 - \frac{243}{560}x^9 + \cdots$$
<p>(Valid for all $x$, like the sine series.)</p>` },
    { n: 25, tags: ["final-review", "power-series", "maclaurin", "substitution-into-series"], src: [],
      prompt: String.raw`<p>(a) Find and simplify a power series representation for $f(x) = x\sin(x^2)$. (b) Write out the first four nonzero terms.</p>`,
      a: String.raw`(a) $\displaystyle\sum_{n=0}^{\infty}\frac{(-1)^n x^{4n+3}}{(2n+1)!}$ (b) $x^3 - \dfrac{x^7}{6} + \dfrac{x^{11}}{120} - \dfrac{x^{15}}{5040} + \cdots$`,
      w: String.raw`<p>Replace $x$ by $x^2$, then multiply by $x$. $(x^2)^{2n+1} = x^{4n+2}$, times $x$ gives $x^{4n+3}$:</p>
$$\begin{aligned}x\sin(x^2) &= \sum_{n=0}^{\infty}\frac{(-1)^n x^{4n+3}}{(2n+1)!} = x^3 - \frac{x^7}{3!} + \frac{x^{11}}{5!} - \frac{x^{15}}{7!} + \cdots\\ &= x^3 - \frac{x^7}{6} + \frac{x^{11}}{120} - \frac{x^{15}}{5040} + \cdots\end{aligned}$$` },
    { n: 26, tags: ["final-review", "power-series", "geometric", "substitution-into-series"], src: [],
      prompt: String.raw`<p>Use the known series $\dfrac{1}{1 - x} = \displaystyle\sum_{n=0}^{\infty}x^n$ for $|x| < 1$. (a) Find a power series representation for $f(x) = \dfrac{1}{1 + x^2}$. (b) Write out the first four nonzero terms.</p>`,
      a: String.raw`(a) $\displaystyle\sum_{n=0}^{\infty}(-1)^n x^{2n}$, $|x| < 1$ (b) $1 - x^2 + x^4 - x^6 + \cdots$`,
      w: String.raw`<p>Write $\dfrac{1}{1 + x^2} = \dfrac{1}{1 - (-x^2)}$ and replace $x$ by $-x^2$:</p>
$$\frac{1}{1 + x^2} = \sum_{n=0}^{\infty}(-x^2)^n = \sum_{n=0}^{\infty}(-1)^n x^{2n}, \qquad |x| < 1.$$
<p>The interval: $|-x^2| < 1 \iff |x| < 1$. First terms: $1 - x^2 + x^4 - x^6 + \cdots$</p>
<p>(Integrating term by term gives the series for $\arctan x$.)</p>` },
    { n: 27, tags: ["final-review", "parametric-calculus", "tangent-line", "slope"], src: [],
      prompt: String.raw`<div class="rev-sec"><b>9. Slopes of Parametric Curves</b> <span>Stewart 10.2</span></div><p>Find the slope of the tangent line to the curve $x = t^2 + 1$, $y = t^3 - 2t$ at $t = 2$. Then write the equation of the tangent line.</p>`,
      a: String.raw`Slope $\dfrac52$; tangent line $y - 4 = \dfrac52(x - 5)$`,
      w: String.raw`$$\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{3t^2 - 2}{2t}. \qquad \text{At } t = 2:\ \frac{12 - 2}{4} = \frac52.$$
<p>The point at $t = 2$: $x = 4 + 1 = 5$, $y = 8 - 4 = 4$. Tangent line: $y - 4 = \frac52(x - 5)$, i.e. $y = \frac52x - \frac{17}{2}$.</p>` },
    { n: 28, tags: ["final-review", "parametric-calculus", "slope"], src: [],
      prompt: String.raw`<p>Find the slope of the tangent line to the curve $x = 2t - 1$, $y = t^2 - 4t$ at $t = 3$.</p>`,
      a: String.raw`$1$`,
      w: String.raw`$$\frac{dy}{dx} = \frac{2t - 4}{2}. \qquad \text{At } t = 3:\ \frac{6 - 4}{2} = 1.$$
<p>(The point is $(5, -3)$.)</p>` },
    { n: 29, tags: ["final-review", "parametric-calculus", "slope", "trig", "circle"], src: [],
      prompt: String.raw`<p>Find the slope of the tangent line to the curve $x = \cos t$, $y = \sin t$ at $t = \dfrac{\pi}{4}$.</p>`,
      a: String.raw`$-1$`,
      w: String.raw`$$\frac{dy}{dx} = \frac{\cos t}{-\sin t} = -\cot t. \qquad \text{At } t = \tfrac{\pi}{4}:\ \frac{\sqrt2/2}{-\sqrt2/2} = -1.$$
<p>Check: the curve is the unit circle, and the tangent at $\big(\frac{\sqrt2}{2}, \frac{\sqrt2}{2}\big)$ is perpendicular to the radius (slope $1$), so its slope is $-1$.</p>` },
    { n: 30, tags: ["final-review", "polar-area", "cardioid", "half-angle"], src: [],
      fig: [{ img: "fig/p30.png", alt: "Figure for problem 30" }],
      prompt: String.raw`<div class="rev-sec"><b>10. Area in Polar Coordinates</b> <span>Stewart 10.4</span></div><p>Find the exact area of the shaded region: the part inside the cardioid $r = 3 + 3\cos\theta$ in the first quadrant.</p>`,
      a: String.raw`$A = \dfrac{27\pi}{8} + 9$`,
      w: String.raw`<p>The first quadrant is $0 \le \theta \le \frac{\pi}{2}$:</p>
$$A = \frac12\int_0^{\pi/2}(3 + 3\cos\theta)^2\,d\theta = \frac92\int_0^{\pi/2}\big(1 + 2\cos\theta + \cos^2\theta\big)\,d\theta.$$
<p>With $\cos^2\theta = \frac12(1 + \cos 2\theta)$:</p>
$$A = \frac92\Big[\frac{3\theta}{2} + 2\sin\theta + \frac{\sin 2\theta}{4}\Big]_0^{\pi/2} = \frac92\Big(\frac{3\pi}{4} + 2\Big) = \frac{27\pi}{8} + 9 \approx 19.60.$$` },
    { n: 31, tags: ["final-review", "polar-area", "rose", "half-angle"], src: [],
      fig: [{ img: "fig/p31.png", alt: "Figure for problem 31" }],
      prompt: String.raw`<p>Find the exact area of one petal of the rose $r = \cos(2\theta)$ (the shaded petal).</p>`,
      a: String.raw`$A = \dfrac{\pi}{8}$`,
      w: String.raw`<p>The petal on the positive $x$-axis runs between the zeros of $\cos 2\theta$: $\theta = -\frac{\pi}{4}$ to $\frac{\pi}{4}$.</p>
$$\begin{aligned}A &= \frac12\int_{-\pi/4}^{\pi/4}\cos^2(2\theta)\,d\theta = \frac14\int_{-\pi/4}^{\pi/4}(1 + \cos 4\theta)\,d\theta\\ &= \frac14\Big[\theta + \frac{\sin 4\theta}{4}\Big]_{-\pi/4}^{\pi/4} = \frac14\cdot\frac{\pi}{2} = \frac{\pi}{8}.\end{aligned}$$` },
    { n: 32, tags: ["final-review", "polar-area", "circle", "half-angle"], src: [],
      fig: [{ img: "fig/p32.png", alt: "Figure for problem 32" }],
      prompt: String.raw`<p>Find the exact area enclosed by the circle $r = 4\sin\theta$.</p>`,
      a: String.raw`$A = 4\pi$`,
      w: String.raw`<p>The circle is traced <b>once</b> for $0 \le \theta \le \pi$ (going to $2\pi$ would trace it twice and double the answer).</p>
$$\begin{aligned}A &= \frac12\int_0^{\pi}16\sin^2\theta\,d\theta = 4\int_0^{\pi}(1 - \cos 2\theta)\,d\theta\\ &= 4\Big[\theta - \frac{\sin 2\theta}{2}\Big]_0^{\pi} = 4\pi.\end{aligned}$$
<p>Check: $r = 4\sin\theta \iff x^2 + (y - 2)^2 = 4$, a circle of radius 2, and $\pi(2)^2 = 4\pi$.</p>` },
    ],
  };
})();
