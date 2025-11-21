// src/LostDog404Canvas.tsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

/** Visual + gameplay constants */
const TILE = 30;
const VIEW_W = 30 * 18;
const VIEW_H = 30 * 20;
const FOG_RADIUS = 150;

const BG = "#09130F";
const COL_PATH = "#0E1A15";
const COL_WALL = "#2E3F35";
const COL_PLAYER = "#FFD166";
const COL_TEXT = "#B7E4C7";
const COL_TERM = "#00FF9C";

/** Types */

type Pos = { x: number; y: number };

/** ---------- Maze generation (same as before) ---------- */
function generateMazeStringsRandom(): string[] {
  const cols = 18 + Math.floor(Math.random() * 10);
  const rows = 18 + Math.floor(Math.random() * 10);

  const W = cols * 2 + 1;
  const H = rows * 2 + 1;

  const grid: boolean[][] = Array.from({ length: H }, () =>
    Array(W).fill(true)
  );

  for (let cy = 0; cy < rows; cy++) {
    for (let cx = 0; cx < cols; cx++) {
      grid[cy * 2 + 1][cx * 2 + 1] = false;
    }
  }

  const visited: boolean[][] = Array.from({ length: rows }, () =>
    Array(cols).fill(false)
  );
  const stack: Array<{ cx: number; cy: number }> = [{ cx: 0, cy: 0 }];
  visited[0][0] = true;
  const dirs: Pos[] = [
    { x: 1, y: 0 },
    { x: -1, y: 0 },
    { x: 0, y: 1 },
    { x: 0, y: -1 },
  ];

  while (stack.length) {
    const { cx, cy } = stack[stack.length - 1];
    const neighbors: Array<{ nx: number; ny: number; dx: number; dy: number }> =
      [];
    for (const d of dirs) {
      const nx = cx + d.x,
        ny = cy + d.y;
      if (nx >= 0 && ny >= 0 && nx < cols && ny < rows && !visited[ny][nx]) {
        neighbors.push({ nx, ny, dx: d.x, dy: d.y });
      }
    }
    if (neighbors.length) {
      const pick = neighbors[(Math.random() * neighbors.length) | 0];
      grid[cy * 2 + 1 + pick.dy][cx * 2 + 1 + pick.dx] = false;
      visited[pick.ny][pick.nx] = true;
      stack.push({ cx: pick.nx, cy: pick.ny });
    } else {
      stack.pop();
    }
  }

  const lines = grid.map((row) => row.map((w) => (w ? "#" : "-")).join(""));
  const chars = lines.map((s) => s.split(""));
  if (chars[1]?.[1] === "-") chars[0][1] = "-";

  let start: Pos = { x: 1, y: 1 };
  if (!isWalkableChar(chars, start.x, start.y)) {
    outer: for (let y = 1; y < H - 1; y++) {
      for (let x = 1; x < W - 1; x++) {
        if (isWalkableChar(chars, x, y)) {
          start = { x, y };
          break outer;
        }
      }
    }
  }

  const dog = farthestReachable(chars, start);
  chars[start.y][start.x] = "S";
  chars[dog.y][dog.x] = "D";

  return chars.map((r) => r.join(""));
}

function isWalkableChar(chars: string[][], x: number, y: number) {
  const ch = chars[y]?.[x];
  return ch !== "#" && ch !== undefined;
}

function farthestReachable(chars: string[][], start: Pos): Pos {
  const H = chars.length;
  const W = chars[0].length;
  const q: Array<{ x: number; y: number; d: number }> = [
    { x: start.x, y: start.y, d: 0 },
  ];
  const seen = new Set<string>([`${start.x},${start.y}`]);
  const deltas = [
    { x: 1, y: 0 },
    { x: -1, y: 0 },
    { x: 0, y: 1 },
    { x: 0, y: -1 },
  ];
  let best = { ...start, d: 0 };
  while (q.length) {
    const cur = q.shift()!;
    if (cur.d > best.d) best = cur;
    for (const d of deltas) {
      const nx = cur.x + d.x,
        ny = cur.y + d.y;
      if (
        nx >= 0 &&
        ny >= 0 &&
        nx < W &&
        ny < H &&
        chars[ny][nx] !== "#" &&
        !seen.has(`${nx},${ny}`)
      ) {
        seen.add(`${nx},${ny}`);
        q.push({ x: nx, y: ny, d: cur.d + 1 });
      }
    }
  }
  return { x: best.x, y: best.y };
}

