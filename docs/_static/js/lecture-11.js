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
    palePlum: "#f3eff4"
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

  function circle(svg, cx, cy, r, fill) {
    return el(svg, "circle", {
      cx, cy, r, fill, stroke: "#fff", "stroke-width": 1.1
    });
  }

  function path(svg, points, color = C.ink, width = 1.5, dash = "") {
    const d = points.map((point, index) =>
      (index ? "L" : "M") + point[0].toFixed(2) + "," + point[1].toFixed(2)
    ).join(" ");
    return el(svg, "path", {
      d,
      fill: "none",
      stroke: color,
      "stroke-width": width,
      "stroke-dasharray": dash,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "vector-effect": "non-scaling-stroke"
    });
  }

  function sample(fn, xMin, xMax, count, px, py) {
    return Array.from({ length: count + 1 }, (_, index) => {
      const x = xMin + (xMax - xMin) * index / count;
      return [px(x), py(fn(x))];
    });
  }

  function axes(svg, box, xMin, xMax, yMin, yMax) {
    const px = x => box.left + (x - xMin) / (xMax - xMin) * (box.right - box.left);
    const py = y => box.bottom - (y - yMin) / (yMax - yMin) * (box.bottom - box.top);

    [-2, -1, 0, 1, 2].forEach(x => {
      line(svg, px(x), box.top, px(x), box.bottom, C.grid, .7);
      label(svg, px(x), py(0) + 18, String(x), "middle", C.muted, 10);
    });
    [-1, 0, 1, 2, 3].forEach(y => {
      line(svg, box.left, py(y), box.right, py(y), C.grid, .7);
      if (y !== 0) label(svg, px(0) - 9, py(y) + 4, String(y), "end", C.muted, 10);
    });
    line(svg, box.left, py(0), box.right, py(0), C.axis, 1);
    line(svg, px(0), box.top, px(0), box.bottom, C.axis, 1);
    label(svg, box.right + 5, py(0) - 6, "x", "start", C.muted, 11);
    label(svg, px(0) + 8, box.top + 10, "y", "start", C.muted, 11);
    return { px, py };
  }

  function drawPrimitiveFamily(container) {
    const svg = container.querySelector("svg");
    const input = container.querySelector("[data-l11-constant]");
    const output = container.querySelector("[data-l11-constant-value]");
    const readout = container.querySelector("[data-l11-constant-readout]");
    const box = { left: 62, right: 785, top: 24, bottom: 305 };
    const base = x => .38 * x * x;

    function redraw() {
      clear(svg);
      const constant = Number(input.value);
      output.value = constant.toFixed(1).replace(".", ",");
      output.textContent = output.value;
      const { px, py } = axes(svg, box, -2.6, 2.6, -1.7, 3.9);

      [-1.25, 0, 1.25].forEach(shift => {
        path(
          svg,
          sample(x => base(x) + shift, -2.6, 2.6, 240, px, py),
          C.axis,
          .9,
          "5 5"
        );
      });
      path(
        svg,
        sample(x => base(x) + constant, -2.6, 2.6, 300, px, py),
        C.plum,
        1.7
      );

      const x0 = 1.15;
      const y0 = base(x0) + constant;
      const slope = .76 * x0;
      const half = .46;
      line(
        svg,
        px(x0 - half),
        py(y0 - slope * half),
        px(x0 + half),
        py(y0 + slope * half),
        C.sand,
        1.2
      );
      circle(svg, px(x0), py(y0), 3.5, C.plum);
      label(svg, px(x0) + 10, py(y0) - 12, "F_C", "start", C.plum, 12);
      label(svg, box.right - 8, box.top + 18, "F_C(x)=0,38x²+C", "end", C.ink, 12);
      readout.textContent = "F_C'(x) = 0,76x minden C esetén";
    }

    input.addEventListener("input", redraw);
    redraw();
  }


  function arrow(svg, x1, y1, x2, y2, color = C.blue) {
    line(svg, x1, y1, x2, y2, color, 1.25);
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const length = 8;
    const spread = .48;
    line(
      svg,
      x2,
      y2,
      x2 - length * Math.cos(angle - spread),
      y2 - length * Math.sin(angle - spread),
      color,
      1.25
    );
    line(
      svg,
      x2,
      y2,
      x2 - length * Math.cos(angle + spread),
      y2 - length * Math.sin(angle + spread),
      color,
      1.25
    );
  }

  function drawSubstitution(container) {
    const svg = container.querySelector("svg");
    clear(svg);

    const y = 116;
    const points = [
      { x: 120, title: "x", note: "kiinduló változó" },
      { x: 410, title: "u=g(x)", note: "helyettesítés" },
      { x: 700, title: "F(u)=F(g(x))", note: "primitív függvény" }
    ];

    points.forEach(point => {
      circle(svg, point.x, y, 4, C.plum);
      label(svg, point.x, y - 22, point.title, "middle", C.ink, 15);
      label(svg, point.x, y + 34, point.note, "middle", C.muted, 10);
    });

    arrow(svg, 145, y, 382, y, C.blue);
    arrow(svg, 438, y, 672, y, C.sage);
    label(svg, 264, y - 12, "g", "middle", C.blue, 12);
    label(svg, 555, y - 12, "F", "middle", C.sage, 12);
    label(svg, 264, y + 59, "g'(x)", "middle", C.blue, 11);
    label(svg, 555, y + 59, "F'(u)=f(u)", "middle", C.sage, 11);

    line(svg, 92, 218, 728, 218, C.grid, .9);
    label(
      svg,
      410,
      254,
      "(F∘g)'(x)=F'(g(x))g'(x)=f(g(x))g'(x)",
      "middle",
      C.ink,
      14
    );
  }

  function drawParts(container) {
    const svg = container.querySelector("svg");
    clear(svg);

    label(svg, 410, 52, "(FG)'", "middle", C.ink, 16);
    arrow(svg, 397, 66, 275, 119, C.blue);
    arrow(svg, 423, 66, 545, 119, C.sage);
    label(svg, 259, 143, "F'G=fG", "middle", C.blue, 14);
    label(svg, 410, 143, "+", "middle", C.muted, 16);
    label(svg, 561, 143, "FG'=Fg", "middle", C.sage, 14);

    line(svg, 105, 181, 715, 181, C.grid, .9);
    label(svg, 410, 211, "FG = ∫fG + ∫Fg", "middle", C.ink, 14);
    arrow(svg, 410, 222, 410, 250, C.sand);
    label(svg, 410, 282, "∫Fg = FG − ∫fG", "middle", C.ink, 15);
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-l11-primitive-family]")
      .forEach(drawPrimitiveFamily);
    document.querySelectorAll("[data-l11-substitution]")
      .forEach(drawSubstitution);
    document.querySelectorAll("[data-l11-parts]")
      .forEach(drawParts);
  });
})();
