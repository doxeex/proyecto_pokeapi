'use client';
import { useEffect, useRef } from 'react';

export default function Background() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;

    function draw() {
      if (!c) return;
      const PX = 8;
      const GW = Math.ceil(innerWidth / PX);
      const GH = Math.ceil(innerHeight / PX);
      const off = document.createElement('canvas');
      off.width = GW; off.height = GH;
      const oc = off.getContext('2d')!;
      const P = {
        grassBase: '#2a5a1e', grassDark: '#1a3e14', grassLight: '#3d7028',
        pathMid: '#9c7848', pathDark: '#5e4420', pathLight: '#c89868',
        treeDark: '#0c2e10', treeMid: '#1c5020', treeLight: '#2e7030', trunk: '#3a2410',
        f1: '#e04040', f2: '#f8d030', f3: '#e890c8',
        waterMid: '#3a82c0', waterDark: '#2460a0', waterLight: '#78a8e0',
        rockMid: '#6a7078', rockLight: '#90969e',
      };
      let s = 98765;
      const rn = () => (s = (s * 16807) % 2147483647) / 2147483647;
      const px = (x: number, y: number, col: string) => { oc.fillStyle = col; oc.fillRect(x, y, 1, 1); };
      oc.fillStyle = P.grassBase; oc.fillRect(0, 0, GW, GH);
      for (let i = 0; i < Math.floor(GW * GH * 0.05); i++) px(Math.floor(rn() * GW), Math.floor(rn() * GH), rn() > 0.5 ? P.grassDark : P.grassLight);
      const pcx = Math.floor(GW / 2), pw = Math.max(7, Math.floor(GW * 0.05));
      for (let y = 0; y < GH; y++) {
        const wave = Math.floor(Math.sin(y * 0.07) * 2), L = pcx - pw + wave, R = pcx + pw + wave;
        oc.fillStyle = P.pathMid; oc.fillRect(L, y, R - L, 1);
        px(L, y, P.pathDark); px(R - 1, y, P.pathDark);
        if (rn() > 0.85) px(L + 1 + Math.floor(rn() * (R - L - 3)), y, P.pathLight);
        if (rn() > 0.92) px(L + 1 + Math.floor(rn() * (R - L - 3)), y, P.pathDark);
      }
      for (let i = 0; i < Math.floor(GW * 0.8); i++) {
        const x = Math.floor(rn() * GW), y = Math.floor(rn() * GH);
        if (Math.abs(x - pcx) < pw + 2) continue;
        px(x, y, P.grassDark); px(x + 1, y, P.grassDark); px(x, y + 1, P.grassDark);
        if (rn() > 0.5) px(x + 1, y - 1, P.grassLight);
      }
      const trees: { x: number; y: number; r: number }[] = [];
      for (let i = 0; i < 400; i++) {
        const tx = Math.floor(rn() * GW), ty = Math.floor(rn() * GH), tr = 4 + Math.floor(rn() * 3);
        if (Math.abs(tx - pcx) < pw + tr + 2) continue;
        const prob = 1 - Math.min(1, Math.min(tx, GW - tx - 1) / (GW * 0.45));
        if (rn() > prob * 0.75 + 0.12) continue;
        if (trees.every(t => Math.hypot(tx - t.x, ty - t.y) >= t.r + tr + 1)) trees.push({ x: tx, y: ty, r: tr });
      }
      trees.sort((a, b) => a.y - b.y);
      for (const t of trees) {
        for (let dy = -t.r + 1; dy <= t.r + 1; dy++) for (let dx = -t.r + 1; dx <= t.r + 1; dx++) if (Math.hypot(dx, dy - 1) <= t.r - 0.5) px(t.x + dx, t.y + dy + 1, P.grassDark);
        for (let dy = -t.r; dy <= t.r; dy++) for (let dx = -t.r; dx <= t.r; dx++) { const d = Math.hypot(dx, dy); if (d > t.r) continue; px(t.x + dx, t.y + dy, d > t.r - 1 ? P.treeDark : d > t.r - 2.5 ? P.treeMid : P.treeLight); }
        px(t.x - 1, t.y - t.r + 2, P.treeLight); px(t.x - 2, t.y - t.r + 3, P.treeLight); px(t.x, t.y + t.r - 1, P.trunk);
      }
      for (let i = 0; i < Math.floor(GW * 0.55); i++) { const fx = Math.floor(rn() * GW), fy = Math.floor(rn() * GH); if (Math.abs(fx - pcx) < pw + 1) continue; const col = [P.f1, P.f2, P.f3][Math.floor(rn() * 3)]; px(fx, fy, col); if (rn() > 0.55) px(fx + 1, fy, col); }
      for (let i = 0; i < Math.floor(GW * 0.18); i++) { const rx = Math.floor(rn() * GW), ry = Math.floor(rn() * GH); if (Math.abs(rx - pcx) < pw + 2) continue; oc.fillStyle = P.rockMid; oc.fillRect(rx, ry, 2, 2); px(rx, ry, P.rockLight); }
      const pcxP = Math.floor(GW * 0.14), pcyP = Math.floor(GH * 0.76), prX = Math.floor(GW * 0.07), prY = Math.floor(prX * 0.65);
      for (let dy = -prY; dy <= prY; dy++) for (let dx = -prX; dx <= prX; dx++) { const d = Math.sqrt((dx / prX) ** 2 + (dy / prY) ** 2); if (d > 1) continue; px(pcxP + dx, pcyP + dy, d < 0.6 ? P.waterLight : d < 0.92 ? P.waterMid : P.waterDark); }
      oc.fillStyle = P.waterLight; oc.fillRect(pcxP - prX + 2, pcyP - 1, 2, 1); oc.fillRect(pcxP + prX - 4, pcyP + 1, 2, 1);
      c.width = innerWidth; c.height = innerHeight;
      const ctx = c.getContext('2d')!; ctx.imageSmoothingEnabled = false; ctx.drawImage(off, 0, 0, c.width, c.height);
    }

    draw();
    let rT: ReturnType<typeof setTimeout>;
    const onResize = () => { clearTimeout(rT); rT = setTimeout(draw, 150); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return <canvas ref={canvasRef} id="bg" />;
}
