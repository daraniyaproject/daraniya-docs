import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

type Tilt3DProps = {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
};

function readTouchMode() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(hover: none), (pointer: coarse)").matches ||
    window.matchMedia("(max-width: 767px)").matches
  );
}

function readReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Tilt3D({ children, className = "", maxTilt = 8 }: Tilt3DProps) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);
  const [touchMode, setTouchMode] = useState(readTouchMode);
  const [reduced, setReduced] = useState(readReducedMotion);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const touchMq = window.matchMedia("(hover: none), (pointer: coarse)");
    const narrowMq = window.matchMedia("(max-width: 767px)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setTouchMode(touchMq.matches || narrowMq.matches);
      setReduced(motionMq.matches);
    };
    sync();
    touchMq.addEventListener("change", sync);
    narrowMq.addEventListener("change", sync);
    motionMq.addEventListener("change", sync);
    return () => {
      touchMq.removeEventListener("change", sync);
      narrowMq.removeEventListener("change", sync);
      motionMq.removeEventListener("change", sync);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const setStageVars = (rx: number, ry: number, glareX: number, glareY: number, glare: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.setProperty("--tilt-rx", `${rx.toFixed(2)}deg`);
    stage.style.setProperty("--tilt-ry", `${ry.toFixed(2)}deg`);
    stage.style.setProperty("--glare-x", `${glareX.toFixed(1)}%`);
    stage.style.setProperty("--glare-y", `${glareY.toFixed(1)}%`);
    stage.style.setProperty("--glare-o", String(glare));
  };

  const resetTilt = () => {
    cancelAnimationFrame(frameRef.current);
    setStageVars(0, 0, 50, 50, 0);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (touchMode || reduced || event.pointerType !== "mouse") return;
    const scene = sceneRef.current;
    if (!scene) return;
    const rect = scene.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      setStageVars(rotateX, rotateY, px * 100, py * 100, 1);
    });
  };

  const handlePointerLeave = () => {
    if (touchMode || reduced) return;
    resetTilt();
    setPressed(false);
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    if (touchMode || event.pointerType !== "mouse") {
      setPressed(true);
    }
  };

  const handlePointerUp = () => {
    setPressed(false);
  };

  const handleSceneClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (target.closest("a,button")) return;
    const control = sceneRef.current?.querySelector("a,button");
    if (control instanceof HTMLElement) {
      control.click();
    }
  };

  const stageClass = [
    "tilt-3d-card",
    touchMode && !reduced ? "is-touch" : "",
    pressed && !reduced ? "is-pressed" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={sceneRef}
      className={`tilt-3d-scene ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onClick={handleSceneClick}
    >
      <div className="tilt-3d-hit">
        <div ref={stageRef} className={stageClass}>
          {children}
          <span className="tilt-3d-glare" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
