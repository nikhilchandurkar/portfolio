"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Play, RotateCcw } from "lucide-react";
import { useAtmosphere } from "./AtmosphereProvider";

interface ArchLayer {
  id: string;
  label: string;
  tech: string;
  color: string;
  purpose: string;
}

const ARCH_LAYERS: ArchLayer[] = [
  {
    id: "clients",
    label: "Client Applications",
    tech: "Lending Apps · React · Webhooks",
    color: "#67e8f9",
    purpose: "Banking & web clients sending authenticated REST and WebSocket requests."
  },
  {
    id: "gateway",
    label: "API Gateway & Router",
    tech: "Multi-tenant Headers · Failover",
    color: "#a78bfa",
    purpose: "Routes requests by client & bank headers, handles retries and secondary-provider failover."
  },
  {
    id: "drf",
    label: "Django REST Framework",
    tech: "REST APIs · JWT · AES",
    color: "#818cf8",
    purpose: "Validates payloads, masks PII, enforces JWT/AES security, and normalizes schemas."
  },
  {
    id: "redis",
    label: "Redis Cache & Streams",
    tech: "Hot Cache · Pub/Sub · Rate Limit",
    color: "#34d399",
    purpose: "Serves repeat lookups in sub-millisecond memory and fans out WebSocket events."
  },
  {
    id: "celery",
    label: "Celery Workers",
    tech: "Async Queues · Cron Reports",
    color: "#f472b6",
    purpose: "Offloads heavy PDF parsing, statement analyzers, and weekly billing emails."
  },
  {
    id: "db",
    label: "PostgreSQL & MySQL",
    tech: "Indexed Schemas · Billing Logs",
    color: "#38bdf8",
    purpose: "Stores persistent verification cache, isolated per-bank billing, and EWS SQL rules."
  },
  {
    id: "ocr",
    label: "OCR & Financial Analytics",
    tech: "PaddleOCR · PyMuPDF · Excel/JSON",
    color: "#fbbf24",
    purpose: "Extracts multi-bank PDFs into 30-sheet Excel workbooks and structured JSON."
  }
];

/**
 * Interactive 3D Isometric Backend Architecture Stack (Hero Signature Visual).
 * Renders translucent stacked layers with animated data packets, click-to-inspect
 * layer details, drag-to-orbit, and a live "Simulate Request" lifecycle trigger.
 */
