"""MAT 231 Final Exam Review — problems, answers and worked solutions (single source for the PDF and the site).

Text conventions (both renderers understand them):
  $...$ inline math, $$...$$ display math (one per paragraph), blank line = new paragraph,
  lines starting with "- " = bullet list, **bold** = bold.
Every answer here was checked with sympy / mpmath (check_answers.py), and matches the review sheet's own solutions.
"""

SECTIONS = [
    # (number, title, textbook sections, intro shown under the section banner)
    (1, "Integration by Parts", "7.1", ""),
    (2, "Improper Integrals", "7.8", "Determine whether each improper integral converges or diverges. If it converges, find its value."),
    (3, "Volumes of Revolution", "6.2 & 6.3", ""),
    (4, "Arc Length", "8.1", ""),
    (5, "Convergence Tests", "11.4 & 11.6", "For each series, (a) name the convergence test you use and (b) state whether the series converges or diverges. Show the argument that supports your conclusion."),
    (6, "Partial Fractions", "7.4", ""),
    (7, "Trigonometric Integrals", "7.2", ""),
    (8, "Power Series from a Known Series", "11.10", r"Use the known power series $\displaystyle\sin x = \sum_{n=0}^{\infty}\frac{(-1)^n x^{2n+1}}{(2n+1)!}$ for Problems 24 and 25."),
    (9, "Slopes of Parametric Curves", "10.2", ""),
    (10, "Area in Polar Coordinates", "10.4", ""),
]

# Each problem: n, sec (section number), tags, prompt, fig (basename or None), ans (final answer), work.
P = []
def add(**k): P.append(k)

# ---------------------------------------------------------------- 1. Integration by parts
add(n=1, sec=1, tags=["integration-by-parts", "exponential"],
    prompt=r"Evaluate $\displaystyle\int x e^{3x}\,dx$.",
    ans=r"$\dfrac{x}{3}e^{3x} - \dfrac{1}{9}e^{3x} + C$",
    work=r"""LIATE: the algebraic factor $x$ gets simpler when differentiated, so $u = x$, $dv = e^{3x}\,dx$. Then $du = dx$, $v = \frac13 e^{3x}$.

$$\int x e^{3x}\,dx = \frac{x}{3}e^{3x} - \int \frac13 e^{3x}\,dx = \frac{x}{3}e^{3x} - \frac19 e^{3x} + C.$$

Check: $\frac{d}{dx}\big[\frac x3 e^{3x} - \frac19 e^{3x}\big] = \frac13 e^{3x} + x e^{3x} - \frac13 e^{3x} = x e^{3x}$.""")

add(n=2, sec=1, tags=["integration-by-parts", "trig"],
    prompt=r"Evaluate $\displaystyle\int x\cos x\,dx$.",
    ans=r"$x\sin x + \cos x + C$",
    work=r"""$u = x$, $dv = \cos x\,dx$, so $du = dx$, $v = \sin x$.

$$\int x\cos x\,dx = x\sin x - \int \sin x\,dx = x\sin x + \cos x + C.$$

Check: $\frac{d}{dx}[x\sin x + \cos x] = \sin x + x\cos x - \sin x = x\cos x$.""")

add(n=3, sec=1, tags=["integration-by-parts", "logarithm"],
    prompt=r"Evaluate $\displaystyle\int x\ln x\,dx$.",
    ans=r"$\dfrac{x^2}{2}\ln x - \dfrac{x^2}{4} + C$",
    work=r"""Logarithm comes first in LIATE: $u = \ln x$, $dv = x\,dx$, so $du = \frac1x\,dx$, $v = \frac{x^2}{2}$.

$$\int x\ln x\,dx = \frac{x^2}{2}\ln x - \int \frac{x^2}{2}\cdot\frac1x\,dx = \frac{x^2}{2}\ln x - \frac{x^2}{4} + C.$$

(Choosing $u = x$ instead would leave $\int \ln x$-type terms that are harder, not easier.)""")

# ---------------------------------------------------------------- 2. Improper integrals
add(n=4, sec=2, tags=["improper-integral", "type-1", "convergent"],
    prompt=r"$\displaystyle\int_1^{\infty}\frac{1}{(x+2)^2}\,dx$",
    ans=r"Converges to $\dfrac13$",
    work=r"""$$\int_1^{\infty}(x+2)^{-2}\,dx = \lim_{b\to\infty}\Big[-\frac{1}{x+2}\Big]_1^{b} = \lim_{b\to\infty}\Big(-\frac{1}{b+2} + \frac13\Big) = \frac13.$$

The limit is finite, so the integral **converges** to $\frac13$. (It behaves like $\int^\infty x^{-2}\,dx$, a $p$-integral with $p = 2 > 1$.)""")

