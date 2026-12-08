/* Homework 7.8 — Improper Integrals (WebAssign, transcribed from the screenshots in img/).
 * Schema: see the header of assets/js/hw-engine.js. Answers match the graded submissions in the screenshots, except where
 * a note says otherwise (problem 1, t = 100 and t = 1000); img/p2_fig_*.png are clean copies of the option figures (selection and feedback removed). */
(function () {
  const R = String.raw;
  const CD = ["convergent", "divergent"];
  const det = R`Determine whether the integral is convergent or divergent. If it is convergent, evaluate it. (If the quantity diverges, write DIVERGES.)`;
  const cmp = R`Use the Comparison Theorem to determine whether the integral is convergent or divergent.`;
  window.HW = {
    id: "mat231-hw-7-8", sec: "7.8", title: "Improper Integrals", deck: null, quiz: null,
    intro: R`Type 1 (infinite interval): $\int_a^\infty f = \lim_{t\to\infty}\int_a^t f$. Both ends infinite: split at any point, $\int_{-\infty}^{\infty} = \int_{-\infty}^c + \int_c^\infty$, and <b>both</b> halves must converge.<br>Type 2 (discontinuity): $\int_a^b f = \lim_{t\to b^-}\int_a^t f$ if $f$ blows up at $b$ (likewise at $a$). Blow-up <b>inside</b> $[a, b]$: split there — easy to miss.<br>$p$-tests: $\int_1^\infty\frac{dx}{x^p}$ converges iff $p > 1$; $\;\int_0^1\frac{dx}{x^p}$ converges iff $p &lt; 1$.<br>Comparison: $0 \le f \le g$: $\int g$ converges ⇒ $\int f$ converges; $\int f$ diverges ⇒ $\int g$ diverges.`,
    problems: [
      { n: 1, tags: ["improper-integral", "type-1", "p-integral", "area", "limit"], src: ["p1_.png"],
        prompt: R`Find the area under the curve $y = \dfrac{29}{x^3}$ from $x = 1$ to $x = t$.`,
        parts: [
          { l: "A(t)", q: "Area as a function of $t$", a: R`$\dfrac{29}{2}\Big(1 - \dfrac1{t^2}\Big)$`,
            w: R`<p>$$\int_1^t 29x^{-3}\,dx = \Big[-\frac{29}{2x^2}\Big]_1^t = \frac{29}2 - \frac{29}{2t^2}.$$</p>` },
          { l: "t = 10", q: R`Evaluate the area under the curve for $t = 10$`, a: "$14.355$", w: R`<p>$14.5(1 - 0.01) = 14.355$.</p>` },
          { l: "t = 100", q: R`$t = 100$`, a: "$14.49855$",
            w: R`<p>$14.5(1 - 0.0001) = 14.5 - 0.00145 = 14.49855$.</p>
              <p class="src-note">The screenshot shows 14.4985 (last digit dropped), accepted within WebAssign's tolerance.</p>` },
          { l: "t = 1000", q: R`$t = 1000$`, a: R`$14.4999855$`,
            w: R`<p>$14.5(1 - 10^{-6}) = 14.4999855$.</p>
              <p class="src-note">The screenshot shows <b>14.99985</b> entered and marked correct. That is a typo (an extra 9 in place of the 4); WebAssign's tolerance let it through. The correct value is 14.4999855.</p>` },
          { l: "total", q: R`Find the total area under this curve for $x \ge 1$.`, a: R`$\dfrac{29}{2}$`,
            w: R`<p>$\lim_{t\to\infty}\frac{29}{2}\big(1 - \frac1{t^2}\big) = \frac{29}2$. ($p = 3 > 1$.)</p>` },
        ] },
      { n: 2, tags: ["improper-integral", "type-1", "p-integral", "graph-check", "limit"], src: ["p2_a.png", "p2_b.png", "p2_c.png"],
        fig: [{ img: "img/p2_fig_a.png", alt: "Figures A.1–A.4: candidate plots of f and g in the window [0, 10] by [0, 1]", wide: true }, { img: "img/p2_fig_b.png", alt: "Figures A.5–A.8: candidate plots of f and g in the window [0, 100] by [0, 1]", wide: true }],
        prompt: R`A graphing calculator is recommended. Graph the functions $f(x) = \dfrac{0.95}{x^{1.1}}$ and $g(x) = \dfrac{0.95}{x^{0.9}}$ in the viewing rectangles $[0, 10]$ by $[0, 1]$ and $[0, 100]$ by $[0, 1]$.`,
        parts: [
          { l: "a: [0,10]", q: R`Viewing window $[0, 10]$ by $[0, 1]$: (Select the correct figure.)`, opts: ["Figure A.1", "Figure A.2", "Figure A.3", "Figure A.4"], key: 0,
            w: R`<p>Both are decreasing power functions, equal ($0.95$) at $x = 1$. For $x > 1$, $x^{1.1} > x^{0.9}$, so $f &lt; g$: the black $f$ lies <em>below</em> the blue $g$ to the right of 1. Figure A.1.</p>` },
          { l: "a: [0,100]", q: R`Viewing window $[0, 100]$ by $[0, 1]$: (Select the correct figure.)`, opts: ["Figure A.5", "Figure A.6", "Figure A.7", "Figure A.8"], key: 3,
            w: R`<p>Same shape on a wider window: drops fast near $x = 1$, then hugs the axis with $f$ under $g$. Figure A.8.</p>` },
          { l: "b: F", q: R`Find the areas under the graphs of $f$ and $g$ from $x = 1$ to $x = t$. Area under $f$:`, a: R`$9.5\big(1 - t^{-0.1}\big)$`,
            w: R`<p>$$\int_1^t 0.95x^{-1.1}dx = \Big[\frac{0.95\,x^{-0.1}}{-0.1}\Big]_1^t = 9.5\big(1 - t^{-0.1}\big).$$</p>` },
          { l: "b: G", q: R`Area under $g$:`, a: R`$9.5\big(t^{0.1} - 1\big)$`,
            w: R`<p>$$\int_1^t 0.95x^{-0.9}dx = \Big[\frac{0.95\,x^{0.1}}{0.1}\Big]_1^t = 9.5\big(t^{0.1} - 1\big).$$</p>` },
          { l: "b: table", q: R`Evaluate for $t = 10, 100, 10^4, 10^6, 10^{10}, 10^{20}$. (Two decimal places.)`,
            a: `<table class="tbl"><tr><th>$t$</th><th>$F(t)$</th><th>$G(t)$</th></tr><tr><td>$10$</td><td>1.95</td><td>2.46</td></tr><tr><td>$100$</td><td>3.51</td><td>5.56</td></tr><tr><td>$10^4$</td><td>5.72</td><td>14.36</td></tr><tr><td>$10^6$</td><td>7.11</td><td>28.32</td></tr><tr><td>$10^{10}$</td><td>8.55</td><td>85.50</td></tr><tr><td>$10^{20}$</td><td>9.41</td><td>940.50</td></tr></table>`,
            w: R`<p>$t^{0.1}$ for $t = 10^k$ is $10^{k/10}$: e.g. $t = 10^{10}$ gives $t^{0.1} = 10$, so $F = 9.5(1 - 0.1) = 8.55$ and $G = 9.5(10 - 1) = 85.5$. $F$ creeps toward 9.5; $G$ keeps growing.</p>` },
          { l: "c: f", q: R`Find the total area under each curve for $x \ge 1$, if it exists. (One decimal place.) Under $f$:`, a: "$9.5$",
            w: R`<p>$t^{-0.1} \to 0$, so $F(t) \to 9.5$: converges ($p = 1.1 > 1$).</p>` },
          { l: "c: g", q: R`Under $g$:`, a: R`$\infty$ (diverges)`,
            w: R`<p>$t^{0.1} \to \infty$: diverges ($p = 0.9 \le 1$). The two curves look almost the same, yet one area is finite and the other isn't — slowly.</p>` },
        ] },
      { n: 3, tags: ["improper-integral", "type-1", "exponential", "convergent"], src: ["p3_.png"],
        prompt: det + R`$$\int_0^\infty e^{-5x}\,dx$$`,
        a: R`$\dfrac15$`,
        w: R`<p>$$\lim_{t\to\infty}\Big[-\frac15e^{-5x}\Big]_0^t = \lim_{t\to\infty}\Big(\frac15 - \frac15e^{-5t}\Big) = \frac15.$$</p>` },
      { n: 4, tags: ["improper-integral", "type-1", "p-integral", "convergent"], src: ["p4_.png"],
        prompt: det + R`$$\int_6^\infty\frac{1}{(x - 5)^{3/2}}\,dx$$`,
        a: R`$2$`,
        w: R`<p>$$\lim_{t\to\infty}\Big[-2(x - 5)^{-1/2}\Big]_6^t = \lim_{t\to\infty}\Big(2 - \frac{2}{\sqrt{t - 5}}\Big) = 2.$$</p>` },
      { n: 5, tags: ["improper-integral", "type-1", "substitution", "convergent"], src: ["p5_.png"],
        prompt: det + R`$$\int_{-\infty}^0\frac{x}{(x^2 + 4)^3}\,dx$$`,
        a: R`$-\dfrac1{64}$`,
        w: R`<p>$u = x^2 + 4$: $\int\frac{x\,dx}{(x^2+4)^3} = -\frac{1}{4(x^2+4)^2}$.</p>
          <p>$$\lim_{t\to-\infty}\Big[-\frac{1}{4(x^2+4)^2}\Big]_t^0 = -\frac1{64} - 0 = -\frac1{64}.$$</p>` },
      { n: 6, tags: ["improper-integral", "type-1", "doubly-infinite", "odd-function", "substitution", "convergent"], src: ["p6_.png"],
        prompt: det + R`$$\int_{-\infty}^\infty 17xe^{-x^2}\,dx$$`,
        a: R`$0$`,
        w: R`<p>Split at 0 and check each half separately: $\int_0^\infty 17xe^{-x^2}dx = \lim_{t\to\infty}\Big[-\frac{17}2e^{-x^2}\Big]_0^t = \frac{17}{2}$, and by the same computation $\int_{-\infty}^0 = -\frac{17}2$.</p>
          <p>Both halves converge, so the integral converges to $\frac{17}2 - \frac{17}2 = 0$. (Symmetry alone isn't enough — $\int_{-\infty}^\infty x\,dx$ diverges even though it's odd.)</p>` },
      { n: 7, tags: ["improper-integral", "type-1", "logarithm", "substitution", "divergent"], src: ["p7_.png"],
        prompt: det + R`$$\int_1^\infty 65\,\frac{\ln(x)}{x}\,dx$$`,
        a: "DIVERGES",
        w: R`<p>$u = \ln x$: $\int\frac{\ln x}{x}dx = \frac{(\ln x)^2}{2}$. $\;\lim_{t\to\infty}\frac{65(\ln t)^2}{2} = \infty$.</p>` },
      { n: 8, tags: ["improper-integral", "type-1", "exponential", "substitution", "radical", "convergent"], src: ["p8_.png"],
        prompt: det + R`$$\int_1^\infty 17\,\frac{e^{-\sqrt x}}{\sqrt x}\,dx$$`,
        a: R`$\dfrac{34}{e}$`,
        w: R`<p>$u = \sqrt x$, $du = \frac{dx}{2\sqrt x}$: $\int\frac{e^{-\sqrt x}}{\sqrt x}dx = -2e^{-\sqrt x}$.</p>
          <p>$$17\lim_{t\to\infty}\big[-2e^{-\sqrt x}\big]_1^t = 17\big(0 + 2e^{-1}\big) = \frac{34}{e}.$$</p>` },
      { n: 9, tags: ["improper-integral", "type-1", "logarithm", "substitution", "convergent"], src: ["p9_.png"],
        prompt: R`Consider the following. $$\int_e^\infty\frac{11}{x(\ln x)^3}\,dx$$`,
        parts: [
          { l: "C/D", q: "Determine whether the integral is convergent or divergent.", opts: CD, key: 0 },
          { l: "value", q: "If it is convergent, evaluate it. (If the quantity diverges, write DIVERGES.)", a: R`$\dfrac{11}{2}$`,
            w: R`<p>$u = \ln x$, $du = \frac{dx}x$, $x = e \to u = 1$: $\;11\int_1^\infty u^{-3}du = 11\Big[-\frac{1}{2u^2}\Big]_1^\infty = \frac{11}2$.</p>` },
        ] },
      { n: 10, tags: ["improper-integral", "type-1", "substitution", "radical", "divergent"], src: ["p10_.png"],
        prompt: det + R`$$\int_0^\infty\frac{x^2}{\sqrt{3 + x^3}}\,dx$$`,
        a: "DIVERGES",
        w: R`<p>$u = 3 + x^3$, $du = 3x^2dx$: $\int\frac{x^2dx}{\sqrt{3+x^3}} = \frac23\sqrt{3 + x^3} \to \infty$ as $x \to \infty$.</p>` },
      { n: 11, tags: ["improper-integral", "type-2", "radical", "convergent"], src: ["p11_.png"],
        prompt: R`Determine whether the integral is convergent or divergent. If it is convergent, evaluate it. (If the quantity diverges, enter DIVERGES.) $$\int_{-2}^{14}\frac{8}{\sqrt[4]{x + 2}}\,dx$$`,
        a: R`$\dfrac{256}{3}$`,
        w: R`<p>Blows up at the left end $x = -2$. $\int 8(x+2)^{-1/4}dx = \frac{32}{3}(x + 2)^{3/4}$.</p>
          <p>$$\lim_{t\to-2^+}\Big[\frac{32}3(x+2)^{3/4}\Big]_t^{14} = \frac{32}{3}\cdot 16^{3/4} - 0 = \frac{32}3\cdot 8 = \frac{256}{3}.$$</p>` },
      { n: 12, tags: ["improper-integral", "type-2", "interior-discontinuity", "p-integral", "divergent"], src: ["p12_.png"],
        prompt: det + R`$$\int_{-2}^3\frac{6}{x^4}\,dx$$`,
        a: "DIVERGES",
        w: R`<p>Trap: $\frac6{x^4}$ blows up at $x = 0$, <b>inside</b> $[-2, 3]$. Split: $\int_0^3\frac{6}{x^4}dx = \lim_{t\to0^+}\Big[-\frac{2}{x^3}\Big]_t^3 = \lim\Big(-\frac{2}{27} + \frac{2}{t^3}\Big) = \infty$.</p>
          <p>One divergent piece is enough. (Blindly using $-\frac2{x^3}$ from $-2$ to $3$ would give a finite, wrong number.)</p>` },
      { n: 13, tags: ["improper-integral", "type-2", "inverse-trig", "convergent"], src: ["p13_.png"],
        prompt: det + R`$$\int_0^1\frac{9}{\sqrt{1 - x^2}}\,dx$$`,
        a: R`$\dfrac{9\pi}{2}$`,
        w: R`<p>Blows up at $x = 1$. $\;9\lim_{t\to1^-}\big[\arcsin x\big]_0^t = 9\cdot\frac\pi2$.</p>` },
      { n: 14, tags: ["improper-integral", "type-2", "interior-discontinuity", "radical", "convergent"], src: ["p14_.png"],
        prompt: det + R`$$\int_0^9\frac{3}{\sqrt[3]{x - 1}}\,dx$$`,
        a: R`$\dfrac{27}{2}$`,
        w: R`<p>Blows up at $x = 1$, inside $[0, 9]$: split there. $\int 3(x - 1)^{-1/3}dx = \frac92(x - 1)^{2/3}$.</p>
          <p>$\int_0^1 = \lim_{t\to1^-}\frac92\big[(t-1)^{2/3} - (-1)^{2/3}\big] = \frac92(0 - 1) = -\frac92$.</p>
          <p>$\int_1^9 = \frac92\big[8^{2/3} - 0\big] = \frac92\cdot4 = 18$. Both converge: total $18 - \frac92 = \frac{27}{2}$.</p>` },
      { n: 15, tags: ["improper-integral", "comparison-test", "type-1", "convergent"], src: ["p15_.png"],
        prompt: R`Consider the following. $$\int_0^\infty\frac{15x}{x^3 + 1}\,dx$$` + cmp,
        opts: CD, key: 0,
        w: R`<p>Near 0 the integrand is bounded (no problem on $[0, 1]$). For $x \ge 1$: $\frac{15x}{x^3 + 1} &lt; \frac{15x}{x^3} = \frac{15}{x^2}$, and $\int_1^\infty\frac{15}{x^2}dx$ converges ($p = 2$). Convergent.</p>` },
      { n: 16, tags: ["improper-integral", "comparison-test", "type-1", "logarithm", "divergent"], src: ["p16_.png"],
        prompt: R`Consider the following. $$\int_2^\infty\frac{1}{x - \ln(x)}\,dx$$` + cmp,
        opts: CD, key: 1,
        w: R`<p>$\ln x > 0$ for $x \ge 2$, so $x - \ln x &lt; x$ and $\frac{1}{x - \ln x} > \frac1x$. $\int_2^\infty\frac{dx}x$ diverges, so the bigger one does too. Divergent.</p>` },
      { n: 17, tags: ["improper-integral", "comparison-test", "type-1", "radical", "divergent"], src: ["p17_.png"],
        prompt: R`Consider the following. $$\int_1^\infty\frac{x + 1}{\sqrt{x^4 - x}}\,dx$$` + cmp,
        opts: CD, key: 1,
        w: R`<p>$\sqrt{x^4 - x} &lt; \sqrt{x^4} = x^2$ and $x + 1 > x$, so $\frac{x + 1}{\sqrt{x^4 - x}} > \frac{x}{x^2} = \frac1x$. Divergent.</p>
          <p>(It is also improper at $x = 1$, where $x^4 - x = 0$; that end behaves like $\frac{2}{\sqrt{3(x-1)}}$, which is integrable — the divergence comes from $\infty$.)</p>` },
      { n: 18, tags: ["improper-integral", "comparison-test", "type-2", "p-integral", "trig", "divergent"], src: ["p18_.png"],
        prompt: R`Consider the following. $$\int_0^1\frac{\sec^2(x)}{x\sqrt x}\,dx$$` + cmp,
        opts: CD, key: 1,
        w: R`<p>$\sec^2x \ge 1$, so $\frac{\sec^2x}{x^{3/2}} \ge \frac{1}{x^{3/2}}$, and $\int_0^1 x^{-3/2}dx$ diverges ($p = \frac32 \ge 1$ at 0). Divergent.</p>` },
      { n: 19, tags: ["improper-integral", "comparison-test", "type-2", "p-integral", "trig", "convergent"], src: ["p19_.png"],
        prompt: R`Consider the following. $$\int_0^\pi\frac{\sin^2(x)}{\sqrt x}\,dx$$` + cmp,
        opts: CD, key: 0,
        w: R`<p>$0 \le \frac{\sin^2x}{\sqrt x} \le \frac1{\sqrt x}$ and $\int_0^\pi x^{-1/2}dx = 2\sqrt\pi$ converges ($p = \frac12 &lt; 1$ at 0). Convergent.</p>
          <p>(In fact $\frac{\sin^2 x}{\sqrt x} \approx x^{3/2} \to 0$ at 0, so it isn't even really improper.)</p>` },
    ],
  };
})();
