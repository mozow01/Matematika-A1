(() => {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const C = {
    ink: "#414d58",
    muted: "#74818a",
    axis: "#b7c0c6",
    grid: "#e8ecef",
    blue: "#6f91a1",
    plum: "#927f99",
    sage: "#789488",
    sand: "#b39a70",
    paleBlue: "#edf3f5",
    palePlum: "#f3eff4",
    paleSage: "#eef4f1",
    paleSand: "#f6f2e9"
  };

  function el(parent, name, attrs = {}) {
    const node = document.createElementNS(NS, name);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    parent.appendChild(node);
    return node;
  }

  function clear(svg) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
  }

  function line(svg, x1, y1, x2, y2, color = C.axis, width = 1, dash = "") {
    return el(svg, "line", {
      x1, y1, x2, y2,
      stroke: color,
      "stroke-width": width,
      "stroke-dasharray": dash,
      "vector-effect": "non-scaling-stroke"
    });
  }

  function label(svg, x, y, value, anchor = "middle", color = C.ink, size = 12) {
    const node = el(svg, "text", {
      x, y,
      "text-anchor": anchor,
      fill: color,
      "font-size": size
    });
    node.textContent = value;
    return node;
  }

  function circle(svg, cx, cy, r, fill, stroke = "#fff", width = 1.2) {
    return el(svg, "circle", {
      cx, cy, r, fill, stroke,
      "stroke-width": width,
      "vector-effect": "non-scaling-stroke"
    });
  }

  function path(svg, points, color = C.ink, width = 1.6, fill = "none", opacity = 1) {
    if (!points.length) return null;
    const d = points.map((p, index) =>
      (index ? "L" : "M") + p[0].toFixed(2) + "," + p[1].toFixed(2)
    ).join(" ");
    return el(svg, "path", {
      d, fill, stroke: color,
      "stroke-width": width,
      "stroke-linejoin": "round",
      "stroke-linecap": "round",
      opacity,
      "vector-effect": "non-scaling-stroke"
    });
  }

  function polygon(svg, points, fill, opacity = 1, stroke = "none", width = 0) {
    return el(svg, "polygon", {
      points: points.map(p => p[0].toFixed(2) + "," + p[1].toFixed(2)).join(" "),
      fill, opacity, stroke,
      "stroke-width": width,
      "vector-effect": "non-scaling-stroke"
    });
  }

  function mapping(box, xmin, xmax, ymin, ymax) {
    return {
      px: x => box.left + (x - xmin) * (box.right - box.left) / (xmax - xmin),
      py: y => box.bottom - (y - ymin) * (box.bottom - box.top) / (ymax - ymin)
    };
  }

  function axes(svg, box, xmin, xmax, ymin, ymax, xTicks = [], yTicks = []) {
    const { px, py } = mapping(box, xmin, xmax, ymin, ymax);
    const xAxisY = ymin <= 0 && ymax >= 0 ? py(0) : box.bottom;
    const yAxisX = xmin <= 0 && xmax >= 0 ? px(0) : box.left;

    yTicks.forEach(value => {
      line(svg, box.left, py(value), box.right, py(value), C.grid, .8);
      label(svg, box.left - 7, py(value) + 4, String(value).replace(".", ","), "end", C.muted, 10);
    });
    xTicks.forEach(({ value, text }) => {
      line(svg, px(value), box.top, px(value), box.bottom, C.grid, .8);
      label(svg, px(value), box.bottom + 18, text, "middle", C.muted, 10);
    });

    line(svg, box.left, xAxisY, box.right, xAxisY, C.axis, 1);
    line(svg, yAxisX, box.top, yAxisX, box.bottom, C.axis, 1);
    return { px, py };
  }

  function sample(fn, xmin, xmax, count, px, py) {
    const points = [];
    for (let i = 0; i <= count; i += 1) {
      const x = xmin + (xmax - xmin) * i / count;
      points.push([px(x), py(fn(x))]);
    }
    return points;
  }

  function areaPoints(fn, x0, x1, count, px, py, base = 0) {
    const points = [[px(x0), py(base)]];
    for (let i = 0; i <= count; i += 1) {
      const x = x0 + (x1 - x0) * i / count;
      points.push([px(x), py(fn(x))]);
    }
    points.push([px(x1), py(base)]);
    return points;
  }

  function trapezoid(fn, a, b, count = 300) {
    const h = (b - a) / count;
    let sum = .5 * (fn(a) + fn(b));
    for (let i = 1; i < count; i += 1) sum += fn(a + i * h);
    return sum * h;
  }

  function drawRiemann(container) {
    const svg = container.querySelector("svg");
    const input = container.querySelector("[data-l12-riemann-n]");
    const output = container.querySelector("[data-l12-riemann-n-value]");
    const readout = container.querySelector("[data-l12-riemann-readout]");
    const box = { left: 58, right: 790, top: 24, bottom: 300 };
    const f = x => .74 + .34 * Math.sin(1.25 * x) + .065 * x;

    function redraw() {
      clear(svg);
      const n = Number(input.value);
      output.value = String(n);
      output.textContent = String(n);
      const { px, py } = axes(
        svg, box, 0, 6, 0, 1.65,
        [0, 1, 2, 3, 4, 5, 6].map(value => ({ value, text: String(value) })),
        [.5, 1, 1.5]
      );
      const dx = 6 / n;
      let sum = 0;

      for (let i = 0; i < n; i += 1) {
        const x0 = i * dx;
        const x1 = x0 + dx;
        const xi = x0 + dx * (i % 2 ? .68 : .38);
        const height = f(xi);
        sum += height * dx;
        el(svg, "rect", {
          x: px(x0),
          y: py(height),
          width: px(x1) - px(x0),
          height: py(0) - py(height),
          fill: C.paleBlue,
          "fill-opacity": .82,
          stroke: C.blue,
          "stroke-width": .85,
          "vector-effect": "non-scaling-stroke"
        });
        line(svg, px(xi), py(0), px(xi), py(height), C.blue, .7, "3 3");
        circle(svg, px(xi), py(height), 2.8, C.blue);
      }

      path(svg, sample(f, 0, 6, 420, px, py), C.ink, 1.65);
      label(svg, box.right - 5, box.top + 17, "f", "end", C.ink, 13);
      label(svg, box.right + 4, py(0) - 6, "x", "start", C.muted, 11);
      label(svg, box.left + 5, box.bottom + 44, "Dom(η) = Φ", "start", C.muted, 11);
      readout.textContent = "|η| = " + dx.toFixed(3).replace(".", ",") +
        "     σᶠη ≈ " + sum.toFixed(4).replace(".", ",");
    }

    input.addEventListener("input", redraw);
    redraw();
  }

  function drawIntegralProperties(container) {
    const svg = container.querySelector("svg");
    clear(svg);
    const left = { left: 42, right: 392, top: 48, bottom: 300 };
    const right = { left: 440, right: 790, top: 48, bottom: 300 };
    const f = x => .48 + .18 * x + .24 * Math.sin(1.45 * x);
    const g = x => f(x) + .38 + .07 * Math.cos(1.1 * x);
    const c = 2.25;

    let map = axes(svg, left, 0, 4, 0, 1.7, [], []);
    polygon(svg, areaPoints(f, 0, c, 90, map.px, map.py), C.paleBlue, .95);
    polygon(svg, areaPoints(f, c, 4, 70, map.px, map.py), C.palePlum, .95);
    path(svg, sample(f, 0, 4, 260, map.px, map.py), C.ink, 1.55);
    line(svg, map.px(c), map.py(0), map.px(c), map.py(f(c)), C.plum, 1, "4 4");
    label(svg, (map.px(0) + map.px(c)) / 2, map.py(.25), "∫ₐᶜ f", "middle", C.blue, 13);
    label(svg, (map.px(c) + map.px(4)) / 2, map.py(.25), "∫ᶜᵇ f", "middle", C.plum, 13);
    label(svg, (left.left + left.right) / 2, 28, "intervallum szerinti additivitás", "middle", C.ink, 13);
    label(svg, map.px(0), left.bottom + 18, "a", "middle", C.muted, 10);
    label(svg, map.px(c), left.bottom + 18, "c", "middle", C.muted, 10);
    label(svg, map.px(4), left.bottom + 18, "b", "middle", C.muted, 10);

    map = axes(svg, right, 0, 4, 0, 2.1, [], []);
    polygon(svg, areaPoints(f, 0, 4, 180, map.px, map.py), C.paleBlue, .9);
    const band = sample(g, 0, 4, 180, map.px, map.py)
      .concat(sample(f, 4, 0, 180, map.px, map.py));
    polygon(svg, band, C.paleSage, .95);
    path(svg, sample(f, 0, 4, 240, map.px, map.py), C.blue, 1.45);
    path(svg, sample(g, 0, 4, 240, map.px, map.py), C.sage, 1.45);
    label(svg, right.right - 8, map.py(f(3.8)) + 15, "f", "end", C.blue, 12);
    label(svg, right.right - 8, map.py(g(3.8)) - 8, "g", "end", C.sage, 12);
    label(svg, (right.left + right.right) / 2, 28, "monotonitás: f ≤ g", "middle", C.ink, 13);
    label(svg, (right.left + right.right) / 2, 332, "∫ f ≤ ∫ g", "middle", C.muted, 13);
  }

  function drawStepIntegral(container) {
    const svg = container.querySelector("svg");
    clear(svg);
    const left = { left: 48, right: 385, top: 45, bottom: 292 };
    const right = { left: 445, right: 782, top: 45, bottom: 292 };
    let map = axes(svg, left, 0, 2, 0, 2.45,
      [0, 1, 2].map(value => ({ value, text: String(value) })), [1, 2]);
    line(svg, map.px(0), map.py(1), map.px(1), map.py(1), C.blue, 1.65);
    line(svg, map.px(1), map.py(2), map.px(2), map.py(2), C.blue, 1.65);
    circle(svg, map.px(1), map.py(1), 4, "#fff", C.blue, 1.3);
    circle(svg, map.px(1), map.py(2), 3.8, C.blue);
    label(svg, (left.left + left.right) / 2, 27, "integrandus f", "middle", C.ink, 13);

    map = axes(svg, right, 0, 2, 0, 3.25,
      [0, 1, 2].map(value => ({ value, text: String(value) })), [1, 2, 3]);
    path(svg, [
      [map.px(0), map.py(0)],
      [map.px(1), map.py(1)],
      [map.px(2), map.py(3)]
    ], C.plum, 1.75);
    circle(svg, map.px(1), map.py(1), 3.6, C.plum);
    label(svg, map.px(.55), map.py(.55) - 10, "meredekség 1", "middle", C.blue, 10);
    label(svg, map.px(1.55), map.py(2.1) - 10, "meredekség 2", "middle", C.plum, 10);
    label(svg, (right.left + right.right) / 2, 27, "F(x)=∫₀ˣ f", "middle", C.ink, 13);
  }

  function drawFTC(container) {
    const svg = container.querySelector("svg");
    const input = container.querySelector("[data-l12-ftc-h]");
    const output = container.querySelector("[data-l12-ftc-h-value]");
    const readout = container.querySelector("[data-l12-ftc-readout]");
    const box = { left: 58, right: 790, top: 28, bottom: 305 };
    const f = x => .72 + .31 * Math.sin(1.18 * x) + .055 * x;
    const x0 = 2.6;

    function redraw() {
      clear(svg);
      const span = Number(input.value);
      const x1 = x0 - .48 * span;
      const x2 = x0 + .52 * span;
      output.value = span.toFixed(2).replace(".", ",");
      output.textContent = output.value;
      const { px, py } = axes(svg, box, 0, 5.2, 0, 1.55,
        [0, 1, 2, 3, 4, 5].map(value => ({ value, text: String(value) })),
        [.5, 1, 1.5]
      );
      const avg = trapezoid(f, x1, x2, 240) / (x2 - x1);
      polygon(svg, areaPoints(f, x1, x2, 120, px, py), C.paleBlue, .9);
      el(svg, "rect", {
        x: px(x1),
        y: py(avg),
        width: px(x2) - px(x1),
        height: py(0) - py(avg),
        fill: C.paleSage,
        "fill-opacity": .58,
        stroke: C.sage,
        "stroke-width": .9,
        "vector-effect": "non-scaling-stroke"
      });
      path(svg, sample(f, 0, 5.2, 360, px, py), C.ink, 1.6);
      line(svg, px(x1), py(0), px(x1), py(f(x1)), C.blue, 1, "4 4");
      line(svg, px(x2), py(0), px(x2), py(f(x2)), C.blue, 1, "4 4");
      line(svg, px(x0), py(0), px(x0), py(f(x0)), C.plum, .9, "3 4");
      line(svg, px(x1), py(f(x0)), px(x2), py(f(x0)), C.plum, .9, "5 4");
      circle(svg, px(x0), py(f(x0)), 3.7, C.plum);
      if (span < .42) {
        label(svg, px(x0), box.bottom + 20, "x₁, x₀, x₂", "middle", C.blue, 11);
      } else {
        label(svg, px(x1), box.bottom + 19, "x₁", "middle", C.blue, 11);
        label(svg, px(x0), box.bottom + 36, "x₀", "middle", C.plum, 11);
        label(svg, px(x2), box.bottom + 19, "x₂", "middle", C.blue, 11);
      }
      label(svg, px(x2) + 7, py(f(x0)) - 7, "f(x₀)", "start", C.plum, 11);
      label(svg, (px(x1) + px(x2)) / 2, py(avg) - 9, "átlagmagasság", "middle", C.sage, 11);
      readout.textContent = "átlag = " + avg.toFixed(4).replace(".", ",") +
        "     f(x₀) = " + f(x0).toFixed(4).replace(".", ",");
    }

    input.addEventListener("input", redraw);
    redraw();
  }

  function drawIntegralLipschitz(container) {
    const svg = container.querySelector("svg");
    clear(svg);
    const box = { left: 58, right: 790, top: 28, bottom: 300 };
    const f = x => .25 + .55 * Math.sin(x);
    const F = x => .25 * x + .55 * (1 - Math.cos(x));
    const M = .8;
    const x0 = 3;
    const y0 = F(x0);
    const { px, py } = axes(svg, box, 0, 6, -.65, 3.65,
      [0, 1, 2, 3, 4, 5, 6].map(value => ({ value, text: String(value) })),
      [0, 1, 2, 3]
    );
    const upper = x => y0 + M * Math.abs(x - x0);
    const lower = x => y0 - M * Math.abs(x - x0);
    const cone = sample(upper, 0, 6, 200, px, py)
      .concat(sample(lower, 6, 0, 200, px, py));
    polygon(svg, cone, C.paleSand, .58);
    path(svg, sample(upper, 0, 6, 240, px, py), C.sand, .95, "none", .9);
    path(svg, sample(lower, 0, 6, 240, px, py), C.sand, .95, "none", .9);
    path(svg, sample(F, 0, 6, 420, px, py), C.plum, 1.7);
    circle(svg, px(x0), py(y0), 4, C.plum);
    label(svg, px(x0) + 8, py(y0) - 10, "(x₀,F(x₀))", "start", C.plum, 11);
    label(svg, box.right - 6, box.top + 17, "|meredekség| ≤ M", "end", C.sand, 12);
    label(svg, box.right - 8, py(F(5.8)) - 9, "F", "end", C.plum, 12);
  }

  function sinc(x) {
    return Math.abs(x) < 1e-10 ? 1 : Math.sin(x) / x;
  }

  function drawSineIntegral(container) {
    const svg = container.querySelector("svg");
    clear(svg);
    const xmax = 4 * Math.PI;
    const left = { left: 48, right: 392, top: 48, bottom: 310 };
    const right = { left: 440, right: 790, top: 48, bottom: 310 };
    const tickData = [0, 1, 2, 3, 4].map(k => ({
      value: k * Math.PI,
      text: k === 0 ? "0" : (k === 1 ? "π" : k + "π")
    }));

    let map = axes(svg, left, 0, xmax, -.3, 1.08, tickData, [0, .5, 1]);
    for (let k = 0; k < 4; k += 1) {
      el(svg, "rect", {
        x: map.px(k * Math.PI),
        y: left.top,
        width: map.px((k + 1) * Math.PI) - map.px(k * Math.PI),
        height: left.bottom - left.top,
        fill: k % 2 ? C.palePlum : C.paleSage,
        "fill-opacity": .55
      });
    }
    path(svg, sample(sinc, 0, xmax, 600, map.px, map.py), C.blue, 1.55);
    label(svg, (left.left + left.right) / 2, 28, "s(x)=sin x / x", "middle", C.ink, 13);

    const count = 700;
    const dx = xmax / count;
    const cumulative = [[0, 0]];
    let acc = 0;
    for (let i = 1; i <= count; i += 1) {
      const x0 = (i - 1) * dx;
      const x1 = i * dx;
      acc += .5 * (sinc(x0) + sinc(x1)) * dx;
      cumulative.push([x1, acc]);
    }

    map = axes(svg, right, 0, xmax, 0, 2.08, tickData, [.5, 1, 1.5, 2]);
    for (let k = 0; k < 4; k += 1) {
      el(svg, "rect", {
        x: map.px(k * Math.PI),
        y: right.top,
        width: map.px((k + 1) * Math.PI) - map.px(k * Math.PI),
        height: right.bottom - right.top,
        fill: k % 2 ? C.palePlum : C.paleSage,
        "fill-opacity": .5
      });
      label(svg,
        (map.px(k * Math.PI) + map.px((k + 1) * Math.PI)) / 2,
        right.top + 20,
        k % 2 ? "csökken" : "nő",
        "middle",
        k % 2 ? C.plum : C.sage,
        10
      );
    }
    path(svg, cumulative.map(p => [map.px(p[0]), map.py(p[1])]), C.plum, 1.7);
    label(svg, (right.left + right.right) / 2, 28, "Si(x)=∫₀ˣ s(t)dt", "middle", C.ink, 13);
  }

  function drawNewtonLeibniz(container) {
    const svg = container.querySelector("svg");
    clear(svg);
    const box = { left: 58, right: 790, top: 28, bottom: 305 };
    const F = x => .09 * x * x + .22 * x + .35;
    const dF = x => .18 * x + .22;
    const division = [0, 1.35, 2.8, 4.35, 6];
    const subscripts = ["₀", "₁", "₂", "₃", "₄"];
    const { px, py } = axes(
      svg,
      box,
      0,
      6,
      0,
      5.3,
      division.map((value, i) => ({ value, text: "x" + subscripts[i] })),
      [1, 2, 3, 4, 5]
    );

    division.forEach(x => {
      line(svg, px(x), py(0), px(x), py(F(x)), C.axis, .8, "3 4");
      circle(svg, px(x), py(F(x)), 2.9, C.blue);
    });

    for (let i = 0; i < division.length - 1; i += 1) {
      const left = division[i];
      const right = division[i + 1];
      const eta = (left + right) / 2;
      const half = Math.min(.38, .25 * (right - left));
      const slope = dF(eta);

      line(svg, px(left), py(F(left)), px(right), py(F(right)), C.blue, 1.15);
      line(
        svg,
        px(eta - half),
        py(F(eta) - slope * half),
        px(eta + half),
        py(F(eta) + slope * half),
        C.sand,
        1.45
      );
      circle(svg, px(eta), py(F(eta)), 3.5, C.plum);
      label(
        svg,
        px(eta),
        py(F(eta)) + (i % 2 ? 24 : -13),
        "η" + subscripts[i + 1],
        "middle",
        C.plum,
        10
      );
    }

    path(svg, sample(F, 0, 6, 420, px, py), C.ink, 1.7);
    label(svg, box.right - 5, py(F(5.85)) - 10, "F", "end", C.ink, 13);
    label(
      svg,
      (box.left + box.right) / 2,
      374,
      "f(ηᵢ)·(xᵢ−xᵢ₋₁) = F(xᵢ)−F(xᵢ₋₁)",
      "middle",
      C.ink,
      12
    );
  }


  function drawImproper(container) {
    const svg = container.querySelector("svg");
    const epsilonInput = container.querySelector("[data-l12-improper-epsilon]");
    const epsilonOutput = container.querySelector("[data-l12-improper-epsilon-value]");
    const rInput = container.querySelector("[data-l12-improper-r]");
    const rOutput = container.querySelector("[data-l12-improper-r-value]");
    const readout = container.querySelector("[data-l12-improper-readout]");
    const left = { left: 58, right: 382, top: 38, bottom: 286 };
    const right = { left: 452, right: 785, top: 38, bottom: 286 };

    function redraw() {
      clear(svg);
      const epsilon = Number(epsilonInput.value);
      const r = Number(rInput.value);
      epsilonOutput.value = epsilon.toFixed(2).replace(".", ",");
      epsilonOutput.textContent = epsilonOutput.value;
      rOutput.value = r.toFixed(1).replace(".", ",");
      rOutput.textContent = rOutput.value;

      const leftMap = axes(
        svg,
        left,
        0,
        1,
        0,
        10,
        [
          { value: 0, text: "0" },
          { value: epsilon, text: "ε" },
          { value: 1, text: "1" }
        ],
        [5, 10]
      );
      polygon(
        svg,
        areaPoints(x => 1 / x, epsilon, 1, 180, leftMap.px, leftMap.py),
        C.palePlum,
        .95
      );
      path(
        svg,
        sample(x => 1 / x, epsilon, 1, 240, leftMap.px, leftMap.py),
        C.plum,
        1.65
      );
      line(
        svg,
        leftMap.px(epsilon),
        left.top,
        leftMap.px(epsilon),
        left.bottom,
        C.plum,
        .9,
        "4 4"
      );
      label(svg, (left.left + left.right) / 2, 22, "∫ε¹ 1/x dx = −ln ε", "middle", C.ink, 12);

      const rightMap = axes(
        svg,
        right,
        0,
        8,
        0,
        1.1,
        [
          { value: 0, text: "0" },
          { value: r, text: "R" },
          { value: 8, text: "8" }
        ],
        [0.5, 1]
      );
      polygon(
        svg,
        areaPoints(x => Math.exp(-x), 0, r, 180, rightMap.px, rightMap.py),
        C.paleSage,
        .95
      );
      path(
        svg,
        sample(x => Math.exp(-x), 0, 8, 320, rightMap.px, rightMap.py),
        C.sage,
        1.65
      );
      line(
        svg,
        rightMap.px(r),
        right.top,
        rightMap.px(r),
        right.bottom,
        C.sage,
        .9,
        "4 4"
      );
      label(svg, (right.left + right.right) / 2, 22, "∫₀ᴿ e⁻ˣ dx = 1−e⁻ᴿ", "middle", C.ink, 12);

      const reciprocalArea = -Math.log(epsilon);
      const exponentialArea = 1 - Math.exp(-r);
      readout.textContent =
        "−ln ε = " + reciprocalArea.toFixed(3).replace(".", ",") +
        "  ·  1−e⁻ᴿ = " + exponentialArea.toFixed(3).replace(".", ",");
    }

    epsilonInput.addEventListener("input", redraw);
    rInput.addEventListener("input", redraw);
    redraw();
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-l12-riemann]").forEach(drawRiemann);
    document.querySelectorAll("[data-l12-integral-properties]").forEach(drawIntegralProperties);
    document.querySelectorAll("[data-l12-step-integral]").forEach(drawStepIntegral);
    document.querySelectorAll("[data-l12-ftc]").forEach(drawFTC);
    document.querySelectorAll("[data-l12-integral-lipschitz]").forEach(drawIntegralLipschitz);
    document.querySelectorAll("[data-l12-sine-integral]").forEach(drawSineIntegral);
    document.querySelectorAll("[data-l12-newton-leibniz]").forEach(drawNewtonLeibniz);
    document.querySelectorAll("[data-l12-improper]").forEach(drawImproper);
  });
})();