function parseMap(lines: string[]) {
  const height = lines.length;
  const width = lines[0].length;
  const walls: boolean[][] = Array.from({ length: height }, () =>
    Array(width).fill(true)
  );
  let start: Pos | null = null;
  let dog: Pos | null = null;
  for (let y = 0; y < height; y++) {
    const row = lines[y];
    for (let x = 0; x < width; x++) {
      const ch = row[x];
      if (ch === "#") walls[y][x] = true;
      else {
        walls[y][x] = false;
        if (ch === "S") start = { x, y };
        if (ch === "D") dog = { x, y };
      }
    }
  }
  if (!start) start = { x: 1, y: 1 };
  if (!dog) dog = { x: width - 2, y: height - 2 };
  return { walls, width, height, start, dog };
}

/** HiDPI + world rendering */
function setupHiDPICanvas(
  canvas: HTMLCanvasElement,
  cssW: number,
  cssH: number
) {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.floor(cssW * dpr);
  canvas.height = Math.floor(cssH * dpr);
  canvas.style.width = `${cssW}px`;
  canvas.style.height = `${cssH}px`;
  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

function renderWorldToCanvas(
  walls: boolean[][],
  tile: number,
  pathColor: string,
  wallColor: string
) {
  const height = walls.length;
  const width = walls[0].length;
  const off = document.createElement("canvas");
  off.width = width * tile;
  off.height = height * tile;
  const ctx = off.getContext("2d")!;
  ctx.fillStyle = pathColor;
  ctx.fillRect(0, 0, off.width, off.height);
  ctx.fillStyle = wallColor;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (walls[y][x]) ctx.fillRect(x * tile, y * tile, tile, tile);
    }
  }
  return off;
}

/** BFS distances for teleport helper */
function bfsDistances(walls: boolean[][], start: Pos): number[][] {
  const H = walls.length,
    W = walls[0].length;
  const dist = Array.from({ length: H }, () => Array(W).fill(Infinity));
  const q: Pos[] = [start];
  dist[start.y][start.x] = 0;
  const deltas = [
    { x: 1, y: 0 },
    { x: -1, y: 0 },
    { x: 0, y: 1 },
    { x: 0, y: -1 },
  ];
  while (q.length) {
    const cur = q.shift()!;
    for (const d of deltas) {
      const nx = cur.x + d.x,
        ny = cur.y + d.y;
      if (
        nx >= 0 &&
        ny >= 0 &&
        ny < H &&
        nx < W &&
        !walls[ny][nx] &&
        dist[ny][nx] === Infinity
      ) {
        dist[ny][nx] = dist[cur.y][cur.x] + 1;
        q.push({ x: nx, y: ny });
      }
    }
  }
  return dist;
}

function findBestTeleportNearDog(
  walls: boolean[][],
  player: Pos,
  dog: Pos
): Pos | null {
  const H = walls.length,
    W = walls[0].length;
  const deltas = [
    { x: 1, y: 0 },
    { x: -1, y: 0 },
    { x: 0, y: 1 },
    { x: 0, y: -1 },
  ];
  const candidates: Pos[] = [];
  for (const d of deltas) {
    const nx = dog.x + d.x,
      ny = dog.y + d.y;
    if (nx >= 0 && ny >= 0 && nx < W && ny < H && !walls[ny][nx])
      candidates.push({ x: nx, y: ny });
  }
  if (!candidates.length) return null;
  const dist = bfsDistances(walls, player);
  let best: Pos | null = null;
  let bestScore = -1;
  for (const c of candidates) {
    const s = dist[c.y][c.x];
    if (Number.isFinite(s) && s > bestScore) {
      bestScore = s;
      best = c;
    }
  }
  return best ?? candidates[0];
}

/** ---------- TerminalPanel (interactive mini-console) ---------- */

type TerminalLine = { type: "out" | "in"; text: string };

