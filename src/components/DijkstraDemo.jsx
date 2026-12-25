import { useCallback, useEffect, useRef, useState } from "react";
import { Play, RotateCcw, Shuffle, Trash2 } from "lucide-react";
import { sfx } from "../utils/soundFx.js";

const ROWS = 8;
const COLS = 18;
const START = [3, 1];
const END = [4, 16];

const keyOf = (r, c) => `${r},${c}`;
const isEndpoint = (r, c) =>
  (r === START[0] && c === START[1]) || (r === END[0] && c === END[1]);

function buildStarterWalls() {
  const walls = new Set();
  const coords = [
    [1, 4], [2, 4], [3, 4], [4, 4], [5, 4],
    [2, 8], [3, 8], [4, 8], [5, 8], [6, 8],
    [0, 12], [1, 12], [2, 12], [3, 12], [4, 12],
    [6, 13], [5, 13],
  ];
  for (const [r, c] of coords) {
    if (!isEndpoint(r, c)) walls.add(keyOf(r, c));
  }
  return walls;
}

function runDijkstra(walls) {
  const dist = Array.from({ length: ROWS }, () => Array(COLS).fill(Infinity));
  const prev = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
  const visitedOrder = [];
  const visited = new Set();

  dist[START[0]][START[1]] = 0;
  const queue = [[0, START[0], START[1]]];
  const dirs = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];

  while (queue.length > 0) {
    queue.sort((a, b) => a[0] - b[0]);
    const [d, r, c] = queue.shift();
    const k = keyOf(r, c);
    if (visited.has(k)) continue;
    visited.add(k);
    visitedOrder.push(k);

    if (r === END[0] && c === END[1]) break;

    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
      const nk = keyOf(nr, nc);
      if (walls.has(nk) || visited.has(nk)) continue;
      if (d + 1 < dist[nr][nc]) {
        dist[nr][nc] = d + 1;
        prev[nr][nc] = [r, c];
        queue.push([d + 1, nr, nc]);
      }
    }
  }

  const path = [];
  let cur = END;
  if (dist[END[0]][END[1]] < Infinity) {
    while (cur) {
      path.push(keyOf(cur[0], cur[1]));
      cur = prev[cur[0]][cur[1]];
    }
    path.reverse();
  }

  return { visitedOrder, path };
}

