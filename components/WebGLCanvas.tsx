"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";
import * as THREE from "three";

interface WebGLCanvasProps {
  entered: boolean;
  theme: "cobalt" | "crimson";
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform float uTime;
  uniform float uDissolve;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform vec3 uPrimary;
  uniform vec3 uSecondary;
  uniform vec3 uAccent;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 centered = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 mouseCentered = (uMouse - 0.5) * vec2(aspect, 1.0);

    float dist = length(centered - mouseCentered);
    float ripple = exp(-dist * 3.4) * 0.03 * sin(dist * 16.0 - uTime * 2.8);
    vec2 warpedUv = uv + normalize(centered - mouseCentered + 0.0001) * ripple;

    float n = fbm(warpedUv * 4.4 + vec2(uTime * 0.07, -uTime * 0.05));
    float mask = smoothstep(uDissolve - 0.14, uDissolve + 0.05, n);
    float burnEdge = smoothstep(uDissolve - 0.18, uDissolve - 0.02, n) * (1.0 - mask);

    vec3 baseCol = mix(uPrimary, uSecondary, clamp(n, 0.0, 1.0));
    vec3 finalCol = mix(baseCol, uAccent, burnEdge * 0.72);

    float dissolveAlpha = (1.0 - smoothstep(0.84, 1.0, uDissolve)) * mask * 0.36;
    float grain = (hash(uv * uResolution * 0.35 + fract(uTime) * 40.0) - 0.5) * 0.04;
    float alpha = clamp(dissolveAlpha + 0.04 + abs(grain), 0.0, 0.45);

    gl_FragColor = vec4(finalCol, alpha);
  }
`;

export default function WebGLCanvas({ entered, theme }: WebGLCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    host.appendChild(renderer.domElement);

    const uniforms = {
      uTime: { value: 0 },
      uDissolve: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: {
        value: new THREE.Vector2(window.innerWidth, window.innerHeight),
      },
      uPrimary: { value: new THREE.Color("#2B5FA3") },
      uSecondary: { value: new THREE.Color("#1E467A") },
      uAccent: { value: new THREE.Color("#F2FF00") },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
    });
    materialRef.current = material;

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const targetMouse = { x: 0.5, y: 0.5 };

    const handlePointerMove = (e: PointerEvent) => {
      if (isCoarse) return;
      targetMouse.x = e.clientX / window.innerWidth;
      targetMouse.y = 1.0 - e.clientY / window.innerHeight;
    };

    const handleResize = () => {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const renderLoop = () => {
      rafId = requestAnimationFrame(renderLoop);
      uniforms.uTime.value = clock.getElapsedTime();
      uniforms.uMouse.value.x += (targetMouse.x - uniforms.uMouse.value.x) * 0.08;
      uniforms.uMouse.value.y += (targetMouse.y - uniforms.uMouse.value.y) * 0.08;
      renderer.render(scene, camera);
    };
    renderLoop();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
      materialRef.current = null;
    };
  }, []);

  useEffect(() => {
    const mat = materialRef.current;
    if (!mat) return;
    if (theme === "crimson") {
      mat.uniforms.uPrimary.value.set("#8C1024");
      mat.uniforms.uSecondary.value.set("#0B0507");
      mat.uniforms.uAccent.value.set("#FF2A4B");
    } else {
      mat.uniforms.uPrimary.value.set("#2B5FA3");
      mat.uniforms.uSecondary.value.set("#1E467A");
      mat.uniforms.uAccent.value.set("#F2FF00");
    }
  }, [theme]);

  useEffect(() => {
    const mat = materialRef.current;
    if (!mat || !entered) return;

    gsap.to(mat.uniforms.uDissolve, {
      value: 1.0,
      duration: 1.3,
      ease: "power3.inOut",
    });
  }, [entered]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
}
