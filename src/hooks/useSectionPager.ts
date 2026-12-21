import { useEffect, useRef, useState } from "react";

const EDGE_THRESHOLD = 8;
const WHEEL_THRESHOLD = 90;
const TOUCH_THRESHOLD = 56;
const SETTLE_MS = 220;

type UseSectionPagerArgs = {
  enabled: boolean;
  isHome: boolean;
  canGoPrev: boolean;
  canGoNext: boolean;
  onPrev: () => void;
  onNext: () => void;
};

const isAtTop = () => window.scrollY <= EDGE_THRESHOLD;

const isAtBottom = () =>
  window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - EDGE_THRESHOLD;

const isHorizontalGestureTarget = (target: EventTarget | null) => {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(target.closest("[data-horizontal-scroll]"));
};

export const useSectionPager = ({
  enabled,
  isHome,
  canGoPrev,
  canGoNext,
  onPrev,
  onNext,
}: UseSectionPagerArgs) => {
  const [atTop, setAtTop] = useState(true);
  const [atBottom, setAtBottom] = useState(false);
  const wheelAccumRef = useRef(0);
  const lockedRef = useRef(false);
  const edgeReadyAtRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    const updateEdges = () => {
      const top = isAtTop();
      const bottom = isHome || isAtBottom();
      setAtTop(top);
      setAtBottom(bottom);
    };

    updateEdges();
    window.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      window.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, [isHome]);

  useEffect(() => {
    if (!enabled) return;

    const resetAccum = () => {
      wheelAccumRef.current = 0;
    };

    const tryNavigate = (direction: "prev" | "next") => {
      if (lockedRef.current) return;
      if (direction === "next" && !canGoNext) return;
      if (direction === "prev" && !canGoPrev) return;

      lockedRef.current = true;
      resetAccum();
      if (direction === "next") onNext();
      else onPrev();

      window.setTimeout(() => {
        lockedRef.current = false;
      }, 700);
    };

    const onWheel = (event: WheelEvent) => {
      if (lockedRef.current) return;
      if (isHorizontalGestureTarget(event.target) && Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        return;
      }

      const top = isAtTop();
      const bottom = isHome || isAtBottom();
      const goingDown = event.deltaY > 0;
      const goingUp = event.deltaY < 0;
      const atPagingEdge = (goingDown && bottom && canGoNext) || (goingUp && top && canGoPrev);

      if (!atPagingEdge) {
        resetAccum();
        return;
      }

      const now = Date.now();
      if (edgeReadyAtRef.current === 0) {
        edgeReadyAtRef.current = now + SETTLE_MS;
      }
      if (now < edgeReadyAtRef.current) {
        event.preventDefault();
        return;
      }

      event.preventDefault();
      wheelAccumRef.current += event.deltaY;

      if (wheelAccumRef.current >= WHEEL_THRESHOLD) {
        tryNavigate("next");
      } else if (wheelAccumRef.current <= -WHEEL_THRESHOLD) {
        tryNavigate("prev");
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      touchStartYRef.current = event.touches[0]?.clientY ?? null;
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (touchStartYRef.current === null || lockedRef.current) return;
      const endY = event.changedTouches[0]?.clientY;
      if (endY === undefined) return;

      const delta = touchStartYRef.current - endY;
      touchStartYRef.current = null;

      const top = isAtTop();
      const bottom = isHome || isAtBottom();

      if (delta >= TOUCH_THRESHOLD && bottom && canGoNext) {
        tryNavigate("next");
      } else if (delta <= -TOUCH_THRESHOLD && top && canGoPrev) {
        tryNavigate("prev");
      }
    };

    const onScrollReset = () => {
      const top = isAtTop();
      const bottom = isHome || isAtBottom();
      if (!top && !bottom) {
        edgeReadyAtRef.current = 0;
        resetAccum();
      } else if (edgeReadyAtRef.current === 0) {
        edgeReadyAtRef.current = Date.now() + SETTLE_MS;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("scroll", onScrollReset, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("scroll", onScrollReset);
    };
  }, [canGoNext, canGoPrev, enabled, isHome, onNext, onPrev]);

  return {
    showUpCue: enabled && canGoPrev && atTop,
    showDownCue: enabled && canGoNext && (isHome || atBottom),
  };
};
