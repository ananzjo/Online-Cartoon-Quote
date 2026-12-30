"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { FLUTES, type BoxKind, type FluteId, type Locale, type PrintFace } from "@/lib/carton";

export type ViewerView = "iso" | "front" | "side" | "top";

export type BoxViewerHandle = {
  zoomIn: () => void;
  zoomOut: () => void;
  resetView: () => void;
  setView: (view: ViewerView) => void;
  download: () => void;
};

type BoxViewerProps = {
  kind: BoxKind;
  length: number;
  width: number;
  height: number;
  color: string;
  open: boolean;
  flute?: FluteId;
  autoRotate?: boolean;
  logoDataUrl?: string | null;
  showDimensions?: boolean;
  showEdges?: boolean;
  exploded?: boolean;
  showGrid?: boolean;
  wireframe?: boolean;
  background?: "studio" | "dark";
  locale?: Locale;
  printFace?: PrintFace;
  logoScale?: number;
  logoX?: number;
  logoY?: number;
  className?: string;
};

type ViewerState = Required<
  Pick<
    BoxViewerProps,
    | "kind"
    | "length"
    | "width"
    | "height"
    | "color"
    | "open"
    | "flute"
    | "autoRotate"
    | "showDimensions"
    | "showEdges"
    | "exploded"
    | "showGrid"
    | "wireframe"
    | "background"
    | "locale"
    | "printFace"
    | "logoScale"
    | "logoX"
    | "logoY"
  >
> & { logoDataUrl?: string | null };

