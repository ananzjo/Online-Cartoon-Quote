"use client";

import type { BoxKind } from "@/lib/carton";

type DielineProps = {
  kind: BoxKind;
  length: number;
  width: number;
  height: number;
};

export function Dieline({ kind, length, width, height }: DielineProps) {
  const pad = 24;
  const scale = 3.2;
  const L = length * scale;
  const W = width * scale;
  const H = height * scale;
  const flap = W / 2;

  if (kind === "mailer") {
    const svgW = L + pad * 2;
    const svgH = W * 2 + H * 2 + pad * 2;
    return (
      <svg viewBox={`0 0 ${svgW} ${svgH}`} className="h-[420px] w-full rounded-[24px] bg-[#eef3f6]">
        <g transform={`translate(${pad} ${pad})`} fill="#f4e2c4" stroke="#17324d" strokeWidth="1.4">
          <rect x="0" y={H} width={L} height={W} />
          <rect x="0" y={H + W} width={L} height={H} />
          <rect x="0" y={H + W + H} width={L} height={W} />
          <rect x="0" y="0" width={L} height={H} />
        </g>
      </svg>
    );
  }

  const svgW = flap + L + flap + pad * 2;
  const svgH = flap + H + W + H + flap + pad * 2;

  return (
    <svg viewBox={`0 0 ${svgW} ${svgH}`} className="h-[420px] w-full rounded-[24px] bg-[#eef3f6]">
      <g transform={`translate(${pad} ${pad})`} fill="#f4e2c4" stroke="#17324d" strokeWidth="1.4">
        <rect x={flap} y="0" width={L} height={flap} />
        <rect x={flap} y={flap} width={L} height={H} />
        <rect x="0" y={flap + H} width={flap} height={W} />
        <rect x={flap} y={flap + H} width={L} height={W} />
        <rect x={flap + L} y={flap + H} width={flap} height={W} />
        <rect x={flap} y={flap + H + W} width={L} height={H} />
        <rect x={flap} y={flap + H + W + H} width={L} height={flap} />
      </g>
    </svg>
  );
}
