/* Homework 7.7 — Approximate Integration (WebAssign, transcribed from the screenshots in img/).
 * Schema: see the header of assets/js/hw-engine.js. Answers match the graded submissions in the screenshots;
 * img/pN_fig.png are clean copies of the given figures. Tables are typed in as HTML.
 * Values read off a graph (problems 1, 8, 9) are readings that reproduce the accepted answers — check them against the figure. */
(function () {
  const R = String.raw;
  const UO = (s) => [`$${s}$ is an underestimate`, `$${s}$ is an overestimate`];
  const tbl = (head, rows) => `<table class="tbl"><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
  const READ = `<p class="src-note">Graph readings: chosen to reproduce the accepted answer; the figure is small, so treat the last digit as approximate.</p>`;
  window.HW = {
    id: "mat231-hw-7-7", sec: "7.7", title: "Approximate Integration", deck: null, quiz: null,
    intro: R`$\Delta x = \frac{b - a}{n}$, $x_i = a + i\Delta x$.<br>$L_n = \Delta x\sum_{i=0}^{n-1}f(x_i)$, $\;R_n = \Delta x\sum_{i=1}^{n}f(x_i)$, $\;M_n = \Delta x\sum f(\bar x_i)$ (midpoints), $\;T_n = \frac{\Delta x}{2}\big[f(x_0) + 2f(x_1) + \dots + 2f(x_{n-1}) + f(x_n)\big] = \frac{L_n + R_n}{2}$.<br>Simpson ($n$ even): $S_n = \frac{\Delta x}{3}\big[f(x_0) + 4f(x_1) + 2f(x_2) + 4f(x_3) + \dots + 4f(x_{n-1}) + f(x_n)\big]$.<br>Over/under: $f$ increasing → $L$ under, $R$ over. $f$ concave up → $T$ over, $M$ under (concave down: the reverse). Error bounds: $|E_T| \le \frac{K(b-a)^3}{12n^2}$, $|E_M| \le \frac{K(b-a)^3}{24n^2}$ with $|f''| \le K$; $|E_S| \le \frac{K(b-a)^5}{180n^4}$ with $|f^{(4)}| \le K$.`,
    problems: [
      { n: 1, tags: ["approximate-integration", "riemann-sums", "trapezoidal-rule", "midpoint-rule", "concavity", "graph-reading"], src: ["p1_a.png", "p1_b.png", "p1_c.png"], fig: [{ img: "img/p1_fig.png", alt: "Graph of an increasing, concave-down f on [0, 4]: f(0) = 1, f(2) = 5, f(4) = 7" }],
        prompt: R`Let $I = \displaystyle\int_0^4 f(x)\,dx$, where $f$ is the function whose graph is shown.`,
        parts: [
          { l: "a: L₂", q: R`Use the graph to find $L_2$.`, a: "$12$",
            w: R`<p>$n = 2$, $\Delta x = 2$, nodes $0, 2, 4$ with $f(0) = 1$, $f(2) = 5$, $f(4) = 7$; midpoints $1, 3$ with $f(1) + f(3) \approx 9.6$ (about $3.2 + 6.4$).</p>
              <p>$L_2 = 2\,[f(0) + f(2)] = 2(1 + 5) = 12$.</p>${READ}` },
          { l: "a: R₂", q: R`$R_2$`, a: "$24$", w: R`<p>$R_2 = 2\,[f(2) + f(4)] = 2(5 + 7) = 24$.</p>` },
          { l: "a: M₂", q: R`$M_2$`, a: "$19.2$", w: R`<p>$M_2 = 2\,[f(1) + f(3)] \approx 2(9.6) = 19.2$.</p>` },
          { l: "b: L₂", q: R`Are these underestimates or overestimates of $I$?`, opts: UO("L_2"), key: 0,
            w: R`<p>$f$ is increasing, so the left endpoint is the lowest point of each strip: underestimate.</p>` },
          { l: "b: R₂", q: R`$R_2$`, opts: UO("R_2"), key: 1, w: R`<p>Increasing → right endpoint is the highest point: overestimate.</p>` },
          { l: "b: M₂", q: R`$M_2$`, opts: UO("M_2"), key: 1,
            w: R`<p>$f$ is concave <b>down</b>, so the midpoint rectangle sits above the curve on average (the tangent line at the midpoint lies above the graph): overestimate.</p>` },
          { l: "c: T₂", q: R`Use the graph to find $T_2$.`, a: "$18$", w: R`<p>$T_2 = \frac{L_2 + R_2}{2} = \frac{12 + 24}{2} = 18$.</p>` },
          { l: "c: vs I", q: R`How does it compare with $I$? $\;T_2\ \square\ I$`, opts: ["$&lt;$", "$&gt;$", "$=$"], key: 0,
            w: R`<p>Concave down: the chords lie below the graph, so the trapezoids miss area. $T_2 &lt; I$.</p>` },
          { l: "d", q: R`For any value of $n$, list the numbers $L_n$, $R_n$, $M_n$, $T_n$ and $I$ in increasing order. (Comma-separated, using the variables.)`, a: R`$L_n,\ T_n,\ I,\ M_n,\ R_n$`,
            w: R`<p>Increasing: $L_n$ lowest, $R_n$ highest. Concave down: $T_n &lt; I &lt; M_n$. And $T_n = \frac{L_n + R_n}{2}$ sits above $L_n$, $M_n$ below $R_n$.</p>` },
        ] },
      { n: 2, tags: ["approximate-integration", "riemann-sums", "trapezoidal-rule", "midpoint-rule", "concavity"], src: ["p2_a.png", "p2_b.png"], fig: [{ img: "img/p2_fig.png", alt: "Graph of a decreasing, concave-up f on [0, 2], from y = 1 down to about 0.3" }],
        prompt: R`The left, right, trapezoidal, and midpoint rule approximations were used to estimate $\displaystyle\int_0^2 f(x)\,dx$, where $f$ is the function whose graph is shown. The estimates were $0.7812$, $0.8666$, $0.8632$, and $0.9520$, and the same number of subintervals were used in each case.`,
        parts: [
          { l: "a: Lₙ", q: R`Which rule produced which estimate? $\;L_n =$`, a: "$0.9520$",
            w: R`<p>$f$ is decreasing and concave up. Decreasing: $R_n &lt; I &lt; L_n$, so $L_n$ is the largest (0.9520) and $R_n$ the smallest (0.7812).</p>` },
          { l: "a: Rₙ", q: R`$R_n =$`, a: "$0.7812$" },
          { l: "a: Tₙ", q: R`$T_n =$`, a: "$0.8666$",
            w: R`<p>Check: $T_n = \frac{L_n + R_n}{2} = \frac{0.9520 + 0.7812}{2} = 0.8666$. ✓ (Concave up also puts $T_n$ above $I$.)</p>` },
          { l: "a: Mₙ", q: R`$M_n =$`, a: "$0.8632$", w: R`<p>The one left over; concave up puts $M_n$ below $I$.</p>` },
          { l: "b: low", q: R`Between which two approximations does the true value of $\int_0^2 f(x)\,dx$ lie? $\;$smaller value`, a: "$0.8632$" },
          { l: "b: high", q: R`larger value`, a: "$0.8666$", w: R`<p>Concave up: $M_n &lt; I &lt; T_n$, so $0.8632 &lt; I &lt; 0.8666$.</p>` },
        ] },
      { n: 3, tags: ["approximate-integration", "trapezoidal-rule", "midpoint-rule", "concavity", "error-bound"], src: ["p3_.png"],
        prompt: R`Estimate $\displaystyle\int_0^1 13\cos(x^2)\,dx$ using the Trapezoidal Rule and the Midpoint Rule, each with $n = 4$. (Round your answers to six decimal places.)`,
        parts: [
          { l: "a", q: "the Trapezoidal Rule", a: "$11.644866$",
            w: R`<p>$\Delta x = 0.25$, nodes $0, 0.25, 0.5, 0.75, 1$:
              $$T_4 = \frac{0.25}{2}\,13\big[\cos 0 + 2\cos(0.0625) + 2\cos(0.25) + 2\cos(0.5625) + \cos 1\big] \approx 11.644866.$$</p>` },
          { l: "b", q: "the Midpoint Rule", a: "$11.815788$",
            w: R`<p>Midpoints $0.125, 0.375, 0.625, 0.875$:
              $$M_4 = 0.25\cdot13\big[\cos(0.015625) + \cos(0.140625) + \cos(0.390625) + \cos(0.765625)\big] \approx 11.815788.$$</p>` },
          { l: "T₄", q: "From a graph of the integrand, decide whether your answers are underestimates or overestimates.", opts: UO("T_4"), key: 0,
            w: R`<p>$13\cos(x^2)$ is concave down on $[0, 1]$ ($f'' = -26\big(\sin x^2 + 2x^2\cos x^2\big) &lt; 0$ there). Concave down → $T$ under, $M$ over.</p>` },
          { l: "M₄", q: "the Midpoint Rule", opts: UO("M_4"), key: 1 },
          { l: "bounds", q: R`What can you conclude about the true value of the integral? (six decimal places) $\;\square &lt; \int_0^1 13\cos(x^2)\,dx &lt; \square$`, a: R`$11.644866 &lt; I &lt; 11.815788$`,
            w: R`<p>$T_4 &lt; I &lt; M_4$. (The actual value is $\approx 11.758815$.)</p>` },
        ] },
      { n: 4, tags: ["approximate-integration", "trapezoidal-rule", "midpoint-rule", "simpsons-rule", "radical"], src: ["p4_.png"],
        prompt: R`Use the trapezoidal rule, the midpoint rule, and Simpson's rule to approximate the given integral with the specified value of $n$. (Round your answers to six decimal places.) $$\int_2^5\sin(\sqrt x)\,dx, \qquad n = 6$$`,
        parts: [
          { l: "a", q: "the trapezoidal rule", a: "$2.795553$",
            w: R`<p>$\Delta x = \frac{5 - 2}{6} = 0.5$, nodes $2, 2.5, \dots, 5$:
              $$T_6 = \frac{0.5}{2}\big[f(2) + 2f(2.5) + 2f(3) + 2f(3.5) + 2f(4) + 2f(4.5) + f(5)\big] \approx 2.795553.$$</p>` },
          { l: "b", q: "the midpoint rule", a: "$2.801576$",
            w: R`<p>Midpoints $2.25, 2.75, \dots, 4.75$: $M_6 = 0.5\sum f(\bar x_i) \approx 2.801576$.</p>` },
          { l: "c", q: "Simpson's rule", a: "$2.799543$",
            w: R`<p>$$S_6 = \frac{0.5}{3}\big[f(2) + 4f(2.5) + 2f(3) + 4f(3.5) + 2f(4) + 4f(4.5) + f(5)\big] \approx 2.799543.$$</p>
              <p>Shortcut: $S_{2n} = \frac{T_n + 2M_n}{3}$ — here with $n = 3$, not 6, so compute it directly. (Actual value $\approx 2.799570$.)</p>` },
        ] },
      { n: 5, tags: ["approximate-integration", "trapezoidal-rule", "midpoint-rule", "simpsons-rule", "trig"], src: ["p5_.png"],
        prompt: R`Use the trapezoidal rule, the midpoint rule, and Simpson's rule to approximate the given integral with the specified value of $n$. (Round your answers to six decimal places.) $$\int_4^6\frac{\sin(t)}{t}\,dt, \qquad n = 4$$`,
        parts: [
          { l: "a", q: "the trapezoidal rule", a: "$-0.327589$",
            w: R`<p>$\Delta t = 0.5$, nodes $4, 4.5, 5, 5.5, 6$:
              $$T_4 = 0.25\Big[\frac{\sin 4}{4} + 2\frac{\sin 4.5}{4.5} + 2\frac{\sin 5}{5} + 2\frac{\sin 5.5}{5.5} + \frac{\sin 6}{6}\Big] \approx -0.327589.$$</p>
              <p>(Calculator in <b>radians</b>.)</p>` },
          { l: "b", q: "the midpoint rule", a: "$-0.336483$",
            w: R`<p>Midpoints $4.25, 4.75, 5.25, 5.75$: $M_4 = 0.5\sum\frac{\sin\bar t_i}{\bar t_i} \approx -0.336483$.</p>` },
          { l: "c", q: "Simpson's rule", a: "$-0.333563$",
            w: R`<p>$$S_4 = \frac{0.5}{3}\Big[\frac{\sin 4}{4} + 4\frac{\sin 4.5}{4.5} + 2\frac{\sin 5}{5} + 4\frac{\sin 5.5}{5.5} + \frac{\sin 6}{6}\Big] \approx -0.333563.$$</p>
              <p>(Actual value $\approx -0.333516$.)</p>` },
        ] },
      { n: 6, tags: ["approximate-integration", "simpsons-rule", "area", "applied", "data-table"], src: ["p6_a.png", "p6_b.png"], fig: [{ img: "img/p6_fig.png", alt: "Kidney-shaped pool; widths at 3 m intervals: 6.2, 7.2, 6.8, 5.6, 5.0, 4.8, 4.8 (0 at both ends)" }],
        prompt: R`The widths (in meters) of a kidney-shaped swimming pool were measured at 3-meter intervals as indicated in the figure. Let $x$ represent the distance from the left end of the pool and let $w(x)$ be the width of the pool at $x$. Use Simpson's rule with $n = 8$ to set up an integral of the form $\int_a^b w\,dx \approx S_n$ that can be used to estimate the area of the pool in square meters. Determine each of the following values.`,
        parts: [
          { l: "a", q: "$a =$", a: "$0$" },
          { l: "b", q: "$b =$", a: "$24$", w: R`<p>8 intervals of 3 m.</p>` },
          { l: "Δx", q: R`$\Delta x =$`, a: "$3$" },
          { l: "nodes", q: R`$x_0, x_1, \dots, x_8$`, a: R`$0,\ 3,\ 6,\ 9,\ 12,\ 15,\ 18,\ 21,\ 24$` },
          { l: "area", q: R`Use Simpson's rule with $n = 8$ to estimate the area of the pool. (Round your answer to the nearest square meter.)`, a: R`$126.4\ \text{m}^2$ (entered and accepted as 126.4; to the nearest m², 126)`,
            w: R`<p>The pool closes to a point at both ends: $w(0) = w(24) = 0$. Interior widths $6.2, 7.2, 6.8, 5.6, 5.0, 4.8, 4.8$.
              $$S_8 = \frac33\big[0 + 4(6.2) + 2(7.2) + 4(6.8) + 2(5.6) + 4(5.0) + 2(4.8) + 4(4.8) + 0\big]$$
              $$= 24.8 + 14.4 + 27.2 + 11.2 + 20 + 9.6 + 19.2 = 126.4\ \text{m}^2.$$</p>` },
        ] },
      { n: 7, tags: ["approximate-integration", "simpsons-rule", "distance", "applied", "data-table"], src: ["p7_.png"],
        prompt: R`A radar gun was used to record the speed of a runner during the first 5 seconds of a race (see the table). Use Simpson's Rule to estimate the distance the runner covered during those 5 seconds. (Round your answer to three decimal places.)` +
          tbl(["$t$ (s)", "$v$ (m/s)", "$t$ (s)", "$v$ (m/s)"], [["0", "0", "3.0", "10.59"], ["0.5", "4.63", "3.5", "10.67"], ["1.0", "7.32", "4.0", "10.76"], ["1.5", "8.84", "4.5", "10.89"], ["2.0", "9.77", "5.0", "10.89"], ["2.5", "10.26", "", ""]]),
        a: R`$44.822\ \text{m}$`,
        w: R`<p>Distance $= \int_0^5 v\,dt$. Use every data point: $\Delta t = 0.5$, $n = 10$ (even, so Simpson applies).
          $$S_{10} = \frac{0.5}{3}\big[0 + 4(4.63) + 2(7.32) + 4(8.84) + 2(9.77) + 4(10.26) + 2(10.59) + 4(10.67) + 2(10.76) + 4(10.89) + 10.89\big]$$</p>
          <p>Odd-position sum $4(4.63 + 8.84 + 10.26 + 10.67 + 10.89) = 4(45.29) = 181.16$; even-position sum $2(7.32 + 9.77 + 10.59 + 10.76) = 2(38.44) = 76.88$; ends $10.89$. Total $268.93$, times $\frac{0.5}{3}$: $44.822$ m.</p>` },
      { n: 8, tags: ["approximate-integration", "simpsons-rule", "velocity", "applied", "graph-reading"], src: ["p8_.png"], fig: [{ img: "img/p8_fig.png", alt: "Graph of acceleration a(t) in ft/s² for 0 ≤ t ≤ 6, rising from 0 to a peak near 13 at t ≈ 4, back to 0 at t = 6" }],
        prompt: R`The graph of the acceleration $a(t)$ of a car, measured in ft/s², is shown. Use Simpson's rule with $n = 6$ to estimate the increase in the velocity (in ft/s) of the car during the 6-second time interval. (Round your answer to two decimal places.)`,
        a: R`$37.73\ \text{ft/s}$`,
        w: R`<p>$\Delta v = \int_0^6 a(t)\,dt$. $\Delta t = 1$. Readings: $a(0) = 0$, $a(1) \approx 0.6$, $a(2) \approx 4.1$, $a(3) \approx 9.8$, $a(4) \approx 12.9$, $a(5) \approx 9.4$, $a(6) = 0$.
          $$S_6 = \frac13\big[0 + 4(0.6) + 2(4.1) + 4(9.8) + 2(12.9) + 4(9.4) + 0\big] = \frac{113.2}{3} \approx 37.73.$$</p>${READ}` },
      { n: 9, tags: ["approximate-integration", "simpsons-rule", "volume", "disk-method", "cylindrical-shells", "graph-reading"], src: ["p9_.png"], fig: [{ img: "img/p9_fig.png", alt: "Region under a curve from x = 2 to x = 10, peaking at y = 4 near x = 8" }],
        prompt: R`Use Simpson's rule with $n = 8$ to estimate the volume (in cubic units) of the solid obtained by rotating the region shown in the figure about the $x$-axis and the $y$-axis. (Round your answers to the nearest integer.)`,
        parts: [
          { l: "a", q: R`the $x$-axis`, a: R`$190$`,
            w: R`<p>$[2, 10]$, $\Delta x = 1$. Readings $f(2..10) = 0,\ 1.5,\ 1.9,\ 2.2,\ 3.0,\ 3.8,\ 4.0,\ 3.1,\ 0$.</p>
              <p>Disks: $V = \pi\int_2^{10}f(x)^2dx$:
              $$\frac\pi3\big[0 + 4(1.5^2) + 2(1.9^2) + 4(2.2^2) + 2(3.0^2) + 4(3.8^2) + 2(4.0^2) + 4(3.1^2) + 0\big] = \frac\pi3(181.78) \approx 190.$$</p>${READ}` },
          { l: "b", q: R`the $y$-axis`, a: R`$828$`,
            w: R`<p>Shells: $V = 2\pi\int_2^{10}x f(x)\,dx$, Simpson on $g(x) = x f(x)$: $g = 0,\ 4.5,\ 7.6,\ 11,\ 18,\ 26.6,\ 32,\ 27.9,\ 0$.
              $$\frac{2\pi}{3}\big[0 + 4(4.5) + 2(7.6) + 4(11) + 2(18) + 4(26.6) + 2(32) + 4(27.9) + 0\big] = \frac{2\pi}{3}(395.2) \approx 828.$$</p>` },
        ] },
      { n: 10, tags: ["approximate-integration", "simpsons-rule", "work", "applied", "data-table"], src: ["p10_.png"],
        prompt: R`The table shows values of a force function $f(x)$, where $x$ is measured in meters and $f(x)$ in newtons. Use Simpson's rule to estimate the work done by the force in moving an object a distance of 18 m.` +
          tbl(["$x$", "0", "3", "6", "9", "12", "15", "18"], [["$f(x)$", "9.8", "9.1", "8.7", "8.2", "7.7", "7.5", "7.2"]]),
        a: R`$149\ \text{J}$`,
        w: R`<p>$W = \int_0^{18}f(x)\,dx$, $\Delta x = 3$, $n = 6$:
          $$S_6 = \frac33\big[9.8 + 4(9.1) + 2(8.7) + 4(8.2) + 2(7.7) + 4(7.5) + 7.2\big] = 9.8 + 36.4 + 17.4 + 32.8 + 15.4 + 30 + 7.2 = 149.$$</p>` },
    ],
  };
})();
