"use client";

import { BoxViewer } from "@/components/three/BoxViewer";
import { BOARD_COLORS, DEFAULT_DESIGN } from "@/lib/carton";

export function HomeHeroPreview() {
  return (
    <BoxViewer
      kind={DEFAULT_DESIGN.kind}
      length={DEFAULT_DESIGN.length}
      width={DEFAULT_DESIGN.width}
      height={DEFAULT_DESIGN.height}
      color={BOARD_COLORS.kraft}
      open
      autoRotate
      className="h-[340px] w-full overflow-hidden rounded-[28px] md:h-[420px]"
    />
  );
}