add(n=5, sec=2, tags=["improper-integral", "type-1", "exponential", "convergent"],
    prompt=r"$\displaystyle\int_0^{\infty} e^{-2x}\,dx$",
    ans=r"Converges to $\dfrac12$",
    work=r"""$$\int_0^{\infty}e^{-2x}\,dx = \lim_{b\to\infty}\Big[-\frac12 e^{-2x}\Big]_0^{b} = \lim_{b\to\infty}\Big(-\frac12 e^{-2b} + \frac12\Big) = \frac12.$$

$e^{-2b}\to 0$, so the integral **converges** to $\frac12$.""")

add(n=6, sec=2, tags=["improper-integral", "type-1", "p-integral", "divergent"],
    prompt=r"$\displaystyle\int_1^{\infty}\frac{1}{\sqrt{x}}\,dx$",
    ans=r"Diverges",
    work=r"""$$\int_1^{\infty}x^{-1/2}\,dx = \lim_{b\to\infty}\big[2\sqrt{x}\big]_1^{b} = \lim_{b\to\infty}\big(2\sqrt b - 2\big) = \infty.$$

The integral **diverges**. This is a $p$-integral with $p = \frac12 \le 1$.""")

# ---------------------------------------------------------------- 3. Volumes
add(n=7, sec=3, tags=["volume", "cylindrical-shells", "washer-method", "axis-not-origin"], fig="p7",
    prompt=r"Find the volume of the solid obtained by rotating the region bounded by $y = x$, $y = 0$, and $x = 2$ about the line $x = -1$.",
    ans=r"$V = \dfrac{28\pi}{3}$",
    work=r"""The region is the triangle with corners $(0,0)$, $(2,0)$, $(2,2)$. The axis $x = -1$ is vertical and to the left.

**Method 1 (shells, integrate in $x$).** A vertical strip at $x$ has height $h = x$ and sits at distance $r = x - (-1) = x + 1$ from the axis.

$$\begin{aligned}V &= 2\pi\int_0^2 (x+1)(x)\,dx = 2\pi\Big[\frac{x^3}{3} + \frac{x^2}{2}\Big]_0^2\\ &= 2\pi\Big(\frac83 + 2\Big) = \frac{28\pi}{3}.\end{aligned}$$

**Method 2 (washers, integrate in $y$).** At height $y$ ($0 \le y \le 2$) the region runs from $x = y$ to $x = 2$. Outer radius $R = 2 - (-1) = 3$; inner radius $r = y - (-1) = y + 1$.

$$\begin{aligned}V &= \pi\int_0^2\big[3^2 - (y+1)^2\big]dy = \pi\int_0^2(8 - 2y - y^2)\,dy\\ &= \pi\Big[8y - y^2 - \frac{y^3}{3}\Big]_0^2 = \pi\Big(16 - 4 - \frac83\Big) = \frac{28\pi}{3}.\end{aligned}$$""")

add(n=8, sec=3, tags=["volume", "cylindrical-shells", "washer-method", "axis-not-origin", "radical"], fig="p8",
    prompt=r"Find the volume of the solid obtained by rotating the region bounded by $y = \sqrt{x}$, $y = 0$, and $x = 4$ about the line $x = 5$.",
    ans=r"$V = \dfrac{416\pi}{15}$",
    work=r"""The axis $x = 5$ is to the **right** of the region ($0 \le x \le 4$), so distances to it are $5 - x$.

**Method 1 (shells).** Radius $r = 5 - x$, height $h = \sqrt x$:

$$\begin{aligned}V &= 2\pi\int_0^4(5 - x)\sqrt x\,dx = 2\pi\int_0^4\big(5x^{1/2} - x^{3/2}\big)dx = 2\pi\Big[\frac{10}{3}x^{3/2} - \frac25 x^{5/2}\Big]_0^4\\ &= 2\pi\Big(\frac{80}{3} - \frac{64}{5}\Big) = 2\pi\cdot\frac{208}{15} = \frac{416\pi}{15}.\end{aligned}$$

**Method 2 (washers, in $y$).** $x = y^2$; $0 \le y \le 2$. At height $y$ the region runs from $x = y^2$ to $x = 4$. The far edge from the axis is $x = y^2$: $R = 5 - y^2$; the near edge is $x = 4$: $r = 1$.

$$\begin{aligned}V &= \pi\int_0^2\big[(5 - y^2)^2 - 1\big]dy = \pi\int_0^2(24 - 10y^2 + y^4)\,dy\\ &= \pi\Big(48 - \frac{80}{3} + \frac{32}{5}\Big) = \frac{416\pi}{15}.\end{aligned}$$""")