export default function DijkstraDemo({ embedded = false }) {
  const [walls, setWalls] = useState(buildStarterWalls);
  const [visitedSet, setVisitedSet] = useState(() => new Set());
  const [pathSet, setPathSet] = useState(() => new Set());
  const [status, setStatus] = useState("Ready — draw walls or run Dijkstra.");
  const [running, setRunning] = useState(false);
  const [stats, setStats] = useState({ visited: 0, path: 0 });
  const dragModeRef = useRef(null);
  const timersRef = useRef([]);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) clearTimeout(id);
    timersRef.current = [];
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  useEffect(() => {
    const endDrag = () => {
      dragModeRef.current = null;
    };
    window.addEventListener("pointerup", endDrag);
    return () => window.removeEventListener("pointerup", endDrag);
  }, []);

  const resetTrace = useCallback(() => {
    clearTimers();
    setRunning(false);
    setVisitedSet(new Set());
    setPathSet(new Set());
    setStats({ visited: 0, path: 0 });
  }, [clearTimers]);

  const toggleWall = (r, c, forceMode) => {
    if (running || isEndpoint(r, c)) return;
    const k = keyOf(r, c);
    sfx.wall();
    setWalls((prev) => {
      const next = new Set(prev);
      const shouldAdd = forceMode ?? !next.has(k);
      if (shouldAdd) next.add(k);
      else next.delete(k);
      return next;
    });
    if (visitedSet.size > 0 || pathSet.size > 0) {
      setVisitedSet(new Set());
      setPathSet(new Set());
      setStats({ visited: 0, path: 0 });
      setStatus("Map updated — run Dijkstra again.");
    }
  };

  const handleRun = () => {
    sfx.click();
    resetTrace();
    const { visitedOrder, path } = runDijkstra(walls);
    setRunning(true);
    setStatus("Searching shortest path...");

    visitedOrder.forEach((cellKey, index) => {
      const t = setTimeout(() => {
        setVisitedSet((prev) => {
          const next = new Set(prev);
          next.add(cellKey);
          return next;
        });
        setStats({ visited: index + 1, path: 0 });
      }, index * 14);
      timersRef.current.push(t);
    });

    const afterVisitDelay = visitedOrder.length * 14 + 60;
    if (path.length === 0) {
      const t = setTimeout(() => {
        setRunning(false);
        setStatus("No path found — clear a wall and try again.");
      }, afterVisitDelay);
      timersRef.current.push(t);
      return;
    }

    path.forEach((cellKey, index) => {
      const t = setTimeout(() => {
        setPathSet((prev) => {
          const next = new Set(prev);
          next.add(cellKey);
          return next;
        });
        setStats({ visited: visitedOrder.length, path: index + 1 });
        if (index === path.length - 1) {
          setRunning(false);
          sfx.success();
          setStatus(`Shortest path found in ${path.length - 1} steps!`);
        }
      }, afterVisitDelay + index * 28);
      timersRef.current.push(t);
    });
  };

  const handleRandomMaze = () => {
    sfx.toggle();
    resetTrace();
    const next = new Set();
    for (let r = 0; r < ROWS; r += 1) {
      for (let c = 0; c < COLS; c += 1) {
        if (isEndpoint(r, c)) continue;
        if (Math.random() < 0.27) next.add(keyOf(r, c));
      }
    }
    setWalls(next);
    setStatus("Random obstacles generated — click Run.");
  };

  const handleClear = () => {
    sfx.close();
    resetTrace();
    setWalls(new Set());
    setStatus("Cleared — click/drag cells to draw walls.");
  };

  return (
    <div className={`dijkstra-lab ${embedded ? "is-embedded" : ""}`}>
      <div className="dijkstra-header">
        <div>
          <p className="eyebrow">INTERACTIVE ALGORITHM DEMO</p>
          <h3>
            Try <span>Dijkstra&rsquo;s pathfinding</span> live.
          </h3>
          <p className="dijkstra-sub">
            Click or drag to place walls, then watch the shortest-path solver
            behind <strong>Math Maze Escape</strong> explore the grid.
          </p>
        </div>

        <div className="dijkstra-controls">
          <button
            type="button"
            className="primary-button dijkstra-run-btn"
            onClick={handleRun}
            disabled={running}
          >
            <Play size={14} aria-hidden="true" />
            {running ? "Running..." : "Run Dijkstra"}
          </button>
          <button
            type="button"
            className="secondary-button dijkstra-tool-btn"
            onClick={handleRandomMaze}
            disabled={running}
          >
            <Shuffle size={14} aria-hidden="true" />
            Random
          </button>
          <button
            type="button"
            className="secondary-button dijkstra-tool-btn"
            onClick={resetTrace}
          >
            <RotateCcw size={14} aria-hidden="true" />
            Reset
          </button>
          <button
            type="button"
            className="secondary-button dijkstra-tool-btn"
            onClick={handleClear}
            disabled={running}
          >
            <Trash2 size={14} aria-hidden="true" />
            Clear
          </button>
        </div>
      </div>

      <div
        className="dijkstra-grid-wrap"
        role="application"
        aria-label="Interactive pathfinding grid"
      >
        <div
          className="dijkstra-grid"
          style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}
        >
          {Array.from({ length: ROWS * COLS }, (_, idx) => {
            const r = Math.floor(idx / COLS);
            const c = idx % COLS;
            const k = keyOf(r, c);
            const isStart = r === START[0] && c === START[1];
            const isEnd = r === END[0] && c === END[1];
            const isWall = walls.has(k);
            const isPath = pathSet.has(k);
            const isVisited = visitedSet.has(k);

            const cls = [
              "pf-cell",
              isStart ? "is-start" : "",
              isEnd ? "is-end" : "",
              isWall ? "is-wall" : "",
              isPath && !isStart && !isEnd ? "is-path" : "",
              !isPath && isVisited && !isStart && !isEnd ? "is-visited" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <button
                key={k}
                type="button"
                className={cls}
                aria-label={
                  isStart
                    ? "Start cell"
                    : isEnd
                      ? "Goal cell"
                      : isWall
                        ? "Wall cell"
                        : "Empty cell"
                }
                onPointerDown={() => {
                  const nextMode = !walls.has(k);
                  dragModeRef.current = nextMode;
                  toggleWall(r, c, nextMode);
                }}
                onPointerEnter={() => {
                  if (dragModeRef.current !== null) {
                    toggleWall(r, c, dragModeRef.current);
                  }
                }}
              >
                {isStart ? "S" : isEnd ? "G" : ""}
              </button>
            );
          })}
        </div>
      </div>

      <div className="dijkstra-footer">
        <div className="dijkstra-legend">
          <span><i className="leg-start" /> Start</span>
          <span><i className="leg-end" /> Goal</span>
          <span><i className="leg-wall" /> Wall</span>
          <span><i className="leg-visited" /> Visited</span>
          <span><i className="leg-path" /> Shortest Path</span>
        </div>
        <div className="dijkstra-status">
          <span>{status}</span>
          <strong>
            Visited {stats.visited} · Path {stats.path}
          </strong>
        </div>
      </div>
    </div>
  );
}
