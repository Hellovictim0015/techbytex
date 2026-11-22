// The TechByteX "X" (200×200 box): a short "\" bar crossed by a longer "/"
// bar that ends in an arrow head — the X doubles as a growth arrow (↗).

const r = (n) => Math.round(n * 10) / 10;

// Rectangle of width w around the segment (x1,y1)→(x2,y2).
function bar(x1, y1, x2, y2, w) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const nx = (-(y2 - y1) / len) * (w / 2);
  const ny = ((x2 - x1) / len) * (w / 2);
  return [
    [x1 + nx, y1 + ny],
    [x2 + nx, y2 + ny],
    [x2 - nx, y2 - ny],
    [x1 - nx, y1 - ny],
  ];
}

// Shaft from (x1,y1) to (x2,y2) plus a triangular head beyond (x2,y2).
function arrow(x1, y1, x2, y2, w, headHalf, headLen) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const dx = (x2 - x1) / len;
  const dy = (y2 - y1) / len;
  const nx = -dy;
  const ny = dx;
  const s = w / 2;
  return [
    [x1 + nx * s, y1 + ny * s],
    [x2 + nx * s, y2 + ny * s],
    [x2 + nx * headHalf, y2 + ny * headHalf],
    [x2 + dx * headLen, y2 + dy * headLen],
    [x2 - nx * headHalf, y2 - ny * headHalf],
    [x2 - nx * s, y2 - ny * s],
    [x1 - nx * s, y1 - ny * s],
  ];
}

const toPath = (pts) => `M${pts.map(([x, y]) => `${r(x)} ${r(y)}`).join("L")}Z`;

export const X_SHORT = bar(42, 74, 158, 190, 34); // "\"
export const X_LONG = arrow(26, 190, 138, 64, 34, 40, 56); // "/" with the arrow head
export const X_PATH = toPath(X_SHORT) + toPath(X_LONG);

// Outline version: stroke both parts, then cover the inner overlap with the
// background colour so only the outer edge of the X shows.
export default function XMark({ size = 22, fill = "var(--tx-accent)", stroke, strokeWidth = 2, bg = "#fff", className, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" aria-hidden="true" className={className} style={{ overflow: "visible", ...style }}>
      {stroke ? (
        <>
          <path d={X_PATH} fill="none" stroke={stroke} strokeWidth={strokeWidth * 2} strokeLinejoin="round" />
          <path d={X_PATH} fill={bg} />
        </>
      ) : (
        <path d={X_PATH} fill={fill} />
      )}
    </svg>
  );
}