add(n=9, sec=3, tags=["volume", "cylindrical-shells", "washer-method", "axis-not-origin", "intersection-points"], fig="p9",
    prompt=r"Find the volume of the solid obtained by rotating the region bounded by $y = x$ and $y = x^2$ about the line $x = -2$.",
    ans=r"$V = \dfrac{5\pi}{6}$",
    work=r"""The curves meet where $x = x^2$: $x = 0$ and $x = 1$. On $[0,1]$, $x \ge x^2$, so $y = x$ is on top. The axis $x = -2$ is to the left.

**Method 1 (shells).** Radius $r = x + 2$, height $h = x - x^2$:

$$\begin{aligned}V &= 2\pi\int_0^1(x+2)(x - x^2)\,dx = 2\pi\int_0^1(2x - x^2 - x^3)\,dx\\ &= 2\pi\Big(1 - \frac13 - \frac14\Big) = 2\pi\cdot\frac{5}{12} = \frac{5\pi}{6}.\end{aligned}$$

**Method 2 (washers, in $y$).** $y = x \Rightarrow x = y$ (left edge); $y = x^2 \Rightarrow x = \sqrt y$ (right edge), $0 \le y \le 1$. Far edge: $R = \sqrt y + 2$; near edge: $r = y + 2$.

$$\begin{aligned}V &= \pi\int_0^1\big[(\sqrt y + 2)^2 - (y + 2)^2\big]dy = \pi\int_0^1\big(4\sqrt y - 3y - y^2\big)dy\\ &= \pi\Big(\frac83 - \frac32 - \frac13\Big) = \frac{5\pi}{6}.\end{aligned}$$""")

# ---------------------------------------------------------------- 4. Arc length
add(n=10, sec=4, tags=["arc-length", "setup", "numerical", "trig"],
    prompt=r"Set up an integral for the length of the curve $y = \sin x$, $0 \le x \le \pi$. Then approximate the length using your calculator or Desmos.",
    ans=r"$L = \displaystyle\int_0^{\pi}\sqrt{1 + \cos^2 x}\,dx \approx 3.820$",
    work=r"""$y' = \cos x$, so $1 + (y')^2 = 1 + \cos^2 x$:

$$L = \int_0^{\pi}\sqrt{1 + \cos^2 x}\,dx \approx 3.8202.$$

No elementary antiderivative (it is an elliptic integral), so a numerical value is the answer. Sanity check: the straight line from $(0,0)$ to $(\pi, 0)$ has length $\pi \approx 3.14$, and the arch must be longer.""")

add(n=11, sec=4, tags=["arc-length", "setup", "numerical", "polynomial"],
    prompt=r"Set up an integral for the length of the curve $y = x^2$, $0 \le x \le 1$. Then approximate the length using your calculator or Desmos.",
    ans=r"$L = \displaystyle\int_0^{1}\sqrt{1 + 4x^2}\,dx \approx 1.479$",
    work=r"""$y' = 2x$:

$$L = \int_0^1\sqrt{1 + 4x^2}\,dx \approx 1.4789.$$

This one does have a closed form (trig substitution $2x = \tan\theta$ and $\int\sec^3\theta$): $L = \frac{\sqrt5}{2} + \frac14\ln\big(2 + \sqrt5\big) \approx 1.4789$. Sanity check: the chord from $(0,0)$ to $(1,1)$ is $\sqrt2 \approx 1.414$.""")

add(n=12, sec=4, tags=["arc-length", "power-function", "substitution"],
    prompt=r"Find the exact length of the curve $y = \frac23 x^{3/2}$, $0 \le x \le 3$.",
    ans=r"$L = \dfrac{14}{3}$",
    work=r"""$y' = x^{1/2}$, so $1 + (y')^2 = 1 + x$:

$$L = \int_0^3\sqrt{1 + x}\,dx = \Big[\frac23(1 + x)^{3/2}\Big]_0^3 = \frac23\big(4^{3/2} - 1\big) = \frac23(8 - 1) = \frac{14}{3}.$$""")