function TerminalPanel({
  onFocusChange, // (focused: boolean) => void (parent disables movement)
  navigateTo, // (path: string) => void
}: {
  onFocusChange: (focused: boolean) => void;
  navigateTo: (path: string) => void;
}) {
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: "out", text: "> ACCESSING LOST.DOG SYSTEM..." },
    { type: "out", text: "> Maze integrity: [ OK ]" },
    { type: "out", text: "> Player signal: ONLINE" },
    { type: "out", text: "> Type help() for assistance" },
  ]);
  const [input, setInput] = useState("");
  const [focused, setFocused] = useState(false);
  const [hist, setHist] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (focused) inputRef.current?.focus();
    onFocusChange?.(focused);
  }, [focused, onFocusChange]);

  useEffect(() => {
    // autoscroll on new output
    scrollRef.current?.scrollTo({ top: 10_000, behavior: "smooth" });
  }, [lines.length]);

  function printOut(text: string | string[]) {
    const arr = Array.isArray(text) ? text : [text];
    setLines((prev) => [
      ...prev,
      ...arr.map((t) => ({ type: "out" as const, text: t })),
    ]);
  }

  function clearOut() {
    setLines([]);
  }

  function submit(cmdRaw: string) {
    const cmd = cmdRaw.trim();
    if (!cmd) return;
    setLines((prev) => [...prev, { type: "in", text: `> ${cmd}` }]);
    setHist((h) => [cmd, ...h]);
    setHistIdx(-1);
    setInput("");

    // Local command handling (prints into the terminal; no alerts)
    const c = cmd.replace(/\s+/g, "");

    if (c === "help()") {
      printOut([
        "> help()",
        "  commands:",
        "    help()        – show this help",
        "    home()        – go to /",
        "    om()          – go to /om",
        "    liste()       – go to /liste",
        "    login()       – go to /liste",
        "    version()     – print version",
        "    clear()       – clear console",
        "",
        "  tips:",
        "    — Move with Arrow keys / WASD",
        "    — Konami code: ↑↑↓↓←→←→BA (teleports next to 🐕)",
        "    — Esc to unfocus the terminal",
      ]);
      return;
    }
    if (c === "version()") {
      printOut(["> version()", "  LostDog404 v1.3.0"]);
      return;
    }
    if (c === "clear()") {
      clearOut();
      return;
    }
    if (c === "home()") {
      navigateTo("/?resetFilters=1");
      printOut("> navigating: /");
      return;
    }
    if (c === "om()") {
      navigateTo("/om");
      printOut("> navigating: /om");
      return;
    }
    if (c === "liste()") {
      navigateTo("/liste");
      printOut("> navigating: /liste");
      return;
    }
    if (c === "login()") {
      navigateTo("/login");
      printOut("> navigating: /login");
      return;
    }

    printOut(`> ${cmd}: command not found`);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    const k = e.key.toLowerCase();

    // Prevent the game from seeing keys while terminal is focused
    // (blocks WASD + arrows + B/A etc.)
    const block = [
      "w",
      "a",
      "s",
      "d",
      "arrowup",
      "arrowdown",
      "arrowleft",
      "arrowright",
      "b",
      "a",
      "enter",
      "escape",
    ];
    if (block.includes(k)) {
      e.stopPropagation();
      // for movement keys, also preventDefault to stop page scroll, etc.
      e.preventDefault();
    }

    if (k === "enter") {
      submit(input);
      return;
    }
    if (k === "escape") {
      setFocused(false);
      (e.target as HTMLInputElement).blur();
      return;
    }
    if (k === "arrowup") {
      const nextIdx = Math.min(hist.length - 1, histIdx + 1);
      if (nextIdx >= 0) {
        setHistIdx(nextIdx);
        setInput(hist[nextIdx] ?? "");
      }
      return;
    }
    if (k === "arrowdown") {
      const nextIdx = Math.max(-1, histIdx - 1);
      setHistIdx(nextIdx);
      setInput(nextIdx === -1 ? "" : (hist[nextIdx] ?? ""));
      return;
    }
  }

  return (
    <main
      role="group"
      aria-label="LostDog terminal"
      onClick={() => setFocused(true)}
      style={{
        position: "absolute",
        left: 24,
        top: "50%",
        transform: "translateY(-50%)",
        color: COL_TERM,
        fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
        fontSize: 14,
        lineHeight: 1.5,
        whiteSpace: "pre-wrap",
        opacity: 0.95,
        maxWidth: 360,
        zIndex: 3,
        cursor: "text",
      }}
    >
      {/* Scrollable output */}
      <span
        ref={scrollRef}
        style={{ maxHeight: 280, overflow: "auto", paddingRight: 6 }}
      >
        {lines.map((l, i) => (
          <span key={i} style={{ opacity: l.type === "out" ? 0.95 : 1 }}>
            {l.text}
          </span>
        ))}
      </span>

      {/* Prompt line with blinking block cursor AT the writing line */}
      <span
        style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}
      >
        <span>&gt;</span>

        <span style={{ position: "relative", flex: 1, maxWidth: 260 }}>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            onBlur={() => setFocused(false)}
            spellCheck={false}
            aria-label="terminal input"
            style={{
              background: "transparent",
              border: "none",
              outline: "none",
              color: COL_TERM,
              font: "inherit",
              width: "100%",
              // keep native caret visible, but also show our block cursor:
              caretColor: COL_TERM,
            }}
          />
          {/* Our block cursor (blinks) — visually sits right after the input text */}
          {focused && (
            <span
              aria-hidden
              style={{
                position: "absolute",
                // place after text: use a small left padding trick by using a space glyph width
                // simpler: just stick to the right edge of input; looks native enough.
                right: -12,
                top: 3,
                width: 10,
                height: 16,
                background: COL_TERM,
                animation: "blink 1s steps(1) infinite",
              }}
            />
          )}
        </span>
      </span>
    </main>
  );
}

