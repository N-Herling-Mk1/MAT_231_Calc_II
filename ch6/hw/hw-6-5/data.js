/* Homework 6.5 — Average Value of a Function (WebAssign, transcribed from the screenshots in img/).
 * Schema: see the header of assets/js/hw-engine.js. Answers match the graded submissions in the screenshots;
 * img/pN_fig.png are clean copies of the figures (option graphs numbered 1–4, selections and feedback removed). */
(function () {
  const R = String.raw;
  const G = ["Graph 1", "Graph 2", "Graph 3", "Graph 4"];
  const fig = (n, alt) => [{ img: `img/p${n}_fig.png`, alt, wide: true }];
  const avg = (f, I) => R`Find the average value of the function on the given interval. $$${f}, \qquad ${I}$$`;
  window.HW = {
    id: "mat231-hw-6-5", sec: "6.5", title: "Average Value of a Function", deck: null, quiz: null,
    intro: R`$f_{\text{ave}} = \dfrac{1}{b - a}\displaystyle\int_a^b f(x)\,dx$. Mean Value Theorem for integrals: if $f$ is continuous there is a $c$ in $[a, b]$ with $f(c) = f_{\text{ave}}$ — the rectangle of height $f_{\text{ave}}$ on $[a,b]$ has the same area as the region under $f$.`,
    problems: [
      { n: 1, tags: ["average-value", "arctan"], src: ["p1_.png"],
        prompt: avg(R`g(t) = \frac{8}{1 + t^2}`, R`[0, 3]`),
        a: R`$g_{\text{ave}} = \dfrac83\arctan 3 \approx 3.331$`,
        w: R`<p>$$g_{\text{ave}} = \frac13\int_0^3 \frac{8}{1 + t^2}\,dt = \frac83\Big[\arctan t\Big]_0^3 = \frac83\arctan 3.$$</p>` },
      { n: 2, tags: ["average-value", "u-substitution", "exponential", "trig"], src: ["p2_.png"],
        prompt: avg(R`f(t) = e^{\sin t}\cos t`, R`\Big[0, \frac{\pi}{2}\Big]`),
        a: R`$f_{\text{ave}} = \dfrac{2}{\pi}(e - 1) \approx 1.094$`,
        w: R`<p>$u = \sin t$, $du = \cos t\,dt$, $u$: 0 to 1. $$f_{\text{ave}} = \frac{2}{\pi}\int_0^1 e^u\,du = \frac2\pi(e - 1).$$</p>` },
      { n: 3, tags: ["average-value", "u-substitution", "trig"], src: ["p3_.png"],
        prompt: avg(R`h(x) = 4\cos^4 x\,\sin x`, R`[0, \pi]`),
        a: R`$h_{\text{ave}} = \dfrac{8}{5\pi} \approx 0.509$`,
        w: R`<p>$u = \cos x$, $du = -\sin x\,dx$, $u$: 1 to $-1$. $$h_{\text{ave}} = \frac1\pi\int_{-1}^{1}4u^4\,du = \frac1\pi\cdot\frac85 = \frac{8}{5\pi}.$$</p>` },
      { n: 4, tags: ["average-value", "u-substitution", "logarithm"], src: ["p4_.png"],
        prompt: avg(R`h(u) = \frac{\ln u}{u}`, R`[1, 3]`),
        a: R`$h_{\text{ave}} = \dfrac{(\ln 3)^2}{4} \approx 0.302$`,
        w: R`<p>$w = \ln u$, $dw = du/u$. $$h_{\text{ave}} = \frac12\int_1^3\frac{\ln u}{u}\,du = \frac12\cdot\frac{(\ln 3)^2}{2} = \frac{(\ln3)^2}{4}.$$</p>` },
      { n: 5, tags: ["average-value", "mean-value-theorem-integrals", "polynomial", "sketch-region"], src: ["p5_.png"], fig: fig(5, "Four candidate rectangles over the graph of (x − 5)² on [3, 6], numbered 1–4"),
        prompt: R`Consider $f(x) = (x - 5)^2$ on $[3, 6]$.`,
        parts: [
          { l: "(a)", q: R`Find the average value $f_{\text{ave}}$ of $f$ on the given interval.`, a: "$1$",
            w: R`<p>$$f_{\text{ave}} = \frac13\int_3^6(x - 5)^2dx = \frac13\Big[\frac{(x-5)^3}{3}\Big]_3^6 = \frac19\big(1 - (-8)\big) = 1.$$</p>` },
          { l: "(b)", q: R`Find $c$ such that $f_{\text{ave}} = f(c)$.`, a: "$c = 4,\ 6$",
            w: R`<p>$(c - 5)^2 = 1 \Rightarrow c = 4$ or $c = 6$; both lie in $[3, 6]$.</p>` },
          { l: "(c)", q: "Sketch the graph of $f$ and a rectangle whose area is the same as the area under the graph of $f$. Which graph?", opts: G, key: 1,
            w: R`<p>The rectangle has base $[3, 6]$ and height $f_{\text{ave}} = 1$: Graph 2.</p>` },
        ] },
      { n: 6, tags: ["average-value", "mean-value-theorem-integrals", "polynomial", "cube-root", "sketch-region"], src: ["p6_.png"], fig: fig(6, "Four candidate rectangles over the graph of (x + 2)³ on [0, 2], numbered 1–4"),
        prompt: R`Consider $g(x) = (x + 2)^3$ on $[0, 2]$.`,
        parts: [
          { l: "(a)", q: R`Find the average value $g_{\text{ave}}$ of $g$ on the given interval.`, a: "$30$",
            w: R`<p>$$g_{\text{ave}} = \frac12\int_0^2 (x + 2)^3dx = \frac12\Big[\frac{(x+2)^4}{4}\Big]_0^2 = \frac{256 - 16}{8} = 30.$$</p>` },
          { l: "(b)", q: R`Find $c$ in the given interval such that $g_{\text{ave}} = g(c)$.`, a: R`$c = \sqrt[3]{30} - 2 \approx 1.107$`,
            w: R`<p>$(c + 2)^3 = 30 \Rightarrow c = \sqrt[3]{30} - 2 \approx 3.107 - 2 = 1.107$.</p>` },
          { l: "(c)", q: "Sketch the graph of $g$ and a rectangle whose base is the given interval and whose area is the same as the area under the graph of $g$. Which graph?", opts: G, key: 2,
            w: R`<p>$g$ rises from 8 to 64; the rectangle of height 30 crosses the curve near $x \approx 1.1$: Graph 3.</p>` },
        ] },
      { n: 7, tags: ["average-value", "mean-value-theorem-integrals", "trig", "double-angle", "sketch-region", "technology"], src: ["p7_.png"], fig: fig(7, "Four candidate rectangles over the graph of 10 sin x − 5 sin 2x on [0, π], numbered 1–4"),
        prompt: R`Consider $f(x) = 10\sin x - 5\sin(2x)$ on $[0, \pi]$.`,
        parts: [
          { l: "(a)", q: R`Find the average value $f_{\text{ave}}$ of $f$ on the given interval.`, a: R`$\dfrac{20}{\pi} \approx 6.366$`,
            w: R`<p>$$\frac1\pi\int_0^\pi(10\sin x - 5\sin 2x)\,dx = \frac1\pi\Big[-10\cos x + \tfrac52\cos2x\Big]_0^\pi = \frac1\pi\big[(10 + \tfrac52) - (-10 + \tfrac52)\big] = \frac{20}\pi.$$</p>` },
          { l: "(b)", q: R`Find $c$ in the given interval such that $f_{\text{ave}} = f(c)$ (three decimal places).`, a: "$c \\approx 1.238,\\ 2.808$",
            w: R`<p>Solve $10\sin c - 5\sin 2c = \frac{20}{\pi}$ numerically (graph or solver): $c \approx 1.238$ on the way up and $c \approx 2.808$ on the way down.</p>` },
          { l: "(c)", q: "Sketch the graph of $f$ and a rectangle whose base is the given interval and whose area is the same as the area under the graph of $f$. Which graph?", opts: G, key: 3,
            w: R`<p>$f$ is $0$ at both ends with a single hump near $x \approx 2.1$ of height about 13. The rectangle is the full base $[0, \pi]$ at height $\approx 6.4$: Graph 4.</p>` },
        ] },
      { n: 8, tags: ["average-value", "midpoint-rule", "graph-reading", "mean-value-theorem-integrals"], src: ["p8_.png"], fig: [{ img: "img/p8_fig.png", alt: "Velocity v (km/h) vs t (s): rises from 0, flattening to about 70 at t = 18" }],
        prompt: R`The graph of the velocity (in km/h) of a car that is accelerating is shown in the figure, where $t$ is measured in seconds.`,
        parts: [
          { l: "(a)", q: R`Use the Midpoint Rule with $n = 3$ to estimate the average velocity $v_{\text{ave}}$ (km/h) during the first 18 seconds.`, a: "$47.3$ km/h",
            w: R`<p>$\Delta t = 6$, midpoints $3, 9, 15$: from the graph $v(3) \approx 21$, $v(9) \approx 52$, $v(15) \approx 69$.</p>
                <p>$$v_{\text{ave}} = \frac1{18}\int_0^{18}v\,dt \approx \frac{6(21 + 52 + 69)}{18} = \frac{142}{3} \approx 47.3.$$</p>` },
          { l: "(b)", q: "At what time $t$ (in s) was the instantaneous velocity equal to the average velocity? (One decimal place.)", a: "$t \\approx 7.7$ s",
            w: R`<p>Read across from $v = 47.3$ on the graph: the curve reaches it between $t = 6$ ($v \approx 39$) and $t = 9$ ($v \approx 52$), at about $t = 7.7$.</p>` },
        ] },
      { n: 9, tags: ["average-value", "trig", "applied"], src: ["p9_.png"],
        prompt: R`In a certain city the temperature (in °F) $t$ hours after 9 a.m. was modeled by the function $$T(t) = 48 + 11\sin\Big(\frac{\pi t}{12}\Big).$$ Find the average temperature $T_{\text{ave}}$ (°F) during the period from 9 a.m. to 9 p.m. (Nearest degree.)`,
        a: "$55$ °F",
        w: R`<p>9 a.m. to 9 p.m. is $0 \le t \le 12$:
            $$T_{\text{ave}} = \frac1{12}\int_0^{12}\Big[48 + 11\sin\frac{\pi t}{12}\Big]dt = 48 + \frac{11}{12}\cdot\frac{12}{\pi}\Big[-\cos\frac{\pi t}{12}\Big]_0^{12} = 48 + \frac{22}{\pi} \approx 55.0.$$</p>` },
      { n: 10, tags: ["average-value", "density", "square-root", "applied"], src: ["p10_.png"],
        prompt: R`The linear density $\rho$ in a rod 5 m long is $\dfrac{10}{\sqrt{x + 4}}$ kg/m, where $x$ is measured in meters from one end of the rod. Find the average density $\rho_{\text{ave}}$ (in kg/m) of the rod.`,
        a: "$4$ kg/m",
        w: R`<p>$$\rho_{\text{ave}} = \frac15\int_0^5\frac{10}{\sqrt{x + 4}}\,dx = \frac15\Big[20\sqrt{x + 4}\Big]_0^5 = 4(3 - 2) = 4.$$</p>` },
    ],
  };
})();