# ---------------------------------------------------------------- 5. Convergence tests
add(n=13, sec=5, tags=["series", "direct-comparison", "p-series", "convergent"],
    prompt=r"$\displaystyle\sum_{n=1}^{\infty}\frac{n}{n^3 + 2}$",
    ans=r"(a) Direct Comparison Test with $b_n = \dfrac1{n^2}$. (b) Converges.",
    work=r"""For large $n$ the terms look like $\frac{n}{n^3} = \frac1{n^2}$. For every $n \ge 1$, making the denominator smaller makes the fraction larger:

$$0 < \frac{n}{n^3 + 2} < \frac{n}{n^3} = \frac1{n^2}.$$

$\sum\frac1{n^2}$ is a convergent $p$-series ($p = 2 > 1$), and our terms are smaller, so the series **converges**.""")

add(n=14, sec=5, tags=["series", "limit-comparison", "harmonic", "divergent"],
    prompt=r"$\displaystyle\sum_{n=1}^{\infty}\frac{2n + 1}{n^2 + 5}$",
    ans=r"(a) Limit Comparison Test with $b_n = \dfrac1n$. (b) Diverges.",
    work=r"""Dominant terms: $\frac{2n}{n^2} = \frac2n$, so compare with $b_n = \frac1n$:

$$\lim_{n\to\infty}\frac{\frac{2n + 1}{n^2 + 5}}{\frac1n} = \lim_{n\to\infty}\frac{2n^2 + n}{n^2 + 5} = 2.$$

$0 < 2 < \infty$ and $\sum\frac1n$ (harmonic) diverges, so the series **diverges**.

(Direct comparison also works: $\frac{2n+1}{n^2+5} \ge \frac1n$ for $n \ge 2$, since $2n^2 + n \ge n^2 + 5$ there.)""")

add(n=15, sec=5, tags=["series", "direct-comparison", "geometric", "convergent"],
    prompt=r"$\displaystyle\sum_{n=1}^{\infty}\frac{1}{3^n + 5}$",
    ans=r"(a) Direct Comparison Test with $b_n = \left(\dfrac13\right)^n$. (b) Converges.",
    work=r"""For $n \ge 1$:

$$0 < \frac{1}{3^n + 5} < \frac{1}{3^n} = \Big(\frac13\Big)^n.$$

$\sum\big(\frac13\big)^n$ is geometric with $|r| = \frac13 < 1$, so it converges; the smaller series **converges**.""")

add(n=16, sec=5, tags=["series", "ratio-test", "divergence-test", "divergent"],
    prompt=r"$\displaystyle\sum_{n=1}^{\infty}\frac{2^n}{n^2}$",
    ans=r"(a) Ratio Test, $L = 2$. (b) Diverges.",
    work=r"""$$\lim_{n\to\infty}\frac{a_{n+1}}{a_n} = \lim_{n\to\infty}\frac{2^{n+1}}{(n+1)^2}\cdot\frac{n^2}{2^n} = \lim_{n\to\infty}2\Big(\frac{n}{n+1}\Big)^2 = 2.$$

$L = 2 > 1$, so the series **diverges**. (The Divergence Test also settles it: $\frac{2^n}{n^2} \to \infty \ne 0$.)""")

add(n=17, sec=5, tags=["series", "ratio-test", "convergent"],
    prompt=r"$\displaystyle\sum_{n=1}^{\infty}\frac{n^2}{3^n}$",
    ans=r"(a) Ratio Test, $L = \dfrac13$. (b) Converges.",
    work=r"""$$\lim_{n\to\infty}\frac{(n+1)^2}{3^{n+1}}\cdot\frac{3^n}{n^2} = \lim_{n\to\infty}\frac13\Big(\frac{n+1}{n}\Big)^2 = \frac13.$$

$L = \frac13 < 1$, so the series **converges** (absolutely).""")

add(n=18, sec=5, tags=["series", "ratio-test", "factorial", "convergent"],
    prompt=r"$\displaystyle\sum_{n=0}^{\infty}\frac{5^n}{n!}$",
    ans=r"(a) Ratio Test, $L = 0$. (b) Converges.",
    work=r"""$$\lim_{n\to\infty}\frac{5^{n+1}}{(n+1)!}\cdot\frac{n!}{5^n} = \lim_{n\to\infty}\frac{5}{n+1} = 0.$$

$L = 0 < 1$, so the series **converges**. (In fact $\sum\frac{5^n}{n!} = e^5$.)""")

