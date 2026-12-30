"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { Dieline, downloadDieline } from "@/components/designer/Dieline";
import { useLocale } from "@/components/providers/LocaleProvider";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { BoxViewer, type BoxViewerHandle, type ViewerView } from "@/components/three/BoxViewer";
import {
  BOARD_COLORS,
  BOX_KINDS,
  DEFAULT_DESIGN,
  FLUTES,
  PRESET_SIZES,
  PRINT_FACES,
  SIZE_LIMITS,
  clampSize,
  designSummary,
  designToQuery,
  mergeDesign,
  parseDesignParams,
  previewSize,
  resolvedSizes,
  type BoardId,
  type BoxKind,
  type DesignState,
  type FluteId,
  type PrintFace,
  type PrintId,
  type SizeMode,
  type StackingId,
} from "@/lib/carton";

const STORAGE_KEY = "packora-design";

function subscribeNoop() {
  return () => {};
}

function readStoredDesign(): Partial<DesignState> {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as DesignState) : {};
  } catch {
    return {};
  }
}

export function DesignerStudio() {
  const ready = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const searchParams = useSearchParams();
  const { t } = useLocale();
  if (!ready) return <div className="container-shell py-16">{t.loading}</div>;
  return <DesignerStudioReady key={searchParams.toString()} />;
}