export function BackendArchitecture3D() {
  const { atmosphere } = useAtmosphere();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number>(1);
  const [simStep, setSimStep] = useState<number | null>(null);
  const simTimerRef = useRef<number | null>(null);
  const selectedRef = useRef<number>(1);
  const simRef = useRef<number | null>(null);

  useEffect(() => {
    selectedRef.current = selectedIdx;
    simRef.current = simStep;
  }, [selectedIdx, simStep]);

  const lowQuality = atmosphere.qualityPreference === "low";

  useEffect(() => {
    return () => {
      if (simTimerRef.current !== null) window.clearInterval(simTimerRef.current);
    };
  }, []);

  const triggerSimulation = () => {
    if (simTimerRef.current !== null) window.clearInterval(simTimerRef.current);
    let step = 0;
    setSimStep(0);
    setSelectedIdx(0);
    simTimerRef.current = window.setInterval(() => {
      step += 1;
      if (step >= ARCH_LAYERS.length) {
        if (simTimerRef.current !== null) window.clearInterval(simTimerRef.current);
        simTimerRef.current = null;
        window.setTimeout(() => setSimStep(null), 900);
        return;
      }
      setSimStep(step);
      setSelectedIdx(step);
    }, 360);
  };

  useEffect(() => {
    if (lowQuality) return;
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 360;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(4.6, 3.3, 5.2);
    camera.lookAt(0, 0, 0);

    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    const dirLight = new THREE.DirectionalLight(0xa78bfa, 1.1);
    dirLight.position.set(4, 7, 5);
    const cyanLight = new THREE.DirectionalLight(0x67e8f9, 0.8);
    cyanLight.position.set(-5, 2, 4);
    scene.add(ambient, dirLight, cyanLight);

    const stackGroup = new THREE.Group();
    scene.add(stackGroup);

    const plateGeo = new THREE.BoxGeometry(2.5, 0.12, 1.65);
    const edgeGeo = new THREE.EdgesGeometry(plateGeo);
    const plates: THREE.Mesh[] = [];
    const plateMats: THREE.MeshPhysicalMaterial[] = [];
    const edgeMats: THREE.LineBasicMaterial[] = [];

    const spacing = 0.44;
    const startY = ((ARCH_LAYERS.length - 1) * spacing) / 2;

    ARCH_LAYERS.forEach((layer, idx) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(layer.color),
        transparent: true,
        opacity: 0.2,
        roughness: 0.2,
        metalness: 0.15,
        clearcoat: 0.6
      });
      const mesh = new THREE.Mesh(plateGeo, mat);
      mesh.position.y = startY - idx * spacing;
      mesh.userData.layerIdx = idx;

      const eMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(layer.color),
        transparent: true,
        opacity: 0.55
      });
      const edges = new THREE.LineSegments(edgeGeo, eMat);
      mesh.add(edges);

      stackGroup.add(mesh);
      plates.push(mesh);
      plateMats.push(mat);
      edgeMats.push(eMat);
    });

    // Vertical spine + flowing data particles
    const spineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, startY + 0.1, 0),
      new THREE.Vector3(0, -startY - 0.1, 0)
    ]);
    const spineMat = new THREE.LineBasicMaterial({
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.35
    });
    stackGroup.add(new THREE.Line(spineGeo, spineMat));

    const particleGeo = new THREE.SphereGeometry(0.065, 12, 12);
    const particleMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9 });
    const particleMesh = new THREE.Mesh(particleGeo, particleMat);
    stackGroup.add(particleMesh);

    let dragRotY = -0.32;
    let dragRotX = 0.06;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let hoverX = 0;
    let hoverY = 0;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      hoverX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      hoverY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      if (dragging) {
        dragRotY += (e.clientX - lastX) * 0.008;
        dragRotX = Math.max(-0.35, Math.min(0.45, dragRotX + (e.clientY - lastY) * 0.006));
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };
    const onUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      dragging = false;
      if (moved < 5) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(plates, false);
        if (hits.length > 0) {
          const idx = hits[0].object.userData.layerIdx;
          if (typeof idx === "number") setSelectedIdx(idx);
        }
      }
    };

    renderer.domElement.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 440;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const startMs = performance.now();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const t = (performance.now() - startMs) * 0.001;
      const scrollSep = Math.min(0.14, (window.scrollY / 600) * 0.14);

      stackGroup.rotation.y += ((dragRotY + hoverX * 0.14) - stackGroup.rotation.y) * 0.08;
      stackGroup.rotation.x += ((dragRotX - hoverY * 0.08) - stackGroup.rotation.x) * 0.08;

      const active = simRef.current !== null ? simRef.current : selectedRef.current;
      plates.forEach((mesh, idx) => {
        const isSel = idx === active;
        const targetY = startY - idx * (spacing + scrollSep) + (isSel ? 0.04 : 0);
        mesh.position.y += (targetY - mesh.position.y) * 0.12;
        const targetScale = isSel ? 1.07 : 1.0;
        mesh.scale.x += (targetScale - mesh.scale.x) * 0.12;
        mesh.scale.z += (targetScale - mesh.scale.z) * 0.12;
        plateMats[idx].opacity = isSel ? 0.44 : 0.16;
        edgeMats[idx].opacity = isSel ? 0.95 : 0.4;
      });

      if (simRef.current !== null) {
        const targetY = startY - simRef.current * (spacing + scrollSep);
        particleMesh.position.y += (targetY - particleMesh.position.y) * 0.25;
        particleMesh.scale.setScalar(1.35);
      } else {
        const travel = ((t * 0.55) % 1);
        particleMesh.position.y = startY - travel * ((ARCH_LAYERS.length - 1) * (spacing + scrollSep));
        particleMesh.scale.setScalar(1);
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      plateGeo.dispose();
      edgeGeo.dispose();
      spineGeo.dispose();
      spineMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      plateMats.forEach((m) => m.dispose());
      edgeMats.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [lowQuality]);

  const activeLayer = ARCH_LAYERS[selectedIdx] ?? ARCH_LAYERS[0];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
        width: "100%",
        borderRadius: "20px",
        border: "1px solid var(--border)",
        background: "var(--surface)",
        padding: "1rem"
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
        <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--text-secondary)", letterSpacing: "0.04em" }}>
          ARCHITECTURE STACK · INTERACTIVE
        </span>
        <button
          type="button"
          onClick={triggerSimulation}
          className="gel-chip font-mono"
          style={{ fontSize: "0.72rem", cursor: "pointer", padding: "0.28rem 0.72rem" }}
        >
          {simStep !== null ? <RotateCcw size={12} /> : <Play size={12} />}
          {simStep !== null ? `Hop ${simStep + 1}/${ARCH_LAYERS.length}` : "Simulate Request"}
        </button>
      </div>

      {lowQuality ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem", paddingBlock: "0.5rem" }}>
          {ARCH_LAYERS.map((layer, idx) => (
            <button
              key={layer.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0.5rem 0.75rem",
                borderRadius: "10px",
                border: `1px solid ${selectedIdx === idx ? layer.color : "var(--border)"}`,
                background: selectedIdx === idx ? "var(--surface-raised)" : "transparent",
                color: "var(--text-primary)",
                cursor: "pointer",
                fontSize: "0.8rem"
              }}
            >
              <span style={{ fontWeight: 600 }}>{layer.label}</span>
              <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                {layer.tech}
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div
          ref={mountRef}
          aria-label="Interactive 3D backend architecture stack"
          style={{
            width: "100%",
            height: "300px",
            cursor: "grab"
          }}
        />
      )}

      {/* Layer selector pills + active layer explanation */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>
        {ARCH_LAYERS.map((layer, idx) => (
          <button
            key={layer.id}
            type="button"
            onClick={() => setSelectedIdx(idx)}
            className="font-mono"
            style={{
              fontSize: "0.68rem",
              padding: "0.22rem 0.55rem",
              borderRadius: "9999px",
              border: `1px solid ${selectedIdx === idx ? layer.color : "var(--border)"}`,
              background: selectedIdx === idx ? "var(--surface-raised)" : "transparent",
              color: selectedIdx === idx ? "var(--text-primary)" : "var(--text-secondary)",
              cursor: "pointer"
            }}
          >
            {layer.label.split(" ")[0]}
          </button>
        ))}
      </div>

      <div
        style={{
          padding: "0.7rem 0.85rem",
          borderRadius: "12px",
          border: "1px solid var(--border)",
          background: "var(--surface-raised)"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", marginBottom: "0.2rem" }}>
          <strong style={{ fontSize: "0.86rem", color: "var(--text-primary)" }}>{activeLayer.label}</strong>
          <span className="font-mono" style={{ fontSize: "0.7rem", color: activeLayer.color }}>
            {activeLayer.tech}
          </span>
        </div>
        <p style={{ margin: 0, fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: 1.45 }}>
          {activeLayer.purpose}
        </p>
      </div>
    </div>
  );
}