# ---------------------------------------------------------------- 6. Partial fractions
add(n=19, sec=6, tags=["partial-fractions", "distinct-linear", "logarithm"],
    prompt=r"Evaluate $\displaystyle\int\frac{x + 7}{x^2 - x - 6}\,dx$.",
    ans=r"$2\ln|x - 3| - \ln|x + 2| + C$",
    work=r"""Factor: $x^2 - x - 6 = (x - 3)(x + 2)$. Write $\dfrac{x + 7}{(x-3)(x+2)} = \dfrac{A}{x - 3} + \dfrac{B}{x + 2}$, so $x + 7 = A(x + 2) + B(x - 3)$.

- $x = 3$: $10 = 5A$, so $A = 2$.
- $x = -2$: $5 = -5B$, so $B = -1$.

$$\int\Big(\frac{2}{x - 3} - \frac{1}{x + 2}\Big)dx = 2\ln|x - 3| - \ln|x + 2| + C.$$""")

add(n=20, sec=6, tags=["partial-fractions", "distinct-linear", "logarithm"],
    prompt=r"Evaluate $\displaystyle\int\frac{5x - 1}{x^2 - 1}\,dx$.",
    ans=r"$2\ln|x - 1| + 3\ln|x + 1| + C$",
    work=r"""$x^2 - 1 = (x - 1)(x + 1)$; $\;5x - 1 = A(x + 1) + B(x - 1)$.

- $x = 1$: $4 = 2A$, so $A = 2$.
- $x = -1$: $-6 = -2B$, so $B = 3$.

$$\int\Big(\frac{2}{x - 1} + \frac{3}{x + 1}\Big)dx = 2\ln|x - 1| + 3\ln|x + 1| + C.$$""")

# ---------------------------------------------------------------- 7. Trig integrals
add(n=21, sec=7, tags=["trig-integral", "odd-power", "substitution"],
    prompt=r"Evaluate $\displaystyle\int\sin^3 x\cos^2 x\,dx$.",
    ans=r"$-\dfrac{\cos^3 x}{3} + \dfrac{\cos^5 x}{5} + C$",
    work=r"""The power of sine is odd: save one $\sin x$ and convert $\sin^2 x = 1 - \cos^2 x$. Let $u = \cos x$, $du = -\sin x\,dx$:

$$\int(1 - \cos^2 x)\cos^2 x\sin x\,dx = -\int(u^2 - u^4)\,du = -\frac{u^3}{3} + \frac{u^5}{5} + C = -\frac{\cos^3 x}{3} + \frac{\cos^5 x}{5} + C.$$""")

add(n=22, sec=7, tags=["trig-integral", "odd-power", "substitution"],
    prompt=r"Evaluate $\displaystyle\int\cos^5 x\sin^2 x\,dx$.",
    ans=r"$\dfrac{\sin^3 x}{3} - \dfrac{2\sin^5 x}{5} + \dfrac{\sin^7 x}{7} + C$",
    work=r"""The power of cosine is odd: save one $\cos x$ and write $\cos^4 x = (1 - \sin^2 x)^2$. Let $u = \sin x$, $du = \cos x\,dx$:

$$\int(1 - u^2)^2u^2\,du = \int(u^2 - 2u^4 + u^6)\,du = \frac{u^3}{3} - \frac{2u^5}{5} + \frac{u^7}{7} + C.$$

With $u = \sin x$: $\dfrac{\sin^3 x}{3} - \dfrac{2\sin^5 x}{5} + \dfrac{\sin^7 x}{7} + C$.""")

add(n=23, sec=7, tags=["trig-integral", "half-angle", "even-power"],
    prompt=r"Evaluate $\displaystyle\int\sin^2 x\,dx$.",
    ans=r"$\dfrac{x}{2} - \dfrac{\sin 2x}{4} + C$",
    work=r"""Even power, nothing to peel off: use the half-angle identity $\sin^2 x = \frac12(1 - \cos 2x)$.

$$\int\frac12(1 - \cos 2x)\,dx = \frac{x}{2} - \frac{\sin 2x}{4} + C.$$""")

