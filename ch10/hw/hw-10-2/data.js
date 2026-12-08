/* Homework 10.2 — Calculus with Parametric Curves (WebAssign, transcribed from the screenshots in img/).
 * Schema: see the header of assets/js/hw-engine.js. Answers match the graded submissions in the screenshots. */
(function () {
  const R = String.raw;
  const d3 = R`Find $\dfrac{dx}{dt}$, $\dfrac{dy}{dt}$, and $\dfrac{dy}{dx}$.`;
  const ht = R`Find the points on the curve where the tangent is horizontal or vertical. You may want to use a graph from a calculator or computer to check your work. (If an answer does not exist, write DNE.)`;
  const len = R`Find the exact length of the curve.`;
  window.HW = {
    id: "mat231-hw-10-2", sec: "10.2", title: "Calculus with Parametric Curves", deck: null, quiz: null,
    intro: R`$$\frac{dy}{dx} = \frac{dy/dt}{dx/dt}, \qquad \frac{d^2y}{dx^2} = \frac{\frac{d}{dt}\big(\frac{dy}{dx}\big)}{dx/dt}, \qquad L = \int_\alpha^\beta\sqrt{\Big(\frac{dx}{dt}\Big)^2 + \Big(\frac{dy}{dt}\Big)^2}\,dt$$ Horizontal tangent: $\frac{dy}{dt} = 0$ (with $\frac{dx}{dt} \ne 0$). Vertical tangent: $\frac{dx}{dt} = 0$ (with $\frac{dy}{dt} \ne 0$). The second derivative divides by $\frac{dx}{dt}$ <b>again</b> — not $\frac{d^2y/dt^2}{d^2x/dt^2}$. As in 8.1, exact-length problems are usually built so that the sum under the root is a perfect square.`,
    problems: [
      { n: 1, tags: ["parametric-calculus", "derivative", "polynomial"], src: ["p1_.png"],
        prompt: d3 + R`$$x = 6t^3 + 3t, \qquad y = 5t - 4t^2$$`,
        parts: [
          { l: "dx/dt", q: "", a: R`$18t^2 + 3$` },
          { l: "dy/dt", q: "", a: R`$5 - 8t$` },
          { l: "dy/dx", q: "", a: R`$\dfrac{5 - 8t}{18t^2 + 3}$`, w: R`<p>Divide: $\frac{dy/dt}{dx/dt}$.</p>` },
        ] },
      { n: 2, tags: ["parametric-calculus", "derivative", "product-rule", "exponential"], src: ["p2_.png"],
        prompt: d3 + R`$$x = 2te^t, \qquad y = 8t + \sin(t)$$`,
        parts: [
          { l: "dx/dt", q: "", a: R`$2e^t(1 + t)$`, w: R`<p>Product rule: $2e^t + 2te^t$.</p>` },
          { l: "dy/dt", q: "", a: R`$8 + \cos t$` },
          { l: "dy/dx", q: "", a: R`$\dfrac{8 + \cos t}{2e^t(1 + t)}$` },
        ] },
      { n: 3, tags: ["parametric-calculus", "tangent-line", "trig"], src: ["p3_.png"],
        prompt: R`Consider the following parametric curve. $$x = \sin(3t) + \cos(t), \qquad y = \cos(3t) - \sin(t)$$`,
        parts: [
          { l: "dy/dx", q: R`Find $\dfrac{dy}{dx}$.`, a: R`$\dfrac{-3\sin(3t) - \cos t}{3\cos(3t) - \sin t}$`,
            w: R`<p>$\frac{dx}{dt} = 3\cos 3t - \sin t$, $\frac{dy}{dt} = -3\sin 3t - \cos t$.</p>` },
          { l: "at π", q: R`Find the value of $\dfrac{dy}{dx}$ when $t = \pi$.`, a: R`$-\dfrac13$`,
            w: R`<p>$\sin 3\pi = 0$, $\cos 3\pi = -1$, $\sin\pi = 0$, $\cos\pi = -1$: $\dfrac{0 + 1}{-3 - 0} = -\dfrac13$.</p>` },
          { l: "tangent", q: R`Find the equation of the tangent to the curve at the point corresponding to the parameter value $t = \pi$.`, a: R`$y = -\dfrac13(x + 1) - 1$`,
            w: R`<p>Point: $x = 0 + (-1) = -1$, $y = -1 - 0 = -1$. Point-slope: $y + 1 = -\frac13(x + 1)$.</p>` },
        ] },
      { n: 4, tags: ["parametric-calculus", "second-derivative", "concavity"], src: ["p4_.png"],
        prompt: R`Find $\dfrac{dy}{dx}$ and $\dfrac{d^2y}{dx^2}$. $$x = t^2 + 1, \qquad y = t^2 + 3t$$`,
        parts: [
          { l: "dy/dx", q: "", a: R`$\dfrac{2t + 3}{2t}$`, w: R`<p>$\frac{dx}{dt} = 2t$, $\frac{dy}{dt} = 2t + 3$.</p>` },
          { l: "d²y/dx²", q: "", a: R`$\dfrac{-3}{4t^3}$`,
            w: R`<p>$\dfrac{d}{dt}\Big(\dfrac{2t + 3}{2t}\Big) = \dfrac{d}{dt}\Big(1 + \dfrac{3}{2t}\Big) = -\dfrac{3}{2t^2}$. Divide by $\frac{dx}{dt} = 2t$: $-\dfrac{3}{4t^3}$.</p>` },
          { l: "concave up", q: R`For which values of $t$ is the curve concave upward? (Write your answer using interval notation.)`, a: R`$(-\infty,\ 0)$`,
            w: R`<p>$-\frac{3}{4t^3} > 0 \iff t^3 &lt; 0 \iff t &lt; 0$.</p>` },
        ] },
      { n: 5, tags: ["parametric-calculus", "horizontal-tangent", "vertical-tangent", "polynomial"], src: ["p5_.png"],
        prompt: ht + R`$$x = t^3 - 3t, \qquad y = t^2 - 2$$`,
        parts: [
          { l: "horizontal", q: "horizontal tangent $(x, y) =$", a: R`$(0,\ -2)$`,
            w: R`<p>$\frac{dy}{dt} = 2t = 0$ at $t = 0$ (where $\frac{dx}{dt} = -3 \ne 0$): $(0, -2)$.</p>` },
          { l: "vertical (smaller x)", q: "$(x, y) =$", a: R`$(-2,\ -1)$`,
            w: R`<p>$\frac{dx}{dt} = 3t^2 - 3 = 0$ at $t = \pm1$ (where $\frac{dy}{dt} = \pm2 \ne 0$). $t = 1$: $(1 - 3, 1 - 2) = (-2, -1)$; $t = -1$: $(-1 + 3, -1) = (2, -1)$.</p>` },
          { l: "vertical (larger x)", q: "$(x, y) =$", a: R`$(2,\ -1)$` },
        ] },
      { n: 6, tags: ["parametric-calculus", "horizontal-tangent", "vertical-tangent", "exponential", "trig"], src: ["p6_.png"],
        prompt: R`Find the points on the curve where the tangent is horizontal or vertical. You may want to use a graph from a calculator or computer to check your work. (If an answer does not exist, enter DNE.) $$x = e^{\sin\theta}, \qquad y = e^{\cos\theta}$$`,
        parts: [
          { l: "horiz (smaller y)", q: "$(x, y) =$", a: R`$\Big(1,\ \dfrac1e\Big)$`,
            w: R`<p>$\frac{dy}{d\theta} = -\sin\theta\,e^{\cos\theta} = 0$ at $\theta = 0, \pi$ (where $\frac{dx}{d\theta} = \cos\theta\,e^{\sin\theta} = \pm1 \ne 0$). $\theta = \pi$: $(e^0, e^{-1}) = (1, \frac1e)$; $\theta = 0$: $(1, e)$.</p>` },
          { l: "horiz (larger y)", q: "$(x, y) =$", a: R`$(1,\ e)$` },
          { l: "vert (smaller x)", q: "$(x, y) =$", a: R`$\Big(\dfrac1e,\ 1\Big)$`,
            w: R`<p>$\frac{dx}{d\theta} = 0$ at $\theta = \frac\pi2, \frac{3\pi}2$. $\theta = \frac{3\pi}2$: $(e^{-1}, e^0) = (\frac1e, 1)$; $\theta = \frac\pi2$: $(e, 1)$.</p>` },
          { l: "vert (larger x)", q: "$(x, y) =$", a: R`$(e,\ 1)$` },
        ] },
      { n: 7, tags: ["parametric-calculus", "arc-length", "substitution"], src: ["p7_.png"],
        prompt: len + R`$$x = \frac23t^3, \qquad y = t^2 - 2, \qquad 0 \le t \le 9$$`,
        a: R`$\dfrac23\big(82^{3/2} - 1\big) \approx 494.4$`,
        w: R`<p>$\frac{dx}{dt} = 2t^2$, $\frac{dy}{dt} = 2t$: $\;\sqrt{4t^4 + 4t^2} = 2t\sqrt{t^2 + 1}$ (for $t \ge 0$).</p>
          <p>$$L = \int_0^9 2t\sqrt{t^2 + 1}\,dt = \frac23(t^2 + 1)^{3/2}\Big|_0^9 = \frac23\big(82^{3/2} - 1\big).$$</p>` },
      { n: 8, tags: ["parametric-calculus", "arc-length", "perfect-square", "exponential"], src: ["p8_.png"],
        prompt: len + R`$$x = e^t - 4t, \qquad y = 8e^{t/2}, \qquad 0 \le t \le 5$$`,
        a: R`$e^5 + 19 \approx 167.4$`,
        w: R`<p>$\frac{dx}{dt} = e^t - 4$, $\frac{dy}{dt} = 4e^{t/2}$:
          $$(e^t - 4)^2 + 16e^t = e^{2t} - 8e^t + 16 + 16e^t = e^{2t} + 8e^t + 16 = (e^t + 4)^2.$$</p>
          <p>$L = \int_0^5(e^t + 4)\,dt = (e^5 + 20) - 1 = e^5 + 19$.</p>` },
      { n: 9, tags: ["parametric-calculus", "arc-length", "perfect-square", "exponential", "setup"], src: ["p9_.png"],
        prompt: R`Consider the following parametric curve. $$x = e^t - 9t, \qquad y = 12e^{t/2}, \qquad 0 \le t \le 4$$`,
        parts: [
          { l: "setup", q: R`Set up an integral that can be used to find the exact length of the given curve. $\;L = \displaystyle\int_0^{\square}\big[\ \square\ \big]\,dt$`, a: R`$\displaystyle L = \int_0^4\big(e^t + 9\big)\,dt$`,
            w: R`<p>$(e^t - 9)^2 + (6e^{t/2})^2 = e^{2t} - 18e^t + 81 + 36e^t = (e^t + 9)^2$.</p>` },
          { l: "length", q: len, a: R`$e^4 + 35 \approx 89.60$`, w: R`<p>$(e^4 + 36) - (1 + 0) = e^4 + 35$.</p>` },
        ] },
    ],
  };
})();
