"use client";

import { BoxViewer } from "@/components/three/BoxViewer";
import { useLocale } from "@/components/providers/LocaleProvider";
import { BOARD_COLORS, DEFAULT_DESIGN } from "@/lib/carton";

export function HomeHeroPreview() {
  const { locale } = useLocale();
  return (
    <BoxViewer
      kind={DEFAULT_DESIGN.kind}
      length={DEFAULT_DESIGN.length}
      width={DEFAULT_DESIGN.width}
      height={DEFAULT_DESIGN.height}
      color={BOARD_COLORS.kraft}
      flute={DEFAULT_DESIGN.flute}
      open
      autoRotate
      showEdges
      locale={locale}
      className="h-[280px] w-full overflow-hidden rounded-[28px] md:h-[420px]"
    />
  );
}