export const BoxViewer = forwardRef<BoxViewerHandle, BoxViewerProps>(function BoxViewer(
  {
    kind,
    length,
    width,
    height,
    color,
    open,
    flute = "C",
    autoRotate = false,
    logoDataUrl,
    showDimensions = false,
    showEdges = true,
    exploded = false,
    showGrid = true,
    wireframe = false,
    background = "studio",
    locale = "ar",
    printFace = "front",
    logoScale = 0.55,
    logoX = 0,
    logoY = 0,
    className,
  },
  ref,
) {
  const mountRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<BoxViewerHandle | null>(null);
  const stateRef = useRef<ViewerState>({
    kind,
    length,
    width,
    height,
    color,
    open,
    flute,
    autoRotate,
    logoDataUrl,
    showDimensions,
    showEdges,
    exploded,
    showGrid,
    wireframe,
    background,
    locale,
    printFace,
    logoScale,
    logoX,
    logoY,
  });

  useEffect(() => {
    stateRef.current = {
      kind,
      length,
      width,
      height,
      color,
      open,
      flute,
      autoRotate,
      logoDataUrl,
      showDimensions,
      showEdges,
      exploded,
      showGrid,
      wireframe,
      background,
      locale,
      printFace,
      logoScale,
      logoX,
      logoY,
    };
  }, [
    kind,
    length,
    width,
    height,
    color,
    open,
    flute,
    autoRotate,
    logoDataUrl,
    showDimensions,
    showEdges,
    exploded,
    showGrid,
    wireframe,
    background,
    locale,
    printFace,
    logoScale,
    logoX,
    logoY,
  ]);

  useImperativeHandle(ref, () => ({
    zoomIn: () => apiRef.current?.zoomIn(),
    zoomOut: () => apiRef.current?.zoomOut(),
    resetView: () => apiRef.current?.resetView(),
    setView: (view) => apiRef.current?.setView(view),
    download: () => apiRef.current?.download(),
  }));

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    mount.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight("#fff7ea", "#8aa0ad", 1.15);
    const key = new THREE.DirectionalLight("#ffffff", 1.35);
    key.position.set(4, 7, 5);
    key.castShadow = true;
    const fill = new THREE.DirectionalLight("#d7e6ef", 0.45);
    fill.position.set(-4, 3, -2);
    scene.add(hemi, key, fill);

    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(5.2, 48),
      new THREE.MeshStandardMaterial({ color: "#d5dee4", roughness: 1 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.02;
    ground.receiveShadow = true;
    scene.add(ground);

    const grid = new THREE.GridHelper(8, 16, "#9aafbb", "#c5d2da");
    grid.position.y = -0.015;
    scene.add(grid);

    const root = new THREE.Group();
    scene.add(root);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = true;
    controls.minDistance = 2.2;
    controls.maxDistance = 12;
    controls.target.set(0, 0.7, 0);

    const dolly = (factor: number) => {
      const offset = camera.position.clone().sub(controls.target);
      offset.multiplyScalar(factor);
      camera.position.copy(controls.target).add(offset);
      controls.update();
    };

    const applyView = (view: ViewerView) => {
      const narrow = mount.clientWidth < 520;
      const distance = narrow ? 9.4 : 6.2;
      if (view === "front") camera.position.set(0, 1.1, distance);
      else if (view === "side") camera.position.set(distance, 1.1, 0);
      else if (view === "top") camera.position.set(0.01, distance, 0.01);
      else camera.position.set(narrow ? 6.4 : 4.1, narrow ? 4.2 : 2.8, narrow ? 7.2 : 4.8);
      controls.target.set(0, 0.7, 0);
      controls.update();
    };
    applyView("iso");

    apiRef.current = {
      zoomIn: () => dolly(0.86),
      zoomOut: () => dolly(1.16),
      resetView: () => applyView("iso"),
      setView: applyView,
      download: () => {
        const link = document.createElement("a");
        link.href = renderer.domElement.toDataURL("image/png");
        link.download = "packora-preview.png";
        link.click();
      },
    };

    const onDoubleClick = () => applyView("iso");
    renderer.domElement.addEventListener("dblclick", onDoubleClick);

    let frame = 0;
    let targetOpen = stateRef.current.open ? 1 : 0;
    let openAmount = targetOpen;
    let explodeAmount = stateRef.current.exploded ? 1 : 0;

    const resize = () => {
      const { clientWidth, clientHeight } = mount;
      camera.aspect = clientWidth / Math.max(clientHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
    };

    const rebuild = () => {
      while (root.children.length) {
        const child = root.children[0];
        root.remove(child);
        disposeObject(child);
      }
      const current = stateRef.current;
      root.add(createModel(current));
    };

    const animate = () => {
      frame = requestAnimationFrame(animate);
      const current = stateRef.current;
      const dark = current.background === "dark";
      scene.background = new THREE.Color(dark ? "#13202b" : "#e7eef2");
      ground.visible = !dark;
      grid.visible = current.showGrid && !dark;
      controls.autoRotate = current.autoRotate;
      controls.autoRotateSpeed = 1.4;
      targetOpen = current.open ? 1 : 0;
      openAmount += (targetOpen - openAmount) * 0.12;
      explodeAmount += ((current.exploded ? 1 : 0) - explodeAmount) * 0.12;
      applyOpen(root, current.kind, openAmount);
      applyExplode(root, explodeAmount);
      setVisibleByName(root, "edges", current.showEdges);
      setVisibleByName(root, "dims", current.showDimensions);
      setWireframe(root, current.wireframe);
      controls.update();
      renderer.render(scene, camera);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    resize();
    rebuild();
    animate();

    const interval = window.setInterval(() => {
      const current = stateRef.current;
      const signature = [
        current.kind,
        current.length,
        current.width,
        current.height,
        current.color,
        current.flute,
        current.locale,
        current.logoDataUrl ?? "",
        current.printFace,
        current.logoScale,
        current.logoX,
        current.logoY,
      ].join("|");
      if (mount.dataset.signature !== signature) {
        mount.dataset.signature = signature;
        rebuild();
      }
    }, 80);

    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(interval);
      observer.disconnect();
      renderer.domElement.removeEventListener("dblclick", onDoubleClick);
      controls.dispose();
      disposeObject(root);
      renderer.dispose();
      apiRef.current = null;
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={className ?? "h-[420px] w-full overflow-hidden rounded-[24px]"}
    />
  );
});

function createModel(state: ViewerState) {
  if (state.kind === "mailer" || state.kind === "pizza") return createMailer(state);
  if (state.kind === "tray") return createTray(state);
  if (state.kind === "display") return createDisplay(state);
  return createRsc(state);
}

function faceMaterial(state: ViewerState, face: PrintFace, fallback: THREE.Material) {
  if (!state.logoDataUrl) return fallback;
  if (state.printFace !== face) return fallback;
  return logoBoardMaterial(state.color, state.logoDataUrl, state.logoScale, state.logoX, state.logoY);
}

function createRsc(state: ViewerState) {
  const group = new THREE.Group();
  const scale = 2.3 / Math.max(state.length, state.width, state.height);
  const L = state.length * scale;
  const W = state.width * scale;
  const H = state.height * scale;
  const thickness = boardThickness(state, scale);
  const material = boardMaterial(state.color);
  const inner = boardMaterial(shade(state.color, -0.08));
  addPanel(group, "bottom", L, thickness, W, 0, thickness / 2, 0, material);
  addPanel(group, "front", L, H, thickness, 0, H / 2, W / 2, faceMaterial(state, "front", material));
  addPanel(group, "back", L, H, thickness, 0, H / 2, -W / 2, faceMaterial(state, "back", material));
  addPanel(group, "right", thickness, H, W, L / 2, H / 2, 0, faceMaterial(state, "right", material));
  addPanel(group, "left", thickness, H, W, -L / 2, H / 2, 0, faceMaterial(state, "left", material));
  addPanel(group, "inner-floor", L - thickness * 2, thickness * 0.4, W - thickness * 2, 0, thickness, 0, inner);
  addPanel(group, "glue", thickness * 0.7, H * 0.92, W * 0.18, -L / 2 + thickness, H / 2, 0, inner);

  const flapDepth = W / 2;
  group.add(makeFlap("flap-front", L, flapDepth, 0, H, W / 2, faceMaterial(state, "top", material), "x", -1));
  group.add(makeFlap("flap-back", L, flapDepth, 0, H, -W / 2, material, "x", 1));
  group.add(makeFlap("flap-right", flapDepth, W, L / 2, H, 0, material, "z", 1));
  group.add(makeFlap("flap-left", flapDepth, W, -L / 2, H, 0, material, "z", -1));
  group.add(makeFlap("flap-bottom-front", L, flapDepth, 0, 0, W / 2, material, "x", -1));
  group.add(makeFlap("flap-bottom-back", L, flapDepth, 0, 0, -W / 2, material, "x", 1));
  group.add(makeFlap("flap-bottom-right", flapDepth, W, L / 2, 0, 0, material, "z", 1));
  group.add(makeFlap("flap-bottom-left", flapDepth, W, -L / 2, 0, 0, material, "z", -1));

  addDimensions(group, L, W, H, state);
  return group;
}

function createMailer(state: ViewerState) {
  const group = new THREE.Group();
  const scale = 2.3 / Math.max(state.length, state.width, state.height);
  const L = state.length * scale;
  const W = state.width * scale;
  const H = Math.max(state.height * scale * (state.kind === "pizza" ? 0.62 : 1), state.kind === "pizza" ? 0.16 : 0.28);
  const thickness = boardThickness(state, scale);
  const material = boardMaterial(state.color);
  const inner = boardMaterial(shade(state.color, -0.08));
  addPanel(group, "bottom", L, thickness, W, 0, thickness / 2, 0, material);
  addPanel(group, "front", L, H, thickness, 0, H / 2, W / 2, faceMaterial(state, "front", material));
  addPanel(group, "back", L, H, thickness, 0, H / 2, -W / 2, faceMaterial(state, "back", material));
  addPanel(group, "right", thickness, H, W, L / 2, H / 2, 0, faceMaterial(state, "right", material));
  addPanel(group, "left", thickness, H, W, -L / 2, H / 2, 0, faceMaterial(state, "left", material));
  addPanel(group, "inner-floor", L - thickness * 2, thickness * 0.4, W - thickness * 2, 0, thickness, 0, inner);

  const lid = new THREE.Group();
  lid.name = "mailer-lid";
  lid.position.set(0, H, -W / 2);
  lid.userData.base = { x: 0, y: H, z: -W / 2 };
  addPanel(lid, "lid-top", L, thickness, W, 0, thickness, W / 2, faceMaterial(state, "top", material));
  addPanel(lid, "lid-front", L, H * 0.72, thickness, 0, -H * 0.28, W, material);
  addPanel(lid, "lock-right", thickness, H * 0.42, W * 0.22, L / 2, -H * 0.18, W * 0.78, material);
  addPanel(lid, "lock-left", thickness, H * 0.42, W * 0.22, -L / 2, -H * 0.18, W * 0.78, material);
  lid.add(makeFlap("dust-right", W * 0.42, H * 0.7, L / 2, thickness, W / 2, material, "z", 1));
  lid.add(makeFlap("dust-left", W * 0.42, H * 0.7, -L / 2, thickness, W / 2, material, "z", -1));
  group.add(lid);

  addDimensions(group, L, W, H, state);
  return group;
}

function createTray(state: ViewerState) {
  const group = new THREE.Group();
  const scale = 2.3 / Math.max(state.length, state.width, state.height);
  const L = state.length * scale;
  const W = state.width * scale;
  const H = Math.max(state.height * scale, 0.22);
  const thickness = boardThickness(state, scale);
  const material = boardMaterial(state.color);
  addPanel(group, "bottom", L, thickness, W, 0, thickness / 2, 0, material);
  addPanel(group, "front", L, H, thickness, 0, H / 2, W / 2, faceMaterial(state, "front", material));
  addPanel(group, "back", L, H, thickness, 0, H / 2, -W / 2, faceMaterial(state, "back", material));
  addPanel(group, "right", thickness, H, W, L / 2, H / 2, 0, faceMaterial(state, "right", material));
  addPanel(group, "left", thickness, H, W, -L / 2, H / 2, 0, faceMaterial(state, "left", material));
  addDimensions(group, L, W, H, state);
  return group;
}

function createDisplay(state: ViewerState) {
  const group = createRsc(state);
  const front = group.getObjectByName("front");
  if (front) front.visible = false;
  return group;
}

function boardThickness(state: ViewerState, scale: number) {
  return Math.max(0.025, (FLUTES[state.flute].heightMm / 10) * scale * 1.8);
}

function makeFlap(
  name: string,
  flapW: number,
  flapD: number,
  x: number,
  y: number,
  z: number,
  material: THREE.Material,
  axis: "x" | "z",
  direction: number,
) {
  const pivot = new THREE.Group();
  pivot.name = name;
  pivot.position.set(x, y, z);
  pivot.userData.axis = axis;
  pivot.userData.direction = direction;
  pivot.userData.base = { x, y, z };
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(flapW, 0.025, flapD), material);
  mesh.castShadow = true;
  if (axis === "x") mesh.position.z = direction * (flapD / 2);
  else mesh.position.x = -direction * (flapW / 2);
  pivot.add(mesh);
  addEdges(mesh);
  return pivot;
}

function applyOpen(root: THREE.Group, kind: BoxKind, amount: number) {
  const model = root.children[0];
  if (!model) return;
  if (kind === "tray") return;
  if (kind === "mailer" || kind === "pizza") {
    const lid = model.getObjectByName("mailer-lid");
    if (lid) lid.rotation.x = -amount * 1.9;
    for (const name of ["dust-right", "dust-left"]) {
      const flap = lid?.getObjectByName(name);
      if (!flap) continue;
      flap.rotation.z = (flap.userData.direction as number) * amount * 0.9;
    }
    return;
  }
  for (const name of ["flap-front", "flap-back", "flap-left", "flap-right"]) {
    const flap = model.getObjectByName(name);
    if (!flap) continue;
    const direction = flap.userData.direction as number;
    if (flap.userData.axis === "x") flap.rotation.x = -direction * amount * 1.85;
    else flap.rotation.z = -direction * amount * 1.85;
  }
}

function applyExplode(root: THREE.Group, amount: number) {
  const model = root.children[0];
  if (!model) return;
  const offsets: Record<string, [number, number, number]> = {
    front: [0, 0, 0.35],
    back: [0, 0, -0.35],
    right: [0.35, 0, 0],
    left: [-0.35, 0, 0],
    bottom: [0, -0.2, 0],
    "inner-floor": [0, -0.12, 0],
    glue: [-0.2, 0, 0],
    "flap-front": [0, 0.15, 0.45],
    "flap-back": [0, 0.15, -0.45],
    "flap-right": [0.45, 0.15, 0],
    "flap-left": [-0.45, 0.15, 0],
    "flap-bottom-front": [0, -0.18, 0.35],
    "flap-bottom-back": [0, -0.18, -0.35],
    "flap-bottom-right": [0.35, -0.18, 0],
    "flap-bottom-left": [-0.35, -0.18, 0],
    "mailer-lid": [0, 0.35, -0.2],
  };
  for (const [name, offset] of Object.entries(offsets)) {
    const part = model.getObjectByName(name);
    if (!part) continue;
    const base = (part.userData.base as { x: number; y: number; z: number } | undefined) ?? {
      x: part.position.x,
      y: part.position.y,
      z: part.position.z,
    };
    part.userData.base = base;
    part.position.set(base.x + offset[0] * amount, base.y + offset[1] * amount, base.z + offset[2] * amount);
  }
}

function addPanel(
  group: THREE.Group,
  name: string,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  material: THREE.Material,
) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.name = name;
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.userData.base = { x, y, z };
  group.add(mesh);
  addEdges(mesh);
}

function addEdges(mesh: THREE.Mesh) {
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(mesh.geometry),
    new THREE.LineBasicMaterial({ color: "#6b4a2b" }),
  );
  edges.name = "edges";
  mesh.add(edges);
}