/** ---------------- Component ---------------- */
export default function LostDog404Canvas() {
  const nav = useNavigate();

  const [mapStrings] = useState(() => generateMazeStringsRandom());
  const {
    walls,
    width,
    height,
    start,
    dog: dogStart,
  } = useMemo(() => parseMap(mapStrings), [mapStrings]);

  const [player, setPlayer] = useState<Pos>(start);
  const [dog] = useState<Pos>(dogStart);
  const [found, setFound] = useState(false);
  const [terminalActive, setTerminalActive] = useState(false);
  const handleTerminalFocusChange = React.useCallback((f: boolean) => {
    setTerminalActive(f);
  }, []);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const worldCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);

  const [showHelp, setShowHelp] = useState(false);

  const [isWide, setIsWide] = useState(() => window.innerWidth >= 1200);
  useEffect(() => {
    function onResize() {
      setIsWide(window.innerWidth >= 1200);
    }
    window.addEventListener("resize", onResize);
    // run once as well
    onResize();
    return () => window.removeEventListener("resize", onResize);
  }, []);
  // Offscreen world
  const redraw = React.useCallback(() => {
    const ctx = ctxRef.current;
    const world = worldCanvasRef.current;
    if (!ctx || !world) return;

    const camX = player.x * TILE + TILE / 2 - VIEW_W / 2;
    const camY = player.y * TILE + TILE / 2 - VIEW_H / 2;
    const cam = { x: Math.round(camX), y: Math.round(camY) };

    ctx.clearRect(0, 0, VIEW_W, VIEW_H);
    ctx.fillStyle = COL_PATH;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(world, -cam.x, -cam.y);

    const toScreen = (wx: number, wy: number) => ({
      x: wx - cam.x,
      y: wy - cam.y,
    });

    if (!found) {
      const d = toScreen(dog.x * TILE, dog.y * TILE);
      const pad = 6;
      ctx.fillStyle = "#f5f5f5";
      ctx.fillRect(d.x + pad / 2, d.y + pad / 2, TILE - pad, TILE - pad);
      ctx.font = "18px system-ui, Apple Color Emoji, Segoe UI Emoji";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("🐕", d.x + TILE / 2, d.y + TILE / 2);
    }

    const p = toScreen(player.x * TILE, player.y * TILE);
    const pad = 6;
    ctx.fillStyle = COL_PLAYER;
    roundRect(ctx, p.x + pad / 2, p.y + pad / 2, TILE - pad, TILE - pad, 8);
    ctx.fill();

    // Fog
    const fogCx = p.x + TILE / 2;
    const fogCy = p.y + TILE / 2;
    const g = ctx.createRadialGradient(
      fogCx,
      fogCy,
      0,
      fogCx,
      fogCy,
      FOG_RADIUS
    );
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(
      Math.max(0, (FOG_RADIUS - 0.5) / FOG_RADIUS),
      "rgba(0,0,0,0)"
    );
    g.addColorStop(1, "rgba(0,0,0,0.9)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    ctx.font = "16px system-ui, Segoe UI, Roboto";
    ctx.fillStyle = COL_TEXT;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
  }, [player.x, player.y, dog.x, dog.y, found]);

  useEffect(() => {
    const off = renderWorldToCanvas(walls, TILE, COL_PATH, COL_WALL);
    worldCanvasRef.current = off;
    if (ctxRef.current) redraw();
  }, [walls, redraw]);

  // On-screen canvas
  useEffect(() => {
    if (!canvasRef.current) return;
    ctxRef.current = setupHiDPICanvas(canvasRef.current, VIEW_W, VIEW_H);
    redraw();
  }, [redraw]);

  // Movement (disabled when a modal is open)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (found || showHelp || terminalActive) return;
      const k = e.key.toLowerCase();
      let dx = 0,
        dy = 0;
      if (k === "arrowup" || k === "w") dy = -1;
      else if (k === "arrowdown" || k === "s") dy = 1;
      else if (k === "arrowleft" || k === "a") dx = -1;
      else if (k === "arrowright" || k === "d") dx = 1;
      else return;

      e.preventDefault();
      setPlayer((p) => {
        const nx = Math.max(0, Math.min(p.x + dx, width - 1));
        const ny = Math.max(0, Math.min(p.y + dy, height - 1));
        if (!walls[ny][nx]) return { x: nx, y: ny };
        return p;
      });
    };
    window.addEventListener("keydown", onKeyDown, { passive: false });
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [found, width, height, walls, showHelp, terminalActive]);

  // Konami: teleport to best neighbor near the dog
  const konamiIdxRef = React.useRef(0);
  const KONAMI = React.useRef([
    "arrowup",
    "arrowup",
    "arrowdown",
    "arrowdown",
    "arrowleft",
    "arrowright",
    "arrowleft",
    "arrowright",
    "b",
    "a",
  ] as const).current;

  useEffect(() => {
    function onKonami(e: KeyboardEvent) {
      if (showHelp) return; // block while modal is open (optional)
      const k = e.key.toLowerCase();
      const idx = konamiIdxRef.current;

      if (k === KONAMI[idx]) {
        konamiIdxRef.current = idx + 1;
        if (konamiIdxRef.current === KONAMI.length) {
          konamiIdxRef.current = 0;
          const best = findBestTeleportNearDog(walls, player, dog);
          if (best) setPlayer(best);
        }
      } else {
        // smart reset
        konamiIdxRef.current = k === KONAMI[0] ? 1 : 0;
      }
    }

    // IMPORTANT: capture=true so we see keys even if the terminal stops propagation
    window.addEventListener("keydown", onKonami, true);
    return () => window.removeEventListener("keydown", onKonami, true);
  }, [player, dog, walls, showHelp, KONAMI]);

  // Win + redraw
  useEffect(() => {
    if (player.x === dog.x && player.y === dog.y) setFound(true);
    redraw();
  }, [player, dog, found, redraw]);

  function roundRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number
  ) {
    const min = Math.min(w, h) / 2;
    if (r > min) r = min;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: BG,
        display: "grid",
        placeItems: "center",
        padding: 16,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* CRT Scanline overlay */}
      <article
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.12) 0, rgba(0,0,0,0.12) 1px, transparent 2px)",
        }}
      />

      {/* Title */}
      <header
        style={{
          textAlign: "center",
          color: COL_TEXT,
          marginBottom: 8,
          zIndex: 1,
        }}
      >
        <h1 style={{ margin: 0, letterSpacing: 1 }}>404 – Not Found?</h1>
        <p>Find the dog. You can only see a small area around you.</p>
      </header>

      {/* Left: interactive terminal */}
      {isWide && (
        <TerminalPanel
          onFocusChange={handleTerminalFocusChange}
          navigateTo={(path) => nav(path)}
        />
      )}

      {isWide && (
        <nav
          style={{
            position: "absolute",
            right: 24,
            top: "50%",
            transform: "translateY(-50%)",
            color: COL_TERM,
            fontFamily:
              "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
            fontSize: 14,
            textAlign: "right",
            lineHeight: 1.6,
            zIndex: 1,
            opacity: 0.85,
          }}
        >
          <li>
            <ul>
              &gt;{" "}
              <NavLink
                to="/"
                style={{ color: COL_TERM, textDecoration: "none" }}
              >
                home()
              </NavLink>
            </ul>
            <ul>
              &gt;{" "}
              <NavLink
                to="/om"
                style={{ color: COL_TERM, textDecoration: "none" }}
              >
                om()
              </NavLink>
            </ul>
            <ul>
              &gt;{" "}
              <NavLink
                to="/liste"
                style={{ color: COL_TERM, textDecoration: "none" }}
              >
                liste()
              </NavLink>
            </ul>
            <ul>
              &gt;{" "}
              <NavLink
                to="/auth"
                style={{ color: COL_TERM, textDecoration: "none" }}
              >
                login()
              </NavLink>
            </ul>
          </li>
          <span style={{ marginTop: 16, opacity: 0.85 }}>
            &gt; secret:{" "}
            <a
              href="#lostdog-log"
              onClick={(e) => {
                e.preventDefault();
                alert("> you found the true path. woof.");
              }}
              style={{ color: "#FFD166", textDecoration: "none" }}
            >
              lostdog.log
            </a>
          </span>
          <article style={{ marginTop: 16, opacity: 0.7 }}>
            <p>// easter egg: try the konami code</p>
            <p>// ↑↑↓↓←→←→BA</p>
          </article>
        </nav>
      )}
      {/* Game frame */}
      <section
        style={{
          position: "relative",
          width: VIEW_W,
          height: VIEW_H,
          overflow: "hidden",
          borderRadius: 12,
          boxShadow: "0 10px 30px rgba(0,0,0,.35)",
          background: COL_PATH,
          zIndex: 1,
        }}
      >
        <canvas ref={canvasRef} style={{ display: "block" }} />

        {/* Win notification overlay */}
        {found && (
          <dialog
            role="dialog"
            aria-live="polite"
            style={{
              position: "absolute",
              inset: 0,
              display: "grid",
              placeItems: "center",
              background: "rgba(0,0,0,0.35)",
            }}
          >
            <dialog
              style={{
                background: "#16352A",
                border: "1px solid #2d6a4f",
                color: COL_TEXT,
                padding: "16px 18px",
                borderRadius: 12,
                boxShadow: "0 10px 30px rgba(0,0,0,.4)",
                minWidth: 280,
                textAlign: "center",
              }}
            >
              <article style={{ fontSize: 18, marginBottom: 6 }}>
                200 – Dog Found! 🎉
              </article>
              <article
                style={{ fontSize: 14, opacity: 0.85, marginBottom: 12 }}
              >
                You found the dog in the 404 maze.
              </article>
              <button
                onClick={() => nav("/")}
                style={{
                  background: "#2d6a4f",
                  color: "white",
                  border: "none",
                  borderRadius: 10,
                  padding: ".55rem .9rem",
                  cursor: "pointer",
                }}
              >
                Take me home /
              </button>
            </dialog>
          </dialog>
        )}
      </section>

      {/* Help modal */}
      {showHelp && (
        <section
          role="dialog"
          aria-modal="true"
          onClick={() => setShowHelp(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
            display: "grid",
            placeItems: "center",
            zIndex: 5,
          }}
        >
          <article
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#12251C",
              border: "1px solid #2d6a4f",
              color: COL_TEXT,
              padding: 18,
              borderRadius: 12,
              width: 420,
              maxWidth: "90vw",
              fontFamily:
                "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
            }}
          >
            <span style={{ fontSize: 18, marginBottom: 10 }}>help()</span>
            <section style={{ fontSize: 14, opacity: 0.95, marginBottom: 12 }}>
              Commands:
              <ul style={{ marginTop: 8 }}>
                <li>
                  <code>help()</code> – open this help
                </li>
                <li>
                  <code>home()</code>, <code>om()</code>, <code>liste()</code>,{" "}
                  <code>login()</code>
                </li>
                <li>
                  <code>version()</code>, <code>clear()</code>
                </li>
              </ul>
              Tips:
              <ul style={{ marginTop: 8 }}>
                <li>Move with Arrow keys / WASD</li>
                <li>Konami code: ↑↑↓↓←→←→BA (teleports next to 🐕)</li>
                <li>
                  Press <strong>Esc</strong> to exit this window or to unfocus
                  the terminal
                </li>
              </ul>
            </section>
            <span style={{ textAlign: "right" }}>
              <button
                onClick={() => setShowHelp(false)}
                style={{
                  background: "#2d6a4f",
                  color: "white",
                  border: "none",
                  borderRadius: 8,
                  padding: ".45rem .8rem",
                  cursor: "pointer",
                }}
              >
                Close
              </button>
            </span>
          </article>
        </section>
      )}

      {/* tiny CSS for blinking cursor */}
      <style>{`
        @keyframes blink { 0% { opacity: 1 } 50% { opacity: 0 } 100% { opacity: 1 } }
      `}</style>
    </main>
  );
}
