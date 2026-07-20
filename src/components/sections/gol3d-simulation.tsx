"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

import { SectionPanel } from "@/components/common/section-panel";

/**
 * Ported 1:1 from the standalone `t0bi - simulation GOL3D/index.html`
 * (3D Conway's Game of Life on a cubic grid, 26-neighbor rules).
 * The simulation core (reset/step/animate) is unchanged; only DOM
 * queries were replaced with refs and the fixed-viewport layout was
 * adapted to an embedded panel with a ResizeObserver instead of
 * `window.resize`.
 */
export function Gol3dSimulation() {
  const hostRef = useRef<HTMLDivElement>(null);

  const [running, setRunning] = useState(true);
  const [stats, setStats] = useState("");

  const [dim, setDim] = useState(60);
  const [density, setDensity] = useState(32);
  const [coreOnly, setCoreOnly] = useState(true);
  const [sMin, setSMin] = useState(4);
  const [sMax, setSMax] = useState(7);
  const [bMin, setBMin] = useState(6);
  const [bMax, setBMax] = useState(6);
  const [speed, setSpeed] = useState(400);

  const runningRef = useRef(running);
  const dimRef = useRef(dim);
  const densityRef = useRef(density);
  const coreOnlyRef = useRef(coreOnly);
  const sMinRef = useRef(sMin);
  const sMaxRef = useRef(sMax);
  const bMinRef = useRef(bMin);
  const bMaxRef = useRef(bMax);
  const speedRef = useRef(speed);

  const resetRef = useRef(() => {});
  const stepOnceRef = useRef(() => {});
  const toggleRef = useRef(() => {});

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x05070d);

    const camera = new THREE.PerspectiveCamera(
      50,
      host.clientWidth / host.clientHeight,
      0.1,
      2000
    );
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    host.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.5;

    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(1, 1.5, 0.8);
    scene.add(dirLight);

    const CELL_GEO = new THREE.BoxGeometry(0.82, 0.82, 0.82);

    function glassMaterial(hex: number) {
      return new THREE.MeshPhongMaterial({
        color: new THREE.Color(hex).multiplyScalar(0.35),
        emissive: hex,
        emissiveIntensity: 0.55,
        specular: 0xffffff,
        shininess: 90,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
      });
    }

    const matDying = glassMaterial(0xff2b2b);
    const matStable = glassMaterial(0x2bff6a);
    const matBorn = glassMaterial(0xff9a2b);

    let meshDying!: THREE.InstancedMesh;
    let meshStable!: THREE.InstancedMesh;
    let meshBorn!: THREE.InstancedMesh;
    let boxHelper: THREE.Box3Helper | undefined;

    let n = dimRef.current;
    let grid!: Uint8Array;
    let next!: Uint8Array;
    let counts!: Uint8Array;
    let generation = 0;
    let lastTick = 0;

    const idx = (x: number, y: number, z: number) => x + n * (y + n * z);

    function rebuildScene() {
      for (const m of [meshDying, meshStable, meshBorn]) {
        if (m) {
          scene.remove(m);
          m.dispose();
        }
      }
      if (boxHelper) scene.remove(boxHelper);

      const cap = n * n * n;
      meshDying = new THREE.InstancedMesh(CELL_GEO, matDying, cap);
      meshStable = new THREE.InstancedMesh(CELL_GEO, matStable, cap);
      meshBorn = new THREE.InstancedMesh(CELL_GEO, matBorn, cap);
      for (const m of [meshDying, meshStable, meshBorn]) {
        m.count = 0;
        m.frustumCulled = false;
        scene.add(m);
      }

      const box = new THREE.Box3(
        new THREE.Vector3(-n / 2, -n / 2, -n / 2),
        new THREE.Vector3(n / 2, n / 2, n / 2)
      );
      boxHelper = new THREE.Box3Helper(box, 0x35486e);
      scene.add(boxHelper);

      camera.position.set(n * 1.4, n * 1.1, n * 1.6);
      controls.target.set(0, 0, 0);
    }

    function reset() {
      n = dimRef.current;
      const densityFraction = densityRef.current / 100;
      const coreOnlyValue = coreOnlyRef.current;

      const size = n * n * n;
      grid = new Uint8Array(size);
      next = new Uint8Array(size);
      counts = new Uint8Array(size);
      generation = 0;

      const lo = coreOnlyValue ? Math.floor(n / 3) : 0;
      const hi = coreOnlyValue ? Math.ceil((2 * n) / 3) : n;
      for (let z = lo; z < hi; z++)
        for (let y = lo; y < hi; y++)
          for (let x = lo; x < hi; x++)
            if (Math.random() < densityFraction) grid[idx(x, y, z)] = 1;

      rebuildScene();
      step();
    }

    function step() {
      const sMinValue = sMinRef.current;
      const sMaxValue = sMaxRef.current;
      const bMinValue = bMinRef.current;
      const bMaxValue = bMaxRef.current;

      counts.fill(0);
      for (let z = 0; z < n; z++) {
        for (let y = 0; y < n; y++) {
          for (let x = 0; x < n; x++) {
            if (!grid[idx(x, y, z)]) continue;
            const x0 = Math.max(x - 1, 0),
              x1 = Math.min(x + 1, n - 1);
            const y0 = Math.max(y - 1, 0),
              y1 = Math.min(y + 1, n - 1);
            const z0 = Math.max(z - 1, 0),
              z1 = Math.min(z + 1, n - 1);
            for (let zz = z0; zz <= z1; zz++)
              for (let yy = y0; yy <= y1; yy++)
                for (let xx = x0; xx <= x1; xx++) counts[idx(xx, yy, zz)]++;
            counts[idx(x, y, z)]--;
          }
        }
      }

      const m4 = new THREE.Matrix4();
      const off = (n - 1) / 2;
      let iD = 0,
        iS = 0,
        iB = 0;

      for (let z = 0; z < n; z++) {
        for (let y = 0; y < n; y++) {
          for (let x = 0; x < n; x++) {
            const i = idx(x, y, z);
            const c = counts[i];
            const alive = grid[i];
            const willLive = alive
              ? c >= sMinValue && c <= sMaxValue
              : c >= bMinValue && c <= bMaxValue;
            next[i] = willLive ? 1 : 0;

            if (!alive && !willLive) continue;
            m4.makeTranslation(x - off, y - off, z - off);
            if (alive && willLive) meshStable.setMatrixAt(iS++, m4);
            else if (alive && !willLive) meshDying.setMatrixAt(iD++, m4);
            else meshBorn.setMatrixAt(iB++, m4);
          }
        }
      }

      meshStable.count = iS;
      meshDying.count = iD;
      meshBorn.count = iB;
      meshStable.instanceMatrix.needsUpdate = true;
      meshDying.instanceMatrix.needsUpdate = true;
      meshBorn.instanceMatrix.needsUpdate = true;

      [grid, next] = [next, grid];
      generation++;

      setStats(
        `Generation ${generation} · stabil ${iS} · expandiert ${iB} · stirbt ${iD} · lebend ${iS + iB}`
      );

      if (iS + iB === 0 && runningRef.current) toggle();
    }

    function toggle() {
      runningRef.current = !runningRef.current;
      setRunning(runningRef.current);
    }

    resetRef.current = () => {
      reset();
      if (!runningRef.current) toggle();
    };
    stepOnceRef.current = () => {
      if (!runningRef.current) step();
    };
    toggleRef.current = toggle;

    const resizeObserver = new ResizeObserver(() => {
      if (host.clientWidth === 0 || host.clientHeight === 0) return;
      camera.aspect = host.clientWidth / host.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight);
    });
    resizeObserver.observe(host);

    let rafId = 0;
    function animate(t: number) {
      rafId = requestAnimationFrame(animate);

      const pulse = 0.45 + 0.35 * Math.sin(t * 0.004);
      matStable.emissiveIntensity = pulse;
      matStable.opacity = 0.4 + 0.25 * pulse;

      if (runningRef.current && t - lastTick >= speedRef.current) {
        lastTick = t;
        step();
      }

      controls.update();
      renderer.render(scene, camera);
    }

    reset();
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.dispose();
      for (const m of [meshDying, meshStable, meshBorn]) m?.dispose();
      CELL_GEO.dispose();
      matDying.dispose();
      matStable.dispose();
      matBorn.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <SectionPanel
      title="3D cell simulation"
      contentClassName="p-0"
    >
      <div className="relative h-[90vh] max-h-[920px] min-h-[820px] w-full overflow-hidden bg-[#05070d]">
        <div ref={hostRef} className="absolute inset-0" />

        <div className="absolute top-3 left-3 z-10 w-[268px] rounded-[10px] border border-[#2a3550] bg-[#0a0e18]/85 p-3.5 text-[13px] text-[#cdd6e4] backdrop-blur-md">
          <h3 className="mb-2.5 text-[15px] font-semibold text-white">
            3D cell simulation
          </h3>

          <div className="my-1.5 flex items-center justify-between gap-2">
            <label htmlFor="gol-dim" className="flex-1">
              Dimension
            </label>
            <input
              id="gol-dim"
              type="range"
              min={16}
              max={64}
              step={2}
              value={dim}
              onChange={(e) => {
                const v = Number(e.target.value);
                setDim(v);
                dimRef.current = v;
              }}
              className="w-[110px]"
            />
            <output className="w-[52px] text-right text-[#8fb4ff] tabular-nums">
              {dim}³
            </output>
          </div>

          <div className="my-1.5 flex items-center justify-between gap-2">
            <label htmlFor="gol-density" className="flex-1">
              Dichte
            </label>
            <input
              id="gol-density"
              type="range"
              min={5}
              max={60}
              step={1}
              value={density}
              onChange={(e) => {
                const v = Number(e.target.value);
                setDensity(v);
                densityRef.current = v;
              }}
              className="w-[110px]"
            />
            <output className="w-[52px] text-right text-[#8fb4ff] tabular-nums">
              {density} %
            </output>
          </div>

          <div className="my-1.5 flex items-center justify-between gap-2">
            <label htmlFor="gol-core" className="flex-1">
              Nur Zentrum füllen
            </label>
            <input
              id="gol-core"
              type="checkbox"
              checked={coreOnly}
              onChange={(e) => {
                setCoreOnly(e.target.checked);
                coreOnlyRef.current = e.target.checked;
              }}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-[#5d6a85]">
            Dimension, Dichte &amp; Füllung greifen bei „Neu&quot;.
          </p>

          <div className="mt-2.5 border-t border-[#2a3550] pt-2">
            <div className="mb-1 text-[11px] tracking-[0.08em] text-[#7d8aa5] uppercase">
              Regeln (26 Nachbarn)
            </div>
            <div className="my-1.5 flex items-center justify-between gap-2">
              <label className="min-w-0 flex-1">Stabil (überleben)</label>
              <span className="flex shrink-0 items-center gap-1">
                <input
                  type="number"
                  min={0}
                  max={26}
                  value={sMin}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setSMin(v);
                    sMinRef.current = v;
                  }}
                  className="w-10 rounded border border-[#2a3550] bg-[#131a2b] px-1 py-0.5 text-[#cdd6e4]"
                />
                –
                <input
                  type="number"
                  min={0}
                  max={26}
                  value={sMax}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setSMax(v);
                    sMaxRef.current = v;
                  }}
                  className="w-10 rounded border border-[#2a3550] bg-[#131a2b] px-1 py-0.5 text-[#cdd6e4]"
                />
              </span>
            </div>
            <div className="my-1.5 flex items-center justify-between gap-2">
              <label className="min-w-0 flex-1">Expansion (Geburt)</label>
              <span className="flex shrink-0 items-center gap-1">
                <input
                  type="number"
                  min={0}
                  max={26}
                  value={bMin}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setBMin(v);
                    bMinRef.current = v;
                  }}
                  className="w-10 rounded border border-[#2a3550] bg-[#131a2b] px-1 py-0.5 text-[#cdd6e4]"
                />
                –
                <input
                  type="number"
                  min={0}
                  max={26}
                  value={bMax}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setBMax(v);
                    bMaxRef.current = v;
                  }}
                  className="w-10 rounded border border-[#2a3550] bg-[#131a2b] px-1 py-0.5 text-[#cdd6e4]"
                />
              </span>
            </div>
            <div className="my-1.5 flex items-center justify-between gap-2">
              <label htmlFor="gol-speed" className="flex-1">
                Tempo
              </label>
              <input
                id="gol-speed"
                type="range"
                min={80}
                max={1500}
                step={20}
                value={speed}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setSpeed(v);
                  speedRef.current = v;
                }}
                className="w-[110px]"
              />
              <output className="w-[52px] text-right text-[#8fb4ff] tabular-nums">
                {speed} ms
              </output>
            </div>
          </div>

          <div className="mt-3 flex gap-1.5">
            <button
              type="button"
              onClick={() => toggleRef.current()}
              className="flex-1 rounded-md border border-[#3a6de0] bg-[#2456c4] py-1.5 text-[13px] text-[#dfe7f5] hover:bg-[#2c63dd]"
            >
              {running ? "Pause" : "Start"}
            </button>
            <button
              type="button"
              onClick={() => stepOnceRef.current()}
              className="flex-1 rounded-md border border-[#35486e] bg-[#1b2740] py-1.5 text-[13px] text-[#dfe7f5] hover:bg-[#24345a]"
            >
              Schritt
            </button>
            <button
              type="button"
              onClick={() => resetRef.current()}
              className="flex-1 rounded-md border border-[#35486e] bg-[#1b2740] py-1.5 text-[13px] text-[#dfe7f5] hover:bg-[#24345a]"
            >
              Neu
            </button>
          </div>

          <div className="mt-2.5 text-xs leading-[1.7]">
            <span className="mr-1.5 inline-block size-2.5 rounded-[2px] bg-[#ff9a2b] align-middle" />
            Expandiert (neu geboren)
            <br />
            <span className="mr-1.5 inline-block size-2.5 rounded-[2px] bg-[#2bff6a] align-middle" />
            Stabil (pulsiert)
            <br />
            <span className="mr-1.5 inline-block size-2.5 rounded-[2px] bg-[#ff2b2b] align-middle" />
            Stirbt
          </div>
        </div>

        <div className="absolute bottom-3 left-3 z-10 rounded-md bg-[#0a0e18]/70 px-2.5 py-1.5 text-xs text-[#7d8aa5] tabular-nums">
          {stats}
        </div>

        <div className="absolute right-3 bottom-3 z-10 rounded-md bg-[#0a0e18]/70 px-2.5 py-1.5 text-xs text-[#7d8aa5]">
          © 2026 by{" "}
          <a
            href="https://t0bi.net"
            target="_blank"
            rel="noreferrer noopener"
            className="text-[#8fb4ff] hover:underline"
          >
            t0bi
          </a>{" "}
          and m4rkus{" "}
          <a
            href="https://yakreiter.net"
            target="_blank"
            rel="noreferrer noopener"
            className="text-[#8fb4ff] hover:underline"
          >
            [yakreiter collective]
          </a>
        </div>
      </div>
    </SectionPanel>
  );
}