function addDimensions(group: THREE.Group, L: number, W: number, H: number, state: ViewerState) {
  const unit = state.locale === "ar" ? "سم" : "cm";
  const dims = new THREE.Group();
  dims.name = "dims";
  dims.add(makeLabel(`${state.length} ${unit}`, 0, -0.18, W / 2 + 0.28));
  dims.add(makeLabel(`${state.width} ${unit}`, L / 2 + 0.28, -0.18, 0));
  dims.add(makeLabel(`${state.height} ${unit}`, L / 2 + 0.28, H / 2, W / 2 + 0.12));
  group.add(dims);
}

function makeLabel(text: string, x: number, y: number, z: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "rgba(23,50,77,0.88)";
    ctx.fillRect(0, 0, 256, 64);
    ctx.fillStyle = "#f3eadc";
    ctx.font = "bold 28px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(text, 128, 42);
  }
  const texture = new THREE.CanvasTexture(canvas);
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, depthTest: false }));
  sprite.position.set(x, y, z);
  sprite.scale.set(0.9, 0.22, 1);
  return sprite;
}

function setVisibleByName(root: THREE.Group, name: string, visible: boolean) {
  root.traverse((child) => {
    if (child.name === name) child.visible = visible;
  });
}

function setWireframe(root: THREE.Group, enabled: boolean) {
  root.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (!mesh.isMesh) return;
    const material = mesh.material;
    if (Array.isArray(material)) {
      material.forEach((item) => {
        if ("wireframe" in item) item.wireframe = enabled;
      });
    } else if (material && "wireframe" in material) {
      material.wireframe = enabled;
    }
  });
}

