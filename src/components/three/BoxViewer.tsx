"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { BoxKind } from "@/lib/carton";

type BoxViewerProps = {
  kind: BoxKind;
  length: number;
  width: number;
  height: number;
  color: string;
  open: boolean;
  autoRotate?: boolean;
  logoDataUrl?: string | null;
  className?: string;
};

export function BoxViewer({
  kind,
  length,
  width,
  height,
  color,
  open,
  autoRotate = false,
  logoDataUrl,
  className,
}: BoxViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ kind, length, width, height, color, open, autoRotate, logoDataUrl });

  useEffect(() => {
    stateRef.current = { kind, length, width, height, color, open, autoRotate, logoDataUrl };
  }, [kind, length, width, height, color, open, autoRotate, logoDataUrl]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#e7eef2");

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(4.1, 2.8, 4.8);
    camera.lookAt(0, 0.7, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    mount.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight("#fff7ea", "#8aa0ad", 1.15);
    const key = new THREE.DirectionalLight("#ffffff", 1.35);
    key.position.set(4, 7, 5);
    key.castShadow = true;
    scene.add(hemi, key);

    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(4.6, 48),
      new THREE.MeshStandardMaterial({ color: "#d5dee4", roughness: 1 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.02;
    ground.receiveShadow = true;
    scene.add(ground);

    const root = new THREE.Group();
    scene.add(root);

    let frame = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetOpen = stateRef.current.open ? 1 : 0;
    let openAmount = targetOpen;
    const pointer = { x: 0.55, y: 0.28 };

    const resize = () => {
      const { clientWidth, clientHeight } = mount;
      camera.aspect = clientWidth / Math.max(clientHeight, 1);
      camera.updateProjectionMatrix();
      camera.lookAt(0, 0.7, 0);
      renderer.setSize(clientWidth, clientHeight, false);
    };

    const rebuild = () => {
      while (root.children.length) {
        const child = root.children[0];
        root.remove(child);
        disposeObject(child);
      }
      const current = stateRef.current;
      const model =
        current.kind === "mailer"
          ? createMailer(current.length, current.width, current.height, current.color, current.logoDataUrl)
          : createRsc(current.length, current.width, current.height, current.color, current.logoDataUrl);
      root.add(model);
    };

    const onPointerDown = (event: PointerEvent) => {
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      renderer.domElement.setPointerCapture(event.pointerId);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      pointer.x += (event.clientX - lastX) * 0.008;
      pointer.y = THREE.MathUtils.clamp(pointer.y + (event.clientY - lastY) * 0.006, -0.2, 0.9);
      lastX = event.clientX;
      lastY = event.clientY;
    };
    const onPointerUp = () => {
      dragging = false;
    };

    const animate = () => {
      frame = requestAnimationFrame(animate);
      const current = stateRef.current;
      targetOpen = current.open ? 1 : 0;
      openAmount += (targetOpen - openAmount) * 0.12;
      applyOpen(root, current.kind, openAmount);
      if (current.autoRotate && !dragging) pointer.x += 0.004;
      root.rotation.y = pointer.x;
      root.rotation.x = pointer.y;
      camera.lookAt(0, 0.7, 0);
      renderer.render(scene, camera);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    resize();
    rebuild();
    animate();

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const interval = window.setInterval(() => {
      const current = stateRef.current;
      const signature = [
        current.kind,
        current.length,
        current.width,
        current.height,
        current.color,
        current.logoDataUrl ?? "",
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
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      disposeObject(root);
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className={className ?? "h-[420px] w-full overflow-hidden rounded-[24px]"} />;
}

function createRsc(
  length: number,
  width: number,
  height: number,
  color: string,
  logoDataUrl?: string | null,
) {
  const group = new THREE.Group();
  const scale = 2.3 / Math.max(length, width, height);
  const L = length * scale;
  const W = width * scale;
  const H = height * scale;
  const material = boardMaterial(color);
  const logoMaterial = logoDataUrl ? logoBoardMaterial(color, logoDataUrl) : material;

  addBox(group, L, 0.03, W, 0, 0.015, 0, material);
  addBox(group, L, H, 0.03, 0, H / 2, W / 2, logoMaterial);
  addBox(group, L, H, 0.03, 0, H / 2, -W / 2, material);
  addBox(group, 0.03, H, W, L / 2, H / 2, 0, material);
  addBox(group, 0.03, H, W, -L / 2, H / 2, 0, material);

  const flapDepth = W / 2;
  group.add(makeFlap("flap-front", L, flapDepth, 0, H, W / 2, material, "x", -1));
  group.add(makeFlap("flap-back", L, flapDepth, 0, H, -W / 2, material, "x", 1));
  group.add(makeFlap("flap-right", flapDepth, W, L / 2, H, 0, material, "z", 1));
  group.add(makeFlap("flap-left", flapDepth, W, -L / 2, H, 0, material, "z", -1));

  group.position.y = 0;
  return group;
}

function createMailer(
  length: number,
  width: number,
  height: number,
  color: string,
  logoDataUrl?: string | null,
) {
  const group = new THREE.Group();
  const scale = 2.3 / Math.max(length, width, height);
  const L = length * scale;
  const W = width * scale;
  const H = Math.max(height * scale, 0.28);
  const material = boardMaterial(color);
  const logoMaterial = logoDataUrl ? logoBoardMaterial(color, logoDataUrl) : material;

  addBox(group, L, 0.03, W, 0, 0.015, 0, material);
  addBox(group, L, H, 0.03, 0, H / 2, W / 2, logoMaterial);
  addBox(group, L, H, 0.03, 0, H / 2, -W / 2, material);
  addBox(group, 0.03, H, W, L / 2, H / 2, 0, material);
  addBox(group, 0.03, H, W, -L / 2, H / 2, 0, material);

  const lid = new THREE.Group();
  lid.name = "mailer-lid";
  lid.position.set(0, H, -W / 2);
  addBox(lid, L, 0.03, W, 0, 0.02, W / 2, material);
  addBox(lid, L, H * 0.72, 0.03, 0, -H * 0.3, W, material);
  group.add(lid);
  return group;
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
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(flapW, 0.025, flapD), material);
  mesh.castShadow = true;
  if (axis === "x") mesh.position.z = direction * (flapD / 2);
  else mesh.position.x = -direction * (flapW / 2);
  pivot.add(mesh);
  return pivot;
}

function applyOpen(root: THREE.Group, kind: BoxKind, amount: number) {
  const model = root.children[0];
  if (!model) return;
  if (kind === "mailer") {
    const lid = model.getObjectByName("mailer-lid");
    if (lid) lid.rotation.x = -amount * 1.9;
    return;
  }
  for (const name of ["flap-front", "flap-back", "flap-left", "flap-right"]) {
    const flap = model.getObjectByName(name);
    if (!flap) continue;
    const direction = flap.userData.direction as number;
    if (flap.userData.axis === "x") flap.rotation.x = direction * amount * 1.85;
    else flap.rotation.z = direction * amount * 1.85;
  }
}

function addBox(
  group: THREE.Group,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  material: THREE.Material,
) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
}

function boardMaterial(color: string) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.86,
    metalness: 0.02,
  });
}

function logoBoardMaterial(color: string, logoDataUrl: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 512, 512);
    const image = new Image();
    image.src = logoDataUrl;
    image.onload = () => {
      const size = 280;
      ctx.drawImage(image, (512 - size) / 2, (512 - size) / 2, size, size);
      texture.needsUpdate = true;
    };
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({ map: texture, roughness: 0.82 });
}

function disposeObject(object: THREE.Object3D) {
  object.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    const material = mesh.material;
    if (Array.isArray(material)) material.forEach((item) => item.dispose());
    else if (material) material.dispose();
  });
}
