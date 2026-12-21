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

const FADE_MS = 320;

type SectionTransitionContextValue = {
  opacity: number;
  isTransitioning: boolean;
  navigateWithFade: (to: string) => void;
};

const SectionTransitionContext = createContext<SectionTransitionContextValue | null>(null);

export const SectionTransitionProvider = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [opacity, setOpacity] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const pendingPathRef = useRef<string | null>(null);

  const clearTimer = () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const navigateWithFade = useCallback(
    (to: string) => {
      if (to === location.pathname || isTransitioning) return;

      setIsTransitioning(true);
      setOpacity(0);
      pendingPathRef.current = to;
      clearTimer();

      timeoutRef.current = window.setTimeout(() => {
        navigate(to);
        window.scrollTo(0, 0);
        timeoutRef.current = window.setTimeout(() => {
          setOpacity(1);
          setIsTransitioning(false);
          pendingPathRef.current = null;
        }, 40);
      }, FADE_MS);
    },
    [isTransitioning, location.pathname, navigate],
  );

  useEffect(() => {
    if (pendingPathRef.current) return;
    if (!isSectionPath(location.pathname)) {
      setOpacity(1);
      setIsTransitioning(false);
      return;
    }

    setOpacity(0);
    const frame = window.requestAnimationFrame(() => {
      setOpacity(1);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname]);

  useEffect(() => () => clearTimer(), []);

  const value = useMemo(
    () => ({ opacity, isTransitioning, navigateWithFade }),
    [opacity, isTransitioning, navigateWithFade],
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
