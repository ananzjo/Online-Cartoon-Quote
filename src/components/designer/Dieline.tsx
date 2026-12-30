"use client";

import { forwardRef } from "react";
import type { BoxKind } from "@/lib/carton";

type DielineProps = {
  kind: BoxKind;
  length: number;
  width: number;
  height: number;
};

export const Dieline = forwardRef<SVGSVGElement, DielineProps>(function Dieline(
  { kind, length, width, height },
  ref,
) {
  const pad = 36;
  const scale = 3.4;
  const L = length * scale;
  const W = width * scale;
  const H = height * scale;
  const flap = Math.max(W / 2, 18);
  const glue = 16;

  if (kind === "mailer" || kind === "pizza") {
    const tab = Math.min(W * 0.22, 28);
    const svgW = L + tab * 2 + pad * 2;
    const svgH = H + W + H + W + H + pad * 2;
    return (
      <svg ref={ref} viewBox={`0 0 ${svgW} ${svgH}`} className="dieline-svg h-[320px] w-full rounded-[24px] bg-[#eef3f6] md:h-[420px]">
        <g transform={`translate(${pad + tab} ${pad})`}>
          <Panel x={0} y={0} w={L} h={H} />
          <Panel x={0} y={H} w={L} h={W} />
          <Panel x={0} y={H + W} w={L} h={H} />
          <Panel x={0} y={H + W + H} w={L} h={W} />
          <Panel x={0} y={H + W + H + W} w={L} h={H * 0.72} />
          <Panel x={-tab} y={H + W + H} w={tab} h={W * 0.7} />
          <Panel x={L} y={H + W + H} w={tab} h={W * 0.7} />
          <Crease x1={0} y1={H} x2={L} y2={H} />
          <Crease x1={0} y1={H + W} x2={L} y2={H + W} />
          <Crease x1={0} y1={H + W + H} x2={L} y2={H + W + H} />
          <Crease x1={0} y1={H + W + H + W} x2={L} y2={H + W + H + W} />
          <Dim x={L / 2} y={-10} text={`${length}`} />
          <Dim x={-18} y={H + W / 2} text={`${width}`} />
          <Dim x={L + 16} y={H / 2} text={`${height}`} />
        </g>
      </svg>
    );
  }

  if (kind === "tray") {
    const svgW = H + L + H + pad * 2;
    const svgH = H + W + H + pad * 2;
    return (
      <svg ref={ref} viewBox={`0 0 ${svgW} ${svgH}`} className="dieline-svg h-[320px] w-full rounded-[24px] bg-[#eef3f6] md:h-[420px]">
        <g transform={`translate(${pad} ${pad})`}>
          <Panel x={H} y={0} w={L} h={H} />
          <Panel x={0} y={H} w={H} h={W} />
          <Panel x={H} y={H} w={L} h={W} />
          <Panel x={H + L} y={H} w={H} h={W} />
          <Panel x={H} y={H + W} w={L} h={H} />
          <Crease x1={H} y1={H} x2={H + L} y2={H} />
          <Crease x1={H} y1={H} x2={H} y2={H + W} />
          <Crease x1={H + L} y1={H} x2={H + L} y2={H + W} />
          <Crease x1={H} y1={H + W} x2={H + L} y2={H + W} />
          <Dim x={H + L / 2} y={H + W / 2} text={`${length}×${width}`} />
          <Dim x={H / 2} y={H + W / 2} text={`${height}`} />
        </g>
      </svg>
    );
  }

  const svgW = glue + L + W + L + W + pad * 2;
  const svgH = flap + H + flap + pad * 2;
  const displayWindow = kind === "display";

  return (
    <svg ref={ref} viewBox={`0 0 ${svgW} ${svgH}`} className="dieline-svg h-[320px] w-full rounded-[24px] bg-[#eef3f6] md:h-[420px]">
      <g transform={`translate(${pad} ${pad})`}>
        <Panel x={0} y={flap} w={glue} h={H} />
        <Panel x={glue} y={0} w={L} h={flap} />
        <Panel x={glue} y={flap} w={L} h={H} />
        <Panel x={glue} y={flap + H} w={L} h={flap} />
        <Panel x={glue + L} y={flap} w={W} h={H} />
        <Panel x={glue + L} y={0} w={W} h={flap * 0.7} />
        <Panel x={glue + L} y={flap + H} w={W} h={flap * 0.7} />
        <Panel x={glue + L + W} y={0} w={L} h={flap} />
        <Panel x={glue + L + W} y={flap} w={L} h={H} />
        <Panel x={glue + L + W} y={flap + H} w={L} h={flap} />
        <Panel x={glue + L + W + L} y={flap} w={W} h={H} />
        <Panel x={glue + L + W + L} y={0} w={W} h={flap * 0.7} />
        <Panel x={glue + L + W + L} y={flap + H} w={W} h={flap * 0.7} />
        {displayWindow ? (
          <rect
            x={glue + L * 0.18}
            y={flap + H * 0.22}
            width={L * 0.64}
            height={H * 0.5}
            fill="#d7e6ef"
            stroke="#17324d"
            strokeDasharray="4 3"
          />
        ) : null}
        <Crease x1={glue} y1={flap} x2={glue + L + W + L + W} y2={flap} />
        <Crease x1={glue} y1={flap + H} x2={glue + L + W + L + W} y2={flap + H} />
        <Crease x1={glue} y1={flap} x2={glue} y2={flap + H} />
        <Crease x1={glue + L} y1={flap} x2={glue + L} y2={flap + H} />
        <Crease x1={glue + L + W} y1={flap} x2={glue + L + W} y2={flap + H} />
        <Crease x1={glue + L + W + L} y1={flap} x2={glue + L + W + L} y2={flap + H} />
        <Dim x={glue + L / 2} y={flap + H / 2} text={`${length}`} />
        <Dim x={glue + L + W / 2} y={flap + H / 2} text={`${width}`} />
        <Dim x={glue + L / 2} y={flap - 8} text={`${height}`} />
      </g>
    </svg>
  );
});

function Panel({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return <rect x={x} y={y} width={w} height={h} fill="#f4e2c4" stroke="#17324d" strokeWidth="1.5" />;
}

function Crease({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#d06a32" strokeWidth="1.2" strokeDasharray="5 4" />;
}

function Dim({ x, y, text }: { x: number; y: number; text: string }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize="11" fill="#17324d" fontWeight="700">
      {text}
    </text>
  );
}

export function downloadDieline(svg: SVGSVGElement | null) {
  if (!svg) return;
  const blob = new Blob([svg.outerHTML], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "packora-dieline.svg";
  link.click();
  URL.revokeObjectURL(url);
}
