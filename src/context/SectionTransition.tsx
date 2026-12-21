import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { isSectionPath } from "@/data/sections";

const CLICK_FADE_MS = 560;
const SNAP_MS = 240;

type TransitionDirection = "next" | "prev" | "jump";

type SectionTransitionContextValue = {
  progress: number;
  targetPath: string | null;
  isTransitioning: boolean;
  isAnimating: boolean;
  navigateWithFade: (to: string) => void;
  setScrollTransition: (to: string, direction: TransitionDirection, progress: number) => void;
  snapScrollTransition: () => void;
};

const SectionTransitionContext = createContext<SectionTransitionContextValue | null>(null);

const easeOut = (t: number) => 1 - (1 - t) ** 3;

export const SectionTransitionProvider = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [progress, setProgress] = useState(0);
  const [targetPath, setTargetPath] = useState<string | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const progressRef = useRef(0);
  const targetRef = useRef<string | null>(null);
  const animatingRef = useRef(false);
  const frameRef = useRef<number | null>(null);

  const stopAnimation = () => {
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    animatingRef.current = false;
    setIsAnimating(false);
  };

  const applyProgress = (value: number) => {
    const next = Math.min(1, Math.max(0, value));
    progressRef.current = next;
    setProgress(next);
  };

  const commitTarget = useCallback(() => {
    const to = targetRef.current;
    stopAnimation();
    if (to && to !== location.pathname) {
      navigate(to);
      window.scrollTo(0, 0);
    }
    targetRef.current = null;
    setTargetPath(null);
    applyProgress(0);
    setIsTransitioning(false);
  }, [location.pathname, navigate]);

  const cancelTransition = useCallback(() => {
    stopAnimation();
    targetRef.current = null;
    setTargetPath(null);
    applyProgress(0);
    setIsTransitioning(false);
  }, []);

  const animateProgress = useCallback(
    (from: number, to: number, duration: number, onDone: () => void) => {
      stopAnimation();
      animatingRef.current = true;
      setIsAnimating(true);
      setIsTransitioning(true);
      const start = performance.now();

      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        applyProgress(from + (to - from) * easeOut(t));
        if (t < 1) {
          frameRef.current = window.requestAnimationFrame(tick);
          return;
        }
        frameRef.current = null;
        animatingRef.current = false;
        onDone();
      };

      frameRef.current = window.requestAnimationFrame(tick);
    },
    [],
  );

  const navigateWithFade = useCallback(
    (to: string) => {
      if (to === location.pathname || animatingRef.current) return;
      if (!isSectionPath(to) || !isSectionPath(location.pathname)) {
        navigate(to);
        return;
      }

      targetRef.current = to;
      setTargetPath(to);
      animateProgress(0, 1, CLICK_FADE_MS, commitTarget);
    },
    [animateProgress, commitTarget, location.pathname, navigate],
  );

  const setScrollTransition = useCallback(
    (to: string, _direction: TransitionDirection, nextProgress: number) => {
      if (animatingRef.current) return;
      targetRef.current = to;
      setTargetPath(to);
      setIsTransitioning(nextProgress > 0);
      applyProgress(nextProgress);
    },
    [],
  );

  const snapScrollTransition = useCallback(() => {
    if (animatingRef.current || !targetRef.current) return;
    const current = progressRef.current;
    if (current <= 0) {
      cancelTransition();
      return;
    }
    if (current >= 0.5) {
      animateProgress(current, 1, SNAP_MS, commitTarget);
    } else {
      animateProgress(current, 0, SNAP_MS, cancelTransition);
    }
  }, [animateProgress, cancelTransition, commitTarget]);

  useEffect(() => () => stopAnimation(), []);

  const value = useMemo(
    () => ({
      progress,
      targetPath,
      isTransitioning,
      isAnimating,
      navigateWithFade,
      setScrollTransition,
      snapScrollTransition,
    }),
    [progress, targetPath, isTransitioning, isAnimating, navigateWithFade, setScrollTransition, snapScrollTransition],
  );

  return (
    <SectionTransitionContext.Provider value={value}>
      {children}
    </SectionTransitionContext.Provider>
  );
};

export const useSectionTransition = () => {
  const context = useContext(SectionTransitionContext);
  if (!context) {
    throw new Error("useSectionTransition must be used within SectionTransitionProvider");
  }
  return context;
};
