import { useEffect, useRef } from "react";
import { useSectionTransition } from "@/context/SectionTransition";

const BLOCK_PX = 56;
const RANGE_PX = 280;
const IDLE_MS = 150;

type UseSectionPagerArgs = {
  enabled: boolean;
  prevPath: string | null;
  nextPath: string | null;
};

const getHorizontalDelta = (event: WheelEvent) => {
  if (event.shiftKey && Math.abs(event.deltaY) >= Math.abs(event.deltaX)) {
    return event.deltaY;
  }
  if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
    return event.deltaX;
  }
  return 0;
};

export const useSectionPager = ({
  enabled,
  prevPath,
  nextPath,
}: UseSectionPagerArgs) => {
  const { setScrollTransition, snapScrollTransition, isTransitioning } = useSectionTransition();
  const accumRef = useRef(0);
  const directionRef = useRef<"next" | "prev" | null>(null);
  const idleTimerRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const touchingRef = useRef(false);
  const horizontalTouchRef = useRef(false);
  const transitioningRef = useRef(isTransitioning);
  transitioningRef.current = isTransitioning;

  const canGoPrev = Boolean(prevPath);
  const canGoNext = Boolean(nextPath);

  useEffect(() => {
    if (!enabled) return;

    const clearIdle = () => {
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = null;
      }
    };

    const scheduleSnap = () => {
      clearIdle();
      idleTimerRef.current = window.setTimeout(() => {
        if (touchingRef.current) return;
        snapScrollTransition();
        accumRef.current = 0;
        directionRef.current = null;
      }, IDLE_MS);
    };

    const applyAccum = () => {
      const accum = accumRef.current;
      const direction = directionRef.current;
      if (!direction) return;

      const target = direction === "next" ? nextPath : prevPath;
      if (!target) return;

      const magnitude = Math.abs(accum);
      const progress = magnitude <= BLOCK_PX ? 0 : Math.min(1, (magnitude - BLOCK_PX) / RANGE_PX);
      setScrollTransition(target, direction, progress);
    };

    const beginOrContinue = (direction: "next" | "prev", delta: number) => {
      if (directionRef.current && directionRef.current !== direction) {
        accumRef.current = 0;
      }
      directionRef.current = direction;
      if (direction === "next") {
        accumRef.current = Math.max(0, accumRef.current + delta);
      } else {
        accumRef.current = Math.min(0, accumRef.current + delta);
      }
      applyAccum();
      scheduleSnap();
    };

    const onWheel = (event: WheelEvent) => {
      const deltaX = getHorizontalDelta(event);
      if (deltaX === 0 && accumRef.current === 0) {
        return;
      }

      const goingNext = deltaX > 0;
      const goingPrev = deltaX < 0;
      const reversing =
        (directionRef.current === "next" && goingPrev) || (directionRef.current === "prev" && goingNext);

      if (deltaX === 0 && !reversing) {
        return;
      }

      if ((goingNext && canGoNext) || (goingPrev && canGoPrev) || accumRef.current !== 0) {
        event.preventDefault();
        if (goingNext && canGoNext) beginOrContinue("next", deltaX);
        else if (goingPrev && canGoPrev) beginOrContinue("prev", deltaX);
        else if (reversing) beginOrContinue(directionRef.current!, deltaX);
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      touchStartXRef.current = event.touches[0]?.clientX ?? null;
      touchStartYRef.current = event.touches[0]?.clientY ?? null;
      touchingRef.current = true;
      horizontalTouchRef.current = false;
      clearIdle();
    };

    const onTouchMove = (event: TouchEvent) => {
      if (touchStartXRef.current === null || touchStartYRef.current === null) return;
      const currentX = event.touches[0]?.clientX;
      const currentY = event.touches[0]?.clientY;
      if (currentX === undefined || currentY === undefined) return;

      const stepX = touchStartXRef.current - currentX;
      const stepY = touchStartYRef.current - currentY;
      touchStartXRef.current = currentX;
      touchStartYRef.current = currentY;

      if (!horizontalTouchRef.current) {
        if (Math.abs(stepX) <= Math.abs(stepY)) {
          return;
        }
        horizontalTouchRef.current = true;
      }

      const goingNext = stepX > 0;
      const goingPrev = stepX < 0;

      if ((goingNext && canGoNext) || (goingPrev && canGoPrev) || accumRef.current !== 0) {
        event.preventDefault();
        if (goingNext && canGoNext) beginOrContinue("next", stepX);
        else if (goingPrev && canGoPrev) beginOrContinue("prev", stepX);
      }
    };

    const onTouchEnd = () => {
      touchingRef.current = false;
      touchStartXRef.current = null;
      touchStartYRef.current = null;
      horizontalTouchRef.current = false;
      if (accumRef.current !== 0 || transitioningRef.current) {
        scheduleSnap();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      clearIdle();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [canGoNext, canGoPrev, enabled, nextPath, prevPath, setScrollTransition, snapScrollTransition]);

  return {
    showPrevCue: enabled && canGoPrev,
    showNextCue: enabled && canGoNext,
  };
};
