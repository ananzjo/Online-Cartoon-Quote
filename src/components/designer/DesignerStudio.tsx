"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { Dieline } from "@/components/designer/Dieline";
import { useLocale } from "@/components/providers/LocaleProvider";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { BoxViewer, type BoxViewerHandle, type ViewerView } from "@/components/three/BoxViewer";
import {
  BOARD_COLORS,
  DEFAULT_DESIGN,
  FLUTES,
  PRESET_SIZES,
  SIZE_LIMITS,
  clampSize,
  designSummary,
  designToQuery,
  parseDesignParams,
  type BoardId,
  type BoxKind,
  type DesignState,
  type FluteId,
  type PrintId,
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
  const [step, setStep] = useState(0);
  const [design, setDesign] = useState<DesignState>(() => ({
    ...DEFAULT_DESIGN,
    ...readStoredDesign(),
    ...parseDesignParams(searchParams),
  }));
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

      <div className="flex flex-wrap gap-2">
        {t.stepsNav.map((label, index) => (
          <button
            key={label}
            type="button"
            className={`rounded-full px-4 py-2 text-sm font-bold ${
              step === index ? "bg-[var(--navy)] text-white" : "bg-white"
            }`}
            onClick={() => setStep(index)}
          >
            {index + 1}. {label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="card p-4">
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
              <div className="flex flex-wrap gap-2">
                <button className="btn btn-ghost tool-btn" type="button" onClick={() => viewerRef.current?.zoomIn()}>
                  {t.tools.zoomIn}
                </button>
                <button className="btn btn-ghost tool-btn" type="button" onClick={() => viewerRef.current?.zoomOut()}>
                  {t.tools.zoomOut}
                </button>
                <button className="btn btn-ghost tool-btn" type="button" onClick={() => viewerRef.current?.resetView()}>
                  {t.tools.resetView}
                </button>
                <button className="btn btn-ghost tool-btn" type="button" onClick={() => setView("iso")}>
                  {t.tools.viewIso}
                </button>
                <button className="btn btn-ghost tool-btn" type="button" onClick={() => setView("front")}>
                  {t.tools.viewFront}
                </button>
                <button className="btn btn-ghost tool-btn" type="button" onClick={() => setView("side")}>
                  {t.tools.viewSide}
                </button>
                <button className="btn btn-ghost tool-btn" type="button" onClick={() => setView("top")}>
                  {t.tools.viewTop}
                </button>
                <ToolToggle pressed={autoRotate} label={t.tools.autoRotate} onClick={() => setAutoRotate((value) => !value)} />
                <ToolToggle pressed={showDimensions} label={t.tools.dimensions} onClick={() => setShowDimensions((value) => !value)} />
                <ToolToggle pressed={showEdges} label={t.tools.edges} onClick={() => setShowEdges((value) => !value)} />
                <ToolToggle pressed={exploded} label={t.tools.exploded} onClick={() => setExploded((value) => !value)} />
                <ToolToggle pressed={showGrid} label={t.tools.grid} onClick={() => setShowGrid((value) => !value)} />
                <ToolToggle pressed={wireframe} label={t.tools.wireframe} onClick={() => setWireframe((value) => !value)} />
                <ToolToggle pressed={darkBg} label={t.tools.background} onClick={() => setDarkBg((value) => !value)} />
                <button className="btn btn-ghost tool-btn" type="button" onClick={toggleFullscreen}>
                  {t.tools.fullscreen}
                </button>
              </div>
            )}

            {showDieline ? (
              <Dieline kind={design.kind} length={design.length} width={design.width} height={design.height} />
            ) : (
              <BoxViewer
                ref={viewerRef}
                kind={design.kind}
                length={design.length}
                width={design.width}
                height={design.height}
                color={BOARD_COLORS[design.board]}
                flute={design.flute}
                open={open}
                autoRotate={autoRotate}
                logoDataUrl={design.logoDataUrl}
                showDimensions={showDimensions}
                showEdges={showEdges}
                exploded={exploded}
                showGrid={showGrid}
                wireframe={wireframe}
                background={darkBg ? "dark" : "studio"}
                locale={locale}
                className="viewer-canvas h-[320px] w-full overflow-hidden rounded-[24px] md:h-[420px]"
              />
            )}
            {showDieline ? null : <p className="text-sm text-[var(--muted)]">{t.tools.hint}</p>}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button className="btn btn-ghost min-h-10" type="button" onClick={() => setDesign(DEFAULT_DESIGN)}>
              {t.reset}
            </button>
            <button className="btn btn-ghost min-h-10" type="button" onClick={saveDraft}>
              {t.save}
            </button>
            <button className="btn btn-ghost min-h-10" type="button" onClick={share}>
              {t.share}
            </button>
            <button
              className="btn btn-ghost min-h-10"
              type="button"
              onClick={() => viewerRef.current?.download()}
            >
              {t.download}
            </button>
          </div>
          {notice ? <p className="mt-3 text-sm font-semibold text-[var(--teal)]">{notice}</p> : null}
        </section>

        <section className="card grid gap-5 p-5">
          {step === 0 ? (
            <ChoiceGroup
              label={t.kindLabel}
              value={design.kind}
              options={[
                ["rsc", t.kinds.rsc],
                ["mailer", t.kinds.mailer],
              ]}
              onChange={(value) => update({ kind: value as BoxKind })}
            />
          ) : null}

          {step === 1 ? (
            <div className="grid gap-4">
              <p className="font-black">{t.sizeLabel}</p>
              <p className="text-sm text-[var(--muted)]">{t.sizeHint}</p>
              {(["length", "width", "height"] as const).map((key) => (
                <SizeField
                  key={key}
                  label={t[key]}
                  value={design[key]}
                  onCommit={(value) => update({ [key]: value })}
                />
              ))}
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
          ) : null}

          {step === 2 ? (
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
          ) : null}

          {step === 3 ? (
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
          ) : null}

          {step === 4 ? (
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
                    reader.onload = () => update({ logoDataUrl: String(reader.result) });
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
          ) : null}

          {step === 5 ? (
            <div className="grid gap-4">
              <div className="rounded-2xl bg-[var(--sand)] p-4 text-sm leading-7">
                <p className="font-black">{t.summary}</p>
                <pre className="mt-2 whitespace-pre-wrap font-sans">{summary}</pre>
              </div>
              <QuoteForm design={design} />
            </div>
          ) : (
            <div className="rounded-2xl bg-[var(--sand)] p-4 text-sm leading-7">
              <p className="font-black">{t.summary}</p>
              <pre className="mt-2 whitespace-pre-wrap font-sans">{summary}</pre>
            </div>
          )}

          <div className="flex justify-between gap-3">
            <button
              className="btn btn-ghost"
              type="button"
              disabled={step === 0}
              onClick={() => setStep((value) => Math.max(0, value - 1))}
            >
              {t.prev}
            </button>
            <button
              className="btn btn-primary"
              type="button"
              disabled={step === 5}
              onClick={() => setStep((value) => Math.min(5, value + 1))}
            >
              {t.next}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

function normalizeDigits(value: string) {
  return value
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 1632))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 1776))
    .replace(/[^\d]/g, "");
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
        inputMode="numeric"
        autoComplete="off"
        value={draft}
        onFocus={() => {
          focusedRef.current = true;
        }}
        onChange={(event) => {
          const next = normalizeDigits(event.target.value);
          setDraft(next);
          if (next === "") return;
          const parsed = Number(next);
          if (parsed >= SIZE_LIMITS.min && parsed <= SIZE_LIMITS.max) onCommit(parsed);
        }}
        onBlur={() => {
          focusedRef.current = false;
          if (draft === "") {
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
  options: [string, string][];
  onChange: (value: string) => void;
}) {
  return (
    <div className="grid gap-3">
      <p className="font-black">{label}</p>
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
  );
}