function boardMaterial(color: string) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.86,
    metalness: 0.02,
  });
}

function shade(color: string, amount: number) {
  const next = new THREE.Color(color);
  next.offsetHSL(0, 0, amount);
  return `#${next.getHexString()}`;
}

function logoBoardMaterial(
  color: string,
  logoDataUrl: string,
  scale: number,
  offsetX: number,
  offsetY: number,
) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  if (ctx) {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 512, 512);
    const image = new Image();
    image.src = logoDataUrl;
    image.onload = () => {
      const size = Math.max(80, Math.min(420, 512 * scale));
      const x = (512 - size) / 2 + offsetX * 1.6;
      const y = (512 - size) / 2 + offsetY * 1.6;
      ctx.drawImage(image, x, y, size, size);
      texture.needsUpdate = true;
    };
  }
  return new THREE.MeshStandardMaterial({ map: texture, roughness: 0.82 });
}

function disposeObject(object: THREE.Object3D) {
  object.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    const material = mesh.material;
    if (Array.isArray(material)) material.forEach((item) => disposeMaterial(item));
    else if (material) disposeMaterial(material);
  });
}

function disposeMaterial(material: THREE.Material) {
  const mapped = material as THREE.MeshStandardMaterial;
  mapped.map?.dispose();
  material.dispose();
}
