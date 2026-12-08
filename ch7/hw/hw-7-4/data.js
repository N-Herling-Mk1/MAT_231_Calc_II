/* Homework 7.4 — Integration of Rational Functions by Partial Fractions (WebAssign, transcribed from the screenshots in img/).
 * Schema: see the header of assets/js/hw-engine.js. Answers match the graded submissions in the screenshots. */
(function () {
  const R = String.raw;
  const ev = R`Evaluate the integral.`;
  const evC = R`Evaluate the integral. (Remember the constant of integration.)`;
  const evAbs = R`Evaluate the integral. (Remember to use absolute values where appropriate. Remember the constant of integration.)`;
  window.HW = {
    id: "mat231-hw-7-4", sec: "7.4", title: "Partial Fractions", deck: null, quiz: null,
    intro: R`1. If $\deg P \ge \deg Q$, long-divide first. 2. Factor $Q$ into linear and irreducible quadratic factors. 3. One term per factor <b>power</b>: $(ax + b)^k \to \frac{A_1}{ax+b} + \dots + \frac{A_k}{(ax+b)^k}$; $(ax^2 + bx + c)^k \to \frac{B_1x + C_1}{ax^2+bx+c} + \dots + \frac{B_kx + C_k}{(ax^2+bx+c)^k}$. 4. Clear denominators; plug in the roots (cover-up) for the linear terms, then compare coefficients for the rest.<br>Building blocks: $\int\frac{dx}{x - a} = \ln|x - a|$, $\int\frac{x\,dx}{x^2 + a^2} = \frac12\ln(x^2 + a^2)$, $\int\frac{dx}{x^2 + a^2} = \frac1a\arctan\frac xa$.`,
    problems: [
      { n: 1, tags: ["partial-fractions", "pf-form", "distinct-linear", "repeated-linear"], src: ["p1_.png"],
        prompt: R`Write the form of the partial fraction decomposition of the function. Do not determine the numerical values of the coefficients.`,
        parts: [
          { l: "a", q: R`$$\frac{3x}{(x + 7)(3x + 4)}$$`, a: R`$\dfrac{A}{x + 7} + \dfrac{B}{3x + 4}$`,
            w: R`<p>Degree 1 over degree 2, two distinct linear factors: one constant over each.</p>` },
          { l: "b", q: R`$$\frac{8}{x^3 + 8x^2 + 16x}$$`, a: R`$\dfrac{A}{x} + \dfrac{B}{x + 4} + \dfrac{C}{(x + 4)^2}$`,
            w: R`<p>Factor: $x^3 + 8x^2 + 16x = x(x^2 + 8x + 16) = x(x + 4)^2$. The repeated factor $(x+4)^2$ needs a term for each power.</p>` },
        ] },
      { n: 2, tags: ["partial-fractions", "pf-form", "repeated-linear", "irreducible-quadratic"], src: ["p2_.png"],
        prompt: R`Write out the form of the partial fraction decomposition of the function. Do not determine the numerical values of the coefficients.`,
        parts: [
          { l: "a", q: R`$$\frac{x^4 + 3}{x^5 + 3x^3}$$`, a: R`$\dfrac{A}{x} + \dfrac{B}{x^2} + \dfrac{C}{x^3} + \dfrac{Dx + E}{x^2 + 3}$`,
            w: R`<p>$x^5 + 3x^3 = x^3(x^2 + 3)$; $x^2 + 3$ is irreducible. Degree 4 &lt; 5, so no division. $x^3$ gives three terms; the quadratic gets a linear numerator.</p>` },
          { l: "b", q: R`$$\frac{2}{(x^2 - 1)^2}$$`, a: R`$\dfrac{A}{x - 1} + \dfrac{B}{(x - 1)^2} + \dfrac{C}{x + 1} + \dfrac{D}{(x + 1)^2}$`,
            w: R`<p>$x^2 - 1$ is <em>not</em> irreducible: $(x^2-1)^2 = (x-1)^2(x+1)^2$. Two repeated linear factors, two terms each.</p>` },
        ] },
      { n: 3, tags: ["partial-fractions", "distinct-linear", "logarithm", "absolute-value"], src: ["p3_.png"],
        prompt: evAbs + R`$$\int\frac{37x + 5}{(6x + 1)(x - 1)}\,dx$$`,
        a: R`$\dfrac16\ln|6x + 1| + 6\ln|x - 1| + C$`,
        w: R`<p>$\dfrac{37x + 5}{(6x+1)(x-1)} = \dfrac{A}{6x + 1} + \dfrac{B}{x - 1}$, so $37x + 5 = A(x - 1) + B(6x + 1)$.</p>
          <p>$x = 1$: $42 = 7B$, $B = 6$. $\;x = -\frac16$: $-\frac{7}{6} = -\frac76A$, $A = 1$.</p>
          <p>$\int\frac{dx}{6x+1} = \frac16\ln|6x+1|$ (the 6 from the chain rule), $\int\frac{6\,dx}{x-1} = 6\ln|x - 1|$.</p>` },
      { n: 4, tags: ["partial-fractions", "distinct-linear", "factoring", "definite-integral"], src: ["p4_.png"],
        prompt: ev + R`$$\int_0^1\frac{2}{2x^2 + 3x + 1}\,dx$$`,
        a: R`$2\ln\Big(\dfrac32\Big) \approx 0.8109$`,
        w: R`<p>$2x^2 + 3x + 1 = (2x + 1)(x + 1)$. $\;2 = A(x + 1) + B(2x + 1)$: $x = -1 \Rightarrow B = -2$; $x = -\frac12 \Rightarrow A = 4$.</p>
          <p>$$\int_0^1\Big(\frac{4}{2x+1} - \frac{2}{x+1}\Big)dx = \big[2\ln|2x+1| - 2\ln|x+1|\big]_0^1 = 2\ln 3 - 2\ln 2 = 2\ln\tfrac32.$$</p>` },
      { n: 5, tags: ["partial-fractions", "distinct-linear", "logarithm", "absolute-value"], src: ["p5_.png"],
        prompt: evAbs + R`$$\int\frac{x - 7}{(x + 2)(x - 2)}\,dx$$`,
        a: R`$\dfrac94\ln|x + 2| - \dfrac54\ln|x - 2| + C$`,
        w: R`<p>$x - 7 = A(x - 2) + B(x + 2)$. $\;x = -2$: $-9 = -4A$, $A = \frac94$. $\;x = 2$: $-5 = 4B$, $B = -\frac54$.</p>` },
      { n: 6, tags: ["partial-fractions", "long-division", "repeated-linear", "definite-integral"], src: ["p6_.png"],
        prompt: ev + R`$$\int_4^5\frac{x^3 - 3x^2 - 9}{x^3 - 3x^2}\,dx$$`,
        a: R`$\dfrac{23}{20} + \ln\Big(\dfrac58\Big) \approx 0.680$`,
        w: R`<p>Same degree: divide. $\dfrac{x^3 - 3x^2 - 9}{x^3 - 3x^2} = 1 - \dfrac{9}{x^2(x - 3)}$.</p>
          <p>$\dfrac{9}{x^2(x-3)} = \dfrac Ax + \dfrac B{x^2} + \dfrac C{x - 3}$: $x = 3 \Rightarrow C = 1$; $x = 0 \Rightarrow B = -3$; $x^2$ coefficient $0 = A + C \Rightarrow A = -1$.</p>
          <p>Integrand $= 1 + \dfrac1x + \dfrac3{x^2} - \dfrac1{x - 3}$:
          $$\Big[x + \ln x - \frac3x - \ln(x - 3)\Big]_4^5 = 1 + \ln\tfrac54 + \Big(\tfrac34 - \tfrac35\Big) - \ln 2 = \tfrac{23}{20} + \ln\tfrac58.$$</p>` },
      { n: 7, tags: ["partial-fractions", "repeated-linear", "logarithm", "absolute-value"], src: ["p7_.png"],
        prompt: evAbs + R`$$\int\frac{1}{(x + 5)^2(x - 1)}\,dx$$`,
        a: R`$\dfrac{1}{6(x + 5)} + \dfrac1{36}\ln\Big(\dfrac{|x - 1|}{|x + 5|}\Big) + C$`,
        w: R`<p>$1 = A(x+5)(x-1) + B(x - 1) + C(x + 5)^2$.
          $x = 1$: $C = \frac1{36}$. $\;x = -5$: $1 = -6B$, $B = -\frac16$. $\;x^2$: $0 = A + C$, $A = -\frac1{36}$.</p>
          <p>$$\int\Big(-\frac{1/36}{x + 5} - \frac{1/6}{(x+5)^2} + \frac{1/36}{x - 1}\Big)dx = -\frac1{36}\ln|x+5| + \frac{1}{6(x+5)} + \frac1{36}\ln|x - 1| + C.$$</p>` },
      { n: 8, tags: ["partial-fractions", "repeated-linear", "definite-integral", "logarithm"], src: ["p8_.png"],
        prompt: ev + R`$$\int_0^1\frac{x^2 + x + 1}{(x + 1)^2(x + 2)}\,dx$$`,
        a: R`$\dfrac12 + \ln\Big(\dfrac{27}{32}\Big) \approx 0.3301$`,
        w: R`<p>$x^2 + x + 1 = A(x+1)(x+2) + B(x+2) + C(x+1)^2$. $\;x = -1$: $B = 1$. $\;x = -2$: $C = 3$. $\;x^2$: $1 = A + C$, $A = -2$.</p>
          <p>$$\Big[-2\ln(x+1) - \frac{1}{x+1} + 3\ln(x+2)\Big]_0^1 = -2\ln 2 + \tfrac12 + 3\ln\tfrac32 = \tfrac12 + \ln\frac{27/8}{4} = \tfrac12 + \ln\tfrac{27}{32}.$$</p>` },
      { n: 9, tags: ["partial-fractions", "repeated-linear", "logarithm", "absolute-value"], src: ["p9_.png"],
        prompt: evAbs + R`$$\int\frac{3x^2 + 2x - 8}{x^3 + 4x^2}\,dx$$`,
        a: R`$\dfrac2x + \ln\big|x(x + 4)^2\big| + C$`,
        w: R`<p>$x^3 + 4x^2 = x^2(x + 4)$. $\;3x^2 + 2x - 8 = Ax(x+4) + B(x+4) + Cx^2$.
          $x = 0$: $B = -2$. $\;x = -4$: $48 - 8 - 8 = 16C$, $C = 2$. $\;x^2$: $3 = A + C$, $A = 1$.</p>
          <p>$\int\Big(\frac1x - \frac2{x^2} + \frac2{x+4}\Big)dx = \ln|x| + \frac2x + 2\ln|x + 4|$, and $\ln|x| + 2\ln|x+4| = \ln|x(x+4)^2|$.</p>` },
      { n: 10, tags: ["partial-fractions", "irreducible-quadratic", "inverse-trig", "logarithm", "absolute-value"], src: ["p10_.png"],
        prompt: evAbs + R`$$\int\frac{17}{(x - 1)(x^2 + 16)}\,dx$$`,
        a: R`$-\dfrac14\arctan\Big(\dfrac x4\Big) + \ln\Big(\dfrac{|x - 1|}{(x^2 + 16)^{1/2}}\Big) + C$`,
        w: R`<p>$17 = A(x^2 + 16) + (Bx + C)(x - 1)$. $\;x = 1$: $A = 1$. $\;x^2$: $0 = A + B$, $B = -1$. Constant: $17 = 16A - C$, $C = -1$.</p>
          <p>$$\int\Big(\frac1{x - 1} - \frac{x}{x^2 + 16} - \frac{1}{x^2 + 16}\Big)dx = \ln|x-1| - \frac12\ln(x^2 + 16) - \frac14\arctan\frac x4 + C.$$</p>` },
      { n: 11, tags: ["partial-fractions", "irreducible-quadratic", "inverse-trig", "logarithm", "absolute-value"], src: ["p11_.png"],
        prompt: evAbs + R`$$\int\frac{x^2 - x + 4}{x^3 + 2x}\,dx$$`,
        a: R`$\ln\Big(\dfrac{x^2}{(x^2 + 2)^{1/2}}\Big) - \dfrac{\sqrt2}{2}\arctan\Big(\dfrac{x}{\sqrt2}\Big) + C$`,
        w: R`<p>$x^3 + 2x = x(x^2 + 2)$. $\;x^2 - x + 4 = A(x^2 + 2) + (Bx + C)x$. $\;x = 0$: $A = 2$. $\;x^2$: $1 = A + B$, $B = -1$. $\;x$: $C = -1$.</p>
          <p>$$\int\Big(\frac2x - \frac{x}{x^2+2} - \frac1{x^2+2}\Big)dx = 2\ln|x| - \frac12\ln(x^2 + 2) - \frac1{\sqrt2}\arctan\frac x{\sqrt2} + C.$$</p>
          <p>$2\ln|x| - \frac12\ln(x^2+2) = \ln\frac{x^2}{\sqrt{x^2+2}}$, and $\frac1{\sqrt2} = \frac{\sqrt2}2$.</p>` },
      { n: 12, tags: ["partial-fractions", "irreducible-quadratic", "repeated-quadratic", "logarithm", "absolute-value"], src: ["p12_.png"],
        prompt: evAbs + R`$$\int\frac{9\,dx}{x(x^2 + 4)^2}$$`,
        a: R`$\dfrac9{16}\ln|x| - \dfrac9{32}\ln(x^2 + 4) + \dfrac{9/8}{x^2 + 4} + C$`,
        w: R`<p>$\dfrac{9}{x(x^2+4)^2} = \dfrac Ax + \dfrac{Bx + C}{x^2 + 4} + \dfrac{Dx + E}{(x^2 + 4)^2}$, so
          $9 = A(x^2+4)^2 + (Bx + C)x(x^2 + 4) + (Dx + E)x$.</p>
          <p>$x = 0$: $A = \frac9{16}$. $\;x^4$: $A + B = 0$, $B = -\frac9{16}$. $\;x^3$: $C = 0$. $\;x^2$: $8A + 4B + D = 0$, $D = -\frac94$. $\;x$: $4C + E = 0$, $E = 0$.</p>
          <p>$$\int\Big(\frac{9/16}{x} - \frac{(9/16)x}{x^2+4} - \frac{(9/4)x}{(x^2+4)^2}\Big)dx = \frac9{16}\ln|x| - \frac{9}{32}\ln(x^2+4) + \frac{9}{8(x^2+4)} + C$$</p>
          <p>(last term: $w = x^2 + 4$, $\int\frac{x\,dx}{w^2} = -\frac1{2w}$).</p>` },
      { n: 13, tags: ["partial-fractions", "irreducible-quadratic", "inverse-trig", "logarithm", "factoring"], src: ["p13_.png"],
        prompt: evC + R`$$\int\frac{x^3 + 4x + 3}{x^4 + 5x^2 + 4}\,dx$$`,
        a: R`$\arctan(x) - \dfrac12\arctan\Big(\dfrac x2\Big) + \dfrac12\ln(x^2 + 1) + C$`,
        w: R`<p>$x^4 + 5x^2 + 4 = (x^2 + 1)(x^2 + 4)$. $\;x^3 + 4x + 3 = (Ax + B)(x^2 + 4) + (Cx + D)(x^2 + 1)$.</p>
          <p>$x^3$: $A + C = 1$; $\;x^2$: $B + D = 0$; $\;x$: $4A + C = 4$; $\;$const: $4B + D = 3$. So $A = 1$, $C = 0$, $B = 1$, $D = -1$.</p>
          <p>$$\int\Big(\frac{x + 1}{x^2 + 1} - \frac{1}{x^2 + 4}\Big)dx = \frac12\ln(x^2 + 1) + \arctan x - \frac12\arctan\frac x2 + C.$$</p>` },
    ],
  };
})();