function DesignerStudioReady() {
  const { t, locale } = useLocale();
  const searchParams = useSearchParams();
  const viewerRef = useRef<BoxViewerHandle>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dielineRef = useRef<SVGSVGElement>(null);
  const [design, setDesign] = useState<DesignState>(() =>
    mergeDesign(DEFAULT_DESIGN, { ...readStoredDesign(), ...parseDesignParams(searchParams) }),
  );
  const [open, setOpen] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [showDieline, setShowDieline] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const [showDimensions, setShowDimensions] = useState(true);
  const [showEdges, setShowEdges] = useState(true);
  const [exploded, setExploded] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [wireframe, setWireframe] = useState(false);
  const [darkBg, setDarkBg] = useState(false);
  const [notice, setNotice] = useState("");

  const update = (patch: Partial<DesignState>) => {
    setDesign((current) => ({ ...current, ...patch }));
  };

  const summary = useMemo(() => designSummary(design, locale), [design, locale]);
  const sizes = useMemo(() => resolvedSizes(design), [design]);
  const modelSize = previewSize(design);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setOpen((value) => !value), 1600);
    return () => window.clearInterval(timer);
  }, [playing]);

  const saveDraft = () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(design));
    setNotice(t.saved);
  };

  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}?${designToQuery(design)}`;
    await navigator.clipboard.writeText(url);
    setNotice(t.shared);
  };

  const toggleFullscreen = async () => {
    const stage = stageRef.current;
    if (!stage) return;
    if (document.fullscreenElement) await document.exitFullscreen();
    else await stage.requestFullscreen();
  };

  const setView = (view: ViewerView) => viewerRef.current?.setView(view);

  return (
    <div className="container-shell grid gap-6 py-10">
      <div>
        <p className="kicker">{t.nav.designer}</p>
        <h1 className="mt-2 text-4xl font-black">{t.designerTitle}</h1>
        <p className="mt-3 max-w-2xl text-[var(--muted)]">{t.designerBody}</p>
      </div>

      <div className="designer-layout grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="designer-left grid gap-3">
        <section className="card designer-preview p-4">
          <div ref={stageRef} className="viewer-stage grid gap-3">
            <div className="flex flex-wrap gap-2">
              <button className="btn btn-ghost tool-btn" type="button" onClick={() => setShowDieline(false)}>
                {t.model}
              </button>
              <button className="btn btn-ghost tool-btn" type="button" onClick={() => setShowDieline(true)}>
                {t.dieline}
              </button>
              <button
                className="btn btn-ghost tool-btn"
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setOpen((value) => !value);
                }}
              >
                {open ? t.closeBox : t.openBox}
              </button>
              <ToolToggle pressed={playing} label={t.tools.playOpen} onClick={() => setPlaying((value) => !value)} />
            </div>

            {showDieline ? null : (
              <>
                <div className="hidden gap-3 lg:grid">
                  <ViewerToolPanels
                    t={t}
                    autoRotate={autoRotate}
                    exploded={exploded}
                    showDimensions={showDimensions}
                    showEdges={showEdges}
                    showGrid={showGrid}
                    wireframe={wireframe}
                    darkBg={darkBg}
                    onZoomIn={() => viewerRef.current?.zoomIn()}
                    onZoomOut={() => viewerRef.current?.zoomOut()}
                    onResetView={() => viewerRef.current?.resetView()}
                    onView={setView}
                    onFullscreen={toggleFullscreen}
                    onAutoRotate={() => setAutoRotate((value) => !value)}
                    onExploded={() => setExploded((value) => !value)}
                    onDimensions={() => setShowDimensions((value) => !value)}
                    onEdges={() => setShowEdges((value) => !value)}
                    onGrid={() => setShowGrid((value) => !value)}
                    onWireframe={() => setWireframe((value) => !value)}
                    onBackground={() => setDarkBg((value) => !value)}
                  />
                </div>
                <details className="lg:hidden">
                  <summary className="cursor-pointer font-black">{t.moreTools}</summary>
                  <div className="mt-3 grid gap-3">
                    <ViewerToolPanels
                      t={t}
                      autoRotate={autoRotate}
                      exploded={exploded}
                      showDimensions={showDimensions}
                      showEdges={showEdges}
                      showGrid={showGrid}
                      wireframe={wireframe}
                      darkBg={darkBg}
                      onZoomIn={() => viewerRef.current?.zoomIn()}
                      onZoomOut={() => viewerRef.current?.zoomOut()}
                      onResetView={() => viewerRef.current?.resetView()}
                      onView={setView}
                      onFullscreen={toggleFullscreen}
                      onAutoRotate={() => setAutoRotate((value) => !value)}
                      onExploded={() => setExploded((value) => !value)}
                      onDimensions={() => setShowDimensions((value) => !value)}
                      onEdges={() => setShowEdges((value) => !value)}
                      onGrid={() => setShowGrid((value) => !value)}
                      onWireframe={() => setWireframe((value) => !value)}
                      onBackground={() => setDarkBg((value) => !value)}
                    />
                  </div>
                </details>
              </>
            )}

            <div className="designer-canvas-stick">
              <div className={showDieline ? "" : "hidden"}>
                <Dieline
                  ref={dielineRef}
                  kind={design.kind}
                  length={design.length}
                  width={design.width}
                  height={design.height}
                />
              </div>
              {showDieline ? null : (
                <BoxViewer
                  ref={viewerRef}
                  kind={design.kind}
                  length={modelSize.length}
                  width={modelSize.width}
                  height={modelSize.height}
                  color={BOARD_COLORS[design.board]}
                  flute={design.flute}
                  open={open}
                  autoRotate={autoRotate}
                  logoDataUrl={design.logoDataUrl}
                  printFace={design.printFace}
                  logoScale={design.logoScale}
                  logoX={design.logoX}
                  logoY={design.logoY}
                  showDimensions={showDimensions}
                  showEdges={showEdges}
                  exploded={exploded}
                  showGrid={showGrid}
                  wireframe={wireframe}
                  background={darkBg ? "dark" : "studio"}
                  locale={locale}
                  className="viewer-canvas h-[280px] w-full overflow-hidden rounded-[24px] md:h-[420px]"
                />
              )}
              {showDieline ? null : <p className="designer-hint mt-3 text-sm text-[var(--muted)]">{t.tools.hint}</p>}
            </div>
          </div>
        </section>

          <div className="card designer-actions p-4">
          <div className="flex flex-wrap gap-2">
            <button className="btn btn-ghost min-h-10" type="button" onClick={() => setDesign(DEFAULT_DESIGN)}>
              {t.reset}
            </button>
            <button className="btn btn-ghost min-h-10" type="button" onClick={saveDraft}>
              {t.save}
            </button>
            <button className="btn btn-ghost min-h-10" type="button" onClick={share}>
              {t.share}
            </button>
            <button className="btn btn-ghost min-h-10" type="button" onClick={() => viewerRef.current?.download()}>
              {t.download}
            </button>
            <button
              className="btn btn-ghost min-h-10"
              type="button"
              onClick={() => downloadDieline(dielineRef.current)}
            >
              {t.downloadDieline}
            </button>
          </div>
          {notice ? <p className="mt-3 text-sm font-semibold text-[var(--teal)]">{notice}</p> : null}
          </div>
        </div>

        <section className="card grid gap-5 p-5">
          <ChoiceGroup
            label={t.kindLabel}
            value={design.kind}
            options={BOX_KINDS.map((kind) => [kind, t.kinds[kind]])}
            onChange={(value) => update({ kind: value as BoxKind })}
          />

          <div className="grid gap-4">
            <p className="font-black">{t.sizeLabel}</p>
            <p className="text-sm text-[var(--muted)]">{t.sizeHint}</p>
            <ChoiceGroup
              label={t.sizeModeLabel}
              value={design.sizeMode}
              options={[
                ["internal", t.sizeInternal],
                ["external", t.sizeExternal],
              ]}
              onChange={(value) => update({ sizeMode: value as SizeMode })}
            />
            {(["length", "width", "height"] as const).map((key) => (
              <SizeField
                key={key}
                label={t[key]}
                value={design[key]}
                onCommit={(value) => update({ [key]: value })}
              />
            ))}
            <p className="text-sm text-[var(--muted)]">
              {t.sizeApprox}: {sizes.internal.length}×{sizes.internal.width}×{sizes.internal.height} /{" "}
              {sizes.external.length}×{sizes.external.width}×{sizes.external.height}
            </p>
            <div>
              <p className="mb-2 text-sm font-bold">{t.presets}</p>
              <div className="flex flex-wrap gap-2">
                {PRESET_SIZES.map((preset) => (
                  <button
                    key={`${preset.length}-${preset.width}-${preset.height}`}
                    className="btn btn-ghost min-h-10 text-sm"
                    type="button"
                    onClick={() => update(preset)}
                  >
                    {preset.length}×{preset.width}×{preset.height}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-3">
            <p className="font-black">{t.fluteLabel}</p>
            {(Object.keys(FLUTES) as FluteId[]).map((flute) => (
              <button
                key={flute}
                type="button"
                className={`rounded-2xl border px-4 py-3 text-start ${
                  design.flute === flute ? "border-[var(--copper)] bg-[var(--sand)]" : "border-[var(--line)]"
                }`}
                onClick={() => update({ flute })}
              >
                <strong>{flute}</strong>
                <span className="mt-1 block text-sm text-[var(--muted)]">{t.fluteHelp[flute]}</span>
              </button>
            ))}
          </div>

          <label className="field">
            <span>{t.weightLabel}</span>
            <input
              inputMode="decimal"
              value={design.productWeightKg ?? ""}
              onChange={(event) => {
                const raw = event.target.value.replace(",", ".");
                update({ productWeightKg: raw === "" ? null : Math.max(0.1, Number(raw) || 0.1) });
              }}
            />
          </label>

          <ChoiceGroup
            label={t.stackingLabel}
            value={design.stacking}
            options={[
              ["none", t.stacking.none],
              ["light", t.stacking.light],
              ["high", t.stacking.high],
            ]}
            onChange={(value) => update({ stacking: value as StackingId })}
          />

          <ChoiceGroup
            label={t.boardLabel}
            value={design.board}
            options={[
              ["kraft", t.boards.kraft],
              ["white", t.boards.white],
              ["test", t.boards.test],
            ]}
            onChange={(value) => update({ board: value as BoardId })}
          />

          <div className="grid gap-4">
            <ChoiceGroup
              label={t.printLabel}
              value={design.print}
              options={[
                ["plain", t.prints.plain],
                ["one", t.prints.one],
                ["full", t.prints.full],
              ]}
              onChange={(value) => update({ print: value as PrintId })}
            />
            <p className="text-sm text-[var(--muted)]">{t.printHint}</p>
            <ChoiceGroup
              label={t.printFace}
              value={design.printFace}
              options={PRINT_FACES.map((face) => [face, t.faces[face]])}
              onChange={(value) => update({ printFace: value as PrintFace })}
            />
            <label className="field">
              <span>{t.logoScale}</span>
              <input
                type="range"
                min={0.25}
                max={0.9}
                step={0.05}
                value={design.logoScale}
                onChange={(event) => update({ logoScale: Number(event.target.value) })}
              />
            </label>
            <label className="field">
              <span>{t.logoX}</span>
              <input
                type="range"
                min={-80}
                max={80}
                value={design.logoX}
                onChange={(event) => update({ logoX: Number(event.target.value) })}
              />
            </label>
            <label className="field">
              <span>{t.logoY}</span>
              <input
                type="range"
                min={-80}
                max={80}
                value={design.logoY}
                onChange={(event) => update({ logoY: Number(event.target.value) })}
              />
            </label>
            <label className="btn btn-ghost cursor-pointer">
              {t.uploadLogo}
              <input
                className="hidden"
                type="file"
                accept="image/*"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = () => update({ logoDataUrl: String(reader.result), print: design.print === "plain" ? "one" : design.print });
                  reader.readAsDataURL(file);
                }}
              />
            </label>
            {design.logoDataUrl ? (
              <button className="btn btn-ghost" type="button" onClick={() => update({ logoDataUrl: null })}>
                {t.removeLogo}
              </button>
            ) : null}
          </div>

          <div className="rounded-2xl bg-[var(--sand)] p-4 text-sm leading-7">
            <p className="font-black">{t.summary}</p>
            <pre className="mt-2 whitespace-pre-wrap font-sans">{summary}</pre>
          </div>
          <a className="btn btn-primary" href="#quote">
            {t.quoteJump}
          </a>
        </section>
      </div>

      <div id="quote">
        <QuoteForm design={design} />
      </div>
    </div>
  );
}

function normalizeSizeInput(value: string) {
  const ascii = value
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 1632))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 1776))
    .replace("٫", ".")
    .replace(",", ".");
  const cleaned = ascii.replace(/[^\d.]/g, "");
  const [whole, ...rest] = cleaned.split(".");
  return rest.length ? `${whole}.${rest.join("").slice(0, 1)}` : whole;
}

function SizeField({
  label,
  value,
  onCommit,
}: {
  label: string;
  value: number;
  onCommit: (value: number) => void;
}) {
  const [draft, setDraft] = useState(String(value));
  const focusedRef = useRef(false);

  useEffect(() => {
    if (!focusedRef.current) setDraft(String(value));
  }, [value]);

  return (
    <label className="field">
      <span>{label}</span>
      <input
        type="text"
        inputMode="decimal"
        autoComplete="off"
        value={draft}
        onFocus={() => {
          focusedRef.current = true;
        }}
        onChange={(event) => {
          const next = normalizeSizeInput(event.target.value);
          setDraft(next);
          if (next === "" || next === ".") return;
          const parsed = Number(next);
          if (parsed >= SIZE_LIMITS.min && parsed <= SIZE_LIMITS.max) onCommit(parsed);
        }}
        onBlur={() => {
          focusedRef.current = false;
          if (draft === "" || draft === ".") {
            setDraft(String(value));
            return;
          }
          const next = clampSize(Number(draft));
          setDraft(String(next));
          onCommit(next);
        }}
      />
    </label>
  );
}

function ViewerToolPanels({
  t,
  autoRotate,
  exploded,
  showDimensions,
  showEdges,
  showGrid,
  wireframe,
  darkBg,
  onZoomIn,
  onZoomOut,
  onResetView,
  onView,
  onFullscreen,
  onAutoRotate,
  onExploded,
  onDimensions,
  onEdges,
  onGrid,
  onWireframe,
  onBackground,
}: {
  t: ReturnType<typeof useLocale>["t"];
  autoRotate: boolean;
  exploded: boolean;
  showDimensions: boolean;
  showEdges: boolean;
  showGrid: boolean;
  wireframe: boolean;
  darkBg: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  onView: (view: ViewerView) => void;
  onFullscreen: () => void;
  onAutoRotate: () => void;
  onExploded: () => void;
  onDimensions: () => void;
  onEdges: () => void;
  onGrid: () => void;
  onWireframe: () => void;
  onBackground: () => void;
}) {
  return (
    <>
      <ToolGroup label={t.tools.groupView}>
        <button className="btn btn-ghost tool-btn" type="button" onClick={onZoomIn}>
          {t.tools.zoomIn}
        </button>
        <button className="btn btn-ghost tool-btn" type="button" onClick={onZoomOut}>
          {t.tools.zoomOut}
        </button>
        <button className="btn btn-ghost tool-btn" type="button" onClick={onResetView}>
          {t.tools.resetView}
        </button>
        <button className="btn btn-ghost tool-btn" type="button" onClick={() => onView("iso")}>
          {t.tools.viewIso}
        </button>
        <button className="btn btn-ghost tool-btn" type="button" onClick={() => onView("front")}>
          {t.tools.viewFront}
        </button>
        <button className="btn btn-ghost tool-btn" type="button" onClick={() => onView("side")}>
          {t.tools.viewSide}
        </button>
        <button className="btn btn-ghost tool-btn" type="button" onClick={() => onView("top")}>
          {t.tools.viewTop}
        </button>
        <button className="btn btn-ghost tool-btn" type="button" onClick={onFullscreen}>
          {t.tools.fullscreen}
        </button>
      </ToolGroup>
      <ToolGroup label={t.tools.groupMotion}>
        <ToolToggle pressed={autoRotate} label={t.tools.autoRotate} onClick={onAutoRotate} />
        <ToolToggle pressed={exploded} label={t.tools.exploded} onClick={onExploded} />
      </ToolGroup>
      <ToolGroup label={t.tools.groupLook}>
        <ToolToggle pressed={showDimensions} label={t.tools.dimensions} onClick={onDimensions} />
        <ToolToggle pressed={showEdges} label={t.tools.edges} onClick={onEdges} />
        <ToolToggle pressed={showGrid} label={t.tools.grid} onClick={onGrid} />
        <ToolToggle pressed={wireframe} label={t.tools.wireframe} onClick={onWireframe} />
        <ToolToggle pressed={darkBg} label={t.tools.background} onClick={onBackground} />
      </ToolGroup>
    </>
  );
}

function ToolGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-2">
      <p className="text-xs font-black text-[var(--muted)]">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function ToolToggle({
  pressed,
  label,
  onClick,
}: {
  pressed: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button className="btn btn-ghost tool-btn" type="button" aria-pressed={pressed} onClick={onClick}>
      {label}
    </button>
  );
}

function ChoiceGroup({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: [string, string][] | readonly (readonly [string, string])[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="grid gap-3">
      <p className="font-black">{label}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map(([id, text]) => (
          <button
            key={id}
            type="button"
            className={`rounded-2xl border px-4 py-3 text-start font-semibold ${
              value === id ? "border-[var(--copper)] bg-[var(--sand)]" : "border-[var(--line)]"
            }`}
            onClick={() => onChange(id)}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}
