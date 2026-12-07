/* Homework 6.4 — Work (WebAssign, transcribed from the screenshots in img/).
 * Schema: see the header of assets/js/hw-engine.js. Answers match the graded submissions in the screenshots. */
(function () {
  const R = String.raw;
  const hooke = R`According to Hooke's Law, the force required to hold the spring stretched $x$ m beyond its natural length is given by $f(x) = kx$, where $k$ is the spring constant.`;
  const pump = R`A tank is full of water. Find the work required to pump the water out of the spout.`;
  window.HW = {
    id: "mat231-hw-6-4", sec: "6.4", title: "Work", deck: null, quiz: null,
    intro: R`$W = \int_a^b F(x)\,dx$ for a variable force. For pumping and lifting, chop the <em>object</em> into thin slices and add (weight of slice) × (distance that slice travels): $W = \int \rho g\,A(x)\,(\text{distance})\,dx$ in SI, or $\int (\text{weight density})\,A(x)\,(\text{distance})\,dx$ in ft-lb.`,
    problems: [
      { n: 1, tags: ["work", "variable-force", "power-rule"], src: ["p1_.png"],
        prompt: R`A variable force of $2x^{-2}$ pounds moves an object along a straight line when it is $x$ feet from the origin. Calculate the work done (in ft-lb) in moving the object from $x = 1$ ft to $x = 13$ ft. (Two decimal places.)`,
        a: R`$\dfrac{24}{13} \approx 1.85$ ft-lb`,
        w: R`<p>$$W = \int_1^{13} 2x^{-2}\,dx = \Big[-\frac2x\Big]_1^{13} = 2 - \frac2{13} = \frac{24}{13}.$$</p>` },
      { n: 2, tags: ["work", "variable-force", "graph-reading", "area"], src: ["p2_.png"], fig: [{ img: "img/p2_fig.png", alt: "Force F (N) vs x (m): rises linearly from 0 to 24 N at x = 20, then constant 24 N to x = 40" }],
        prompt: R`Shown is the graph of a force function (in newtons) that increases to its maximum value and then remains constant. How much work $W$ is done (in J) by the force in moving an object a distance of 40 m?`,
        a: "$720$ J",
        w: R`<p>Work is the area under $F(x)$: triangle $\tfrac12(20)(24) = 240$ plus rectangle $20 \cdot 24 = 480$; total $720$ J.</p>` },
      { n: 3, tags: ["work", "hookes-law", "spring", "unit-conversion"], src: ["p3_.png"],
        prompt: R`A force of 12 lb is required to hold a spring stretched 4 in. beyond its natural length. How much work $W$ is done in stretching it from its natural length to 7 in. beyond its natural length?`,
        a: R`$\dfrac{49}{8}$ ft-lb $= 6.125$ ft-lb`,
        w: R`<p>Work in feet: $4$ in $= \tfrac13$ ft, so $k = 12 \div \tfrac13 = 36$ lb/ft. $7$ in $= \tfrac7{12}$ ft.
            $$W = \int_0^{7/12} 36x\,dx = 18\Big(\frac7{12}\Big)^2 = \frac{18\cdot49}{144} = \frac{49}{8}.$$</p>` },
      { n: 4, tags: ["work", "hookes-law", "spring", "unit-conversion"], src: ["p4_.png"],
        prompt: hooke + R` Suppose that 5 J of work is needed to stretch a spring from its natural length of 34 cm to a length of 58 cm.`,
        parts: [
          { l: "k", q: R`Find the exact value of $k$, in N/m.`, a: R`$\dfrac{3125}{18}$ N/m $\approx 173.6$`,
            w: R`<p>Stretch $0.58 - 0.34 = 0.24$ m: $5 = \int_0^{0.24}kx\,dx = \tfrac k2(0.0576) \Rightarrow k = \dfrac{10}{0.0576} = \dfrac{3125}{18}$.</p>` },
          { l: "(a)", q: "How much work (in J) is needed to stretch the spring from 42 cm to 50 cm? (Two decimal places.)", a: R`$\dfrac{30}{18} = \dfrac53 \approx 1.67$ J`,
            w: R`<p>Measured from the natural length: $x$ from $0.08$ to $0.16$ m. $W = \tfrac k2(0.16^2 - 0.08^2) = \dfrac{3125}{36}(0.0192) = \dfrac53$.</p>` },
          { l: "(b)", q: "How far beyond its natural length (in cm) will a force of 20 N keep the spring stretched? (One decimal place.)", a: "$11.5$ cm",
            w: R`<p>$x = \dfrac{20}{k} = \dfrac{20\cdot18}{3125} = 0.1152$ m $\approx 11.5$ cm.</p>` },
        ] },
      { n: 5, tags: ["work", "hookes-law", "spring", "system-of-equations"], src: ["p5_.png"],
        prompt: hooke + R` Suppose that 5.4 J of work is needed to stretch a spring from 15 cm to 21 cm and another 9 J is needed to stretch it from 21 cm to 27 cm.`,
        parts: [
          { l: "k", q: R`Find the exact value of $k$, in N/m.`, a: "$1000$ N/m" },
          { l: "L", q: "What is the natural length of the spring, in cm?", a: "$9$ cm" },
        ],
        w: R`<p>Natural length $L$ (m). $W = \tfrac k2\big[(b - L)^2 - (a - L)^2\big]$, and $(b - L)^2 - (a - L)^2 = (b - a)(a + b - 2L)$:</p>
            <p>$5.4 = \tfrac k2(0.06)(0.36 - 2L)$ and $9 = \tfrac k2(0.06)(0.48 - 2L)$. Divide: $\dfrac{0.48 - 2L}{0.36 - 2L} = \dfrac{9}{5.4} = \dfrac53 \Rightarrow 1.44 - 6L = 1.80 - 10L \Rightarrow L = 0.09$ m.</p>
            <p>Then $5.4 = 0.03k(0.18) \Rightarrow k = 1000$ N/m.</p>` },
      { n: 6, tags: ["work", "rope", "riemann-sum", "lifting"], src: ["p6_.png"],
        prompt: R`A heavy rope, 40 ft long, weighs 0.7 lb/ft and hangs over the edge of a building 90 ft high. (Let $x$ be the distance in feet below the top of the building.)`,
        parts: [
          { l: "(a) sum", q: "How much work is done in pulling the rope to the top of the building? Riemann sum:", a: R`$\displaystyle\lim_{n\to\infty}\sum_{i=1}^n 0.7x_i\,\Delta x$`,
            w: R`<p>A piece of length $\Delta x$ at depth $x_i$ weighs $0.7\,\Delta x$ lb and is lifted $x_i$ ft.</p>` },
          { l: "(a) integral", q: "Express the work as an integral.", a: R`$\displaystyle\int_0^{40} 0.7x\,dx$` },
          { l: "(a) W", q: "Evaluate the integral.", a: "$560$ ft-lb", w: R`<p>$0.35(40)^2 = 560$.</p>` },
          { l: "(b) sum", q: "How much work is done in pulling half the rope to the top of the building? Riemann sum:", a: R`$\displaystyle\lim_{n\to\infty}\sum_{i=1}^n 0.7(40 - x_i)\,\Delta x$`,
            w: R`<p>WebAssign's form: after $x$ ft have been pulled up, $40 - x$ ft still hangs, weighing $0.7(40 - x)$ lb; pulling it another $\Delta x$ takes $0.7(40 - x)\Delta x$.</p>` },
          { l: "(b) integral", q: "Express the work as an integral.", a: R`$\displaystyle\int_0^{20} 0.7(40 - x)\,dx$` },
          { l: "(b) W", q: "Evaluate the integral.", a: "$420$ ft-lb",
            w: R`<p>$0.7\big[40x - \tfrac{x^2}2\big]_0^{20} = 0.7(800 - 200) = 420$. Check by slices: the top 20 ft are each lifted their depth ($\int_0^{20}0.7x\,dx = 140$); the bottom 20 ft (14 lb) all rise 20 ft ($280$); $140 + 280 = 420$.</p>` },
        ] },
      { n: 7, tags: ["work", "cable", "riemann-sum", "lifting"], src: ["p7_.png"],
        prompt: R`A cable that weighs 4 lb/ft is used to lift 500 lb of coal up a mine shaft 350 ft deep. Find the work done. (Let $x$ be the distance in feet below the top of the shaft.)`,
        parts: [
          { l: "sum", q: "Riemann sum", a: R`$\displaystyle\lim_{n\to\infty}\sum_{i=1}^n (4x_i + 500)\,\Delta x$`,
            w: R`<p>When the coal is $x$ ft down, the hanging load is $500$ lb of coal plus $4x$ lb of cable; raising it $\Delta x$ takes $(4x + 500)\Delta x$.</p>` },
          { l: "integral", q: "Express the work as an integral.", a: R`$\displaystyle\int_0^{350}(4x + 500)\,dx$` },
          { l: "W", q: "Evaluate the integral.", a: "$420{,}000$ ft-lb", w: R`<p>$2(350)^2 + 500(350) = 245{,}000 + 175{,}000 = 420{,}000$.</p>` },
        ] },
      { n: 8, tags: ["work", "leaky-bucket", "rope", "riemann-sum", "lifting"], src: ["p8_.png"],
        prompt: R`A leaky 10-kg bucket is lifted from the ground to a height of 15 m at a constant speed with a rope that weighs 0.6 kg/m. Initially the bucket contains 45 kg of water, but the water leaks at a constant rate and finishes draining just as the bucket reaches the 15-m level. How much work is done? (Use $9.8$ m/s² for $g$; let $x$ be the height in meters above the ground.)`,
        parts: [
          { l: "sum", q: "Riemann sum", a: R`$\displaystyle\lim_{n\to\infty}\sum_{i=1}^n 9.8\,(64 - 3.6x_i)\,\Delta x$`,
            w: R`<p>Mass being lifted at height $x$: bucket $10$, water $45\big(1 - \tfrac x{15}\big) = 45 - 3x$, rope still hanging $0.6(15 - x) = 9 - 0.6x$. Total $64 - 3.6x$ kg; force $9.8(64 - 3.6x)$ N.</p>` },
          { l: "integral", q: "Express the work (in J) as an integral in terms of $x$.", a: R`$\displaystyle\int_0^{15} 9.8\,(64 - 3.6x)\,dx$` },
          { l: "W", q: "Evaluate the integral (nearest integer).", a: "$5439$ J", w: R`<p>$9.8\big[64x - 1.8x^2\big]_0^{15} = 9.8(960 - 405) = 9.8(555) = 5439$.</p>` },
        ] },
      { n: 9, tags: ["work", "pumping", "tank", "riemann-sum"], src: ["p9_.png"],
        prompt: R`An aquarium 6 m long, 1 m wide, and 1 m deep is full of water. Find the work needed to pump half of the water out of the aquarium. (Use $9.8$ m/s² for $g$ and the density of water $1000$ kg/m³; let $x$ be the depth in meters below the top of the tank.)`,
        parts: [
          { l: "sum", q: "Riemann sum", a: R`$\displaystyle\lim_{n\to\infty}\sum_{i=1}^n 58800\,x_i\,\Delta x$`,
            w: R`<p>A slab at depth $x_i$: volume $6\cdot1\cdot\Delta x$, weight $1000(9.8)(6)\Delta x = 58800\,\Delta x$ N, lifted $x_i$ m.</p>
                <p class="src-note">WebAssign marked this blank wrong on the graded attempt even though the integral with the same integrand was accepted — most likely an input-format issue, not the math.</p>` },
          { l: "integral", q: "Express the work (in J) as an integral in terms of $x$.", a: R`$\displaystyle\int_0^{0.5} 58800\,x\,dx$`, w: R`<p>Half the water is the top half-metre.</p>` },
          { l: "W", q: "Evaluate the integral (in J).", a: "$7350$ J", w: R`<p>$29400(0.5)^2 = 7350$.</p>` },
        ] },
      { n: 10, tags: ["work", "pumping", "tank", "trough", "similar-triangles"], src: ["p10_.png"], fig: [{ img: "img/p10_fig.png", alt: "Trough with triangular cross-section: 4 m wide at top, 4 m deep, 6 m long; spout rises 2 m above the top" }],
        prompt: pump + R` (Use $9.8$ m/s² for $g$ and $1000$ kg/m³ for the density of water.) The tank is a trough 6 m long whose cross-section is a triangle 4 m wide at the top and 4 m deep (vertex down); the spout is 2 m above the top.`,
        a: R`$W = 1{,}568{,}000$ J`,
        w: R`<p>Let $y$ be the depth below the top ($0 \le y \le 4$). Similar triangles: width $= 4 - y$. Slab volume $6(4 - y)\,dy$, lifted $y + 2$ m.</p>
            <p>$$W = 9800\cdot 6\int_0^4 (4 - y)(y + 2)\,dy = 58800\int_0^4(8 + 2y - y^2)\,dy = 58800\Big(32 + 16 - \tfrac{64}{3}\Big) = 58800\cdot\tfrac{80}{3} = 1{,}568{,}000.$$</p>` },
      { n: 11, tags: ["work", "pumping", "tank", "sphere"], src: ["p11_.png"], fig: [{ img: "img/p11_fig.png", alt: "Spherical tank of radius 6 m with a spout 2 m above the top" }],
        prompt: pump + R` (Use $9.8$ m/s² for $g$ and $1000$ kg/m³ for the density of water. Nearest whole number.) The tank is a sphere of radius 6 m; the spout is 2 m above the top.`,
        a: "$70{,}934{,}649$ J",
        w: R`<p>Put $y = 0$ at the centre ($-6 \le y \le 6$). A slab at height $y$ is a disk of radius $\sqrt{36 - y^2}$; it rises to $6 + 2 = 8$, a distance $8 - y$.</p>
            <p>$$W = 9800\pi\int_{-6}^{6}(36 - y^2)(8 - y)\,dy = 9800\pi\cdot 8\int_{-6}^{6}(36 - y^2)\,dy = 9800\pi\cdot 8\cdot 288 = 22{,}579{,}200\,\pi \approx 70{,}934{,}649.$$ (The $-y(36 - y^2)$ part is odd.)</p>` },
      { n: 12, tags: ["work", "pumping", "tank", "frustum", "similar-triangles"], src: ["p12_.png"], fig: [{ img: "img/p12_fig.png", alt: "Frustum-of-a-cone tank: top radius 6 ft, bottom radius 3 ft, height 10 ft, spout at the top rim" }],
        prompt: R`A tank is full of water. Find the work (in ft-lb) required to pump the water out of the spout. Use the fact that water weighs $62.5$ lb/ft³. (Nearest whole number.) The tank is a frustum of a cone: top radius 6 ft, bottom radius 3 ft, height 10 ft, spout at the top.`,
        a: "$161{,}988$ ft-lb",
        w: R`<p>Depth $y$ below the top ($0 \le y \le 10$): the radius shrinks linearly from 6 to 3, $r(y) = 6 - 0.3y$. Slab weight $62.5\pi r^2\,dy$, lifted $y$.</p>
            <p>$$W = 62.5\pi\int_0^{10}(6 - 0.3y)^2\,y\,dy = 62.5\pi\int_0^{10}(36y - 3.6y^2 + 0.09y^3)\,dy = 62.5\pi(1800 - 1200 + 225) = 51{,}562.5\,\pi \approx 161{,}988.$$</p>` },
      { n: 13, tags: ["work", "pumping", "tank", "sphere", "half-full"], src: ["p13_.png"], fig: [{ img: "img/p13_fig.png", alt: "Spherical tank of radius 12 m with a spout 4 m above the top" }],
        prompt: R`A tank is half full of oil that has a density of $900$ kg/m³. Find the work $W$ (in J) required to pump the oil out of the spout. (Use $9.8$ m/s² for $g$. Nearest whole number.) The tank is a sphere of radius 12 m; the spout is 4 m above the top.`,
        a: "$654{,}372{,}136$ J",
        w: R`<p>Centre at $y = 0$; the oil fills $-12 \le y \le 0$. A slab is a disk of area $\pi(144 - y^2)$, lifted to $12 + 4 = 16$: distance $16 - y$.</p>
            <p>$$W = 900(9.8)\pi\int_{-12}^{0}(144 - y^2)(16 - y)\,dy.$$ $\int_{-12}^0 16(144 - y^2)\,dy = 16\cdot1152 = 18432$ and $\int_{-12}^0 -y(144 - y^2)\,dy = 5184$, total $23616$.</p>
            <p>$W = 8820\pi(23616) = 208{,}293{,}120\,\pi \approx 654{,}372{,}136$.</p>` },
      { n: 14, tags: ["work", "pyramid", "similar-triangles", "applied"], src: ["p14_.png"],
        prompt: R`The Great Pyramid of King Khufu was built of limestone in Egypt over a 20-year time period from 2580 BC to 2560 BC. Its base is a square with side length 756 ft and its height when built was 481 ft. The density of the limestone is about $150$ lb/ft³.`,
        parts: [
          { l: "(a)", q: R`Estimate the total work done in building the pyramid (in units of $10^{12}$ ft-lb, three decimals).`, a: R`$1.653 \times 10^{12}$ ft-lb`,
            w: R`<p>A layer at height $y$ has side $756\big(1 - \tfrac{y}{481}\big)$ and is lifted $y$:
              $$W = 150\int_0^{481} 756^2\Big(1 - \frac y{481}\Big)^2 y\,dy = 150\cdot756^2\cdot\frac{481^2}{12} \approx 1.6529\times10^{12}.$$
              ($\int_0^h (1 - y/h)^2 y\,dy = h^2/12$.)</p>` },
          { l: "(b)", q: "If each laborer worked 10 hours a day for 20 years, for 340 days a year, and did 290 ft-lb/h of work in lifting the limestone blocks into place, about how many laborers were needed? (Nearest whole number.)", a: "$83{,}818$ laborers",
            w: R`<p>One laborer: $290 \cdot 10 \cdot 340 \cdot 20 = 19{,}720{,}000$ ft-lb. $\dfrac{1.6529\times10^{12}}{1.972\times10^{7}} \approx 83{,}818$.</p>` },
        ] },
    ],
  };
})();