# ---------------------------------------------------------------- 8. Power series
add(n=24, sec=8, tags=["power-series", "maclaurin", "substitution-into-series"],
    prompt=r"(a) Find and simplify a power series representation for $f(x) = x^2\sin(3x)$. (b) Write out the first four nonzero terms.",
    ans=r"(a) $\displaystyle\sum_{n=0}^{\infty}\frac{(-1)^n 3^{2n+1}x^{2n+3}}{(2n+1)!}$ (b) $3x^3 - \dfrac92x^5 + \dfrac{81}{40}x^7 - \dfrac{243}{560}x^9 + \cdots$",
    work=r"""Replace $x$ by $3x$ in the sine series, then multiply by $x^2$:

$$x^2\sin(3x) = x^2\sum_{n=0}^{\infty}\frac{(-1)^n(3x)^{2n+1}}{(2n+1)!} = \sum_{n=0}^{\infty}\frac{(-1)^n 3^{2n+1}x^{2n+3}}{(2n+1)!}.$$

$n = 0, 1, 2, 3$: $\dfrac{3x^3}{1!} - \dfrac{27x^5}{3!} + \dfrac{243x^7}{5!} - \dfrac{2187x^9}{7!}$, which simplifies to

$$3x^3 - \frac92x^5 + \frac{81}{40}x^7 - \frac{243}{560}x^9 + \cdots$$

(Valid for all $x$, like the sine series.)""")

add(n=25, sec=8, tags=["power-series", "maclaurin", "substitution-into-series"],
    prompt=r"(a) Find and simplify a power series representation for $f(x) = x\sin(x^2)$. (b) Write out the first four nonzero terms.",
    ans=r"(a) $\displaystyle\sum_{n=0}^{\infty}\frac{(-1)^n x^{4n+3}}{(2n+1)!}$ (b) $x^3 - \dfrac{x^7}{6} + \dfrac{x^{11}}{120} - \dfrac{x^{15}}{5040} + \cdots$",
    work=r"""Replace $x$ by $x^2$, then multiply by $x$. $(x^2)^{2n+1} = x^{4n+2}$, times $x$ gives $x^{4n+3}$:

$$\begin{aligned}x\sin(x^2) &= \sum_{n=0}^{\infty}\frac{(-1)^n x^{4n+3}}{(2n+1)!} = x^3 - \frac{x^7}{3!} + \frac{x^{11}}{5!} - \frac{x^{15}}{7!} + \cdots\\ &= x^3 - \frac{x^7}{6} + \frac{x^{11}}{120} - \frac{x^{15}}{5040} + \cdots\end{aligned}$$""")

add(n=26, sec=8, tags=["power-series", "geometric", "substitution-into-series"],
    prompt=r"Use the known series $\dfrac{1}{1 - x} = \displaystyle\sum_{n=0}^{\infty}x^n$ for $|x| < 1$. (a) Find a power series representation for $f(x) = \dfrac{1}{1 + x^2}$. (b) Write out the first four nonzero terms.",
    ans=r"(a) $\displaystyle\sum_{n=0}^{\infty}(-1)^n x^{2n}$, $|x| < 1$ (b) $1 - x^2 + x^4 - x^6 + \cdots$",
    work=r"""Write $\dfrac{1}{1 + x^2} = \dfrac{1}{1 - (-x^2)}$ and replace $x$ by $-x^2$:

$$\frac{1}{1 + x^2} = \sum_{n=0}^{\infty}(-x^2)^n = \sum_{n=0}^{\infty}(-1)^n x^{2n}, \qquad |x| < 1.$$

The interval: $|-x^2| < 1 \iff |x| < 1$. First terms: $1 - x^2 + x^4 - x^6 + \cdots$

(Integrating term by term gives the series for $\arctan x$.)""")

# ---------------------------------------------------------------- 9. Parametric slopes
add(n=27, sec=9, tags=["parametric-calculus", "tangent-line", "slope"],
    prompt=r"Find the slope of the tangent line to the curve $x = t^2 + 1$, $y = t^3 - 2t$ at $t = 2$. Then write the equation of the tangent line.",
    ans=r"Slope $\dfrac52$; tangent line $y - 4 = \dfrac52(x - 5)$",
    work=r"""$$\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{3t^2 - 2}{2t}. \qquad \text{At } t = 2:\ \frac{12 - 2}{4} = \frac52.$$

The point at $t = 2$: $x = 4 + 1 = 5$, $y = 8 - 4 = 4$. Tangent line: $y - 4 = \frac52(x - 5)$, i.e. $y = \frac52x - \frac{17}{2}$.""")

add(n=28, sec=9, tags=["parametric-calculus", "slope"],
    prompt=r"Find the slope of the tangent line to the curve $x = 2t - 1$, $y = t^2 - 4t$ at $t = 3$.",
    ans=r"$1$",
    work=r"""$$\frac{dy}{dx} = \frac{2t - 4}{2}. \qquad \text{At } t = 3:\ \frac{6 - 4}{2} = 1.$$

(The point is $(5, -3)$.)""")

add(n=29, sec=9, tags=["parametric-calculus", "slope", "trig", "circle"],
    prompt=r"Find the slope of the tangent line to the curve $x = \cos t$, $y = \sin t$ at $t = \dfrac{\pi}{4}$.",
    ans=r"$-1$",
    work=r"""$$\frac{dy}{dx} = \frac{\cos t}{-\sin t} = -\cot t. \qquad \text{At } t = \tfrac{\pi}{4}:\ \frac{\sqrt2/2}{-\sqrt2/2} = -1.$$

Check: the curve is the unit circle, and the tangent at $\big(\frac{\sqrt2}{2}, \frac{\sqrt2}{2}\big)$ is perpendicular to the radius (slope $1$), so its slope is $-1$.""")

# ---------------------------------------------------------------- 10. Polar area
add(n=30, sec=10, tags=["polar-area", "cardioid", "half-angle"], fig="p30",
    prompt=r"Find the exact area of the shaded region: the part inside the cardioid $r = 3 + 3\cos\theta$ in the first quadrant.",
    ans=r"$A = \dfrac{27\pi}{8} + 9$",
    work=r"""The first quadrant is $0 \le \theta \le \frac{\pi}{2}$:

$$A = \frac12\int_0^{\pi/2}(3 + 3\cos\theta)^2\,d\theta = \frac92\int_0^{\pi/2}\big(1 + 2\cos\theta + \cos^2\theta\big)\,d\theta.$$

With $\cos^2\theta = \frac12(1 + \cos 2\theta)$:

$$A = \frac92\Big[\frac{3\theta}{2} + 2\sin\theta + \frac{\sin 2\theta}{4}\Big]_0^{\pi/2} = \frac92\Big(\frac{3\pi}{4} + 2\Big) = \frac{27\pi}{8} + 9 \approx 19.60.$$""")

add(n=31, sec=10, tags=["polar-area", "rose", "half-angle"], fig="p31",
    prompt=r"Find the exact area of one petal of the rose $r = \cos(2\theta)$ (the shaded petal).",
    ans=r"$A = \dfrac{\pi}{8}$",
    work=r"""The petal on the positive $x$-axis runs between the zeros of $\cos 2\theta$: $\theta = -\frac{\pi}{4}$ to $\frac{\pi}{4}$.

$$\begin{aligned}A &= \frac12\int_{-\pi/4}^{\pi/4}\cos^2(2\theta)\,d\theta = \frac14\int_{-\pi/4}^{\pi/4}(1 + \cos 4\theta)\,d\theta\\ &= \frac14\Big[\theta + \frac{\sin 4\theta}{4}\Big]_{-\pi/4}^{\pi/4} = \frac14\cdot\frac{\pi}{2} = \frac{\pi}{8}.\end{aligned}$$""")

add(n=32, sec=10, tags=["polar-area", "circle", "half-angle"], fig="p32",
    prompt=r"Find the exact area enclosed by the circle $r = 4\sin\theta$.",
    ans=r"$A = 4\pi$",
    work=r"""The circle is traced **once** for $0 \le \theta \le \pi$ (going to $2\pi$ would trace it twice and double the answer).

$$\begin{aligned}A &= \frac12\int_0^{\pi}16\sin^2\theta\,d\theta = 4\int_0^{\pi}(1 - \cos 2\theta)\,d\theta\\ &= 4\Big[\theta - \frac{\sin 2\theta}{2}\Big]_0^{\pi} = 4\pi.\end{aligned}$$

Check: $r = 4\sin\theta \iff x^2 + (y - 2)^2 = 4$, a circle of radius 2, and $\pi(2)^2 = 4\pi$.""")

assert [p["n"] for p in P] == list(range(1, 33))
