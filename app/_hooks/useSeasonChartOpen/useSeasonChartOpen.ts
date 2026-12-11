import { useCallback, useRef } from 'react';

const TAP_SLOP = 12;

type Gesture = {
  id: number | null;
  x: number;
  y: number;
  moved: boolean;
};

/**
 * Season charts draw "Click for details" over neighboring bars. On a phone the tap
 * hits the bar underneath, and the chart switches games before opening one.
 * Remember the game on screen, and let a tap open that game instead of the bar under the card.
 */
function useSeasonChartOpen(onOpen: (gameId: number) => void) {
  const activeIdRef = useRef<number | null>(null);
  const gestureRef = useRef<Gesture | null>(null);
  const lockedRef = useRef(false);
  const suppressMoveRef = useRef(false);
  const swallowClickRef = useRef(false);
  const onOpenRef = useRef(onOpen);
  onOpenRef.current = onOpen;

  const showGame = useCallback((gameId: number) => {
    if (!lockedRef.current) activeIdRef.current = gameId;
  }, []);

  const containerRef = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;

    const axis = (value: number) => (Number.isFinite(value) ? value : 0);

    const begin = (x: number, y: number) => {
      const gesture = gestureRef.current;
      if (gesture && Math.hypot(gesture.x - x, gesture.y - y) <= TAP_SLOP) return;
      suppressMoveRef.current = false;
      swallowClickRef.current = false;
      lockedRef.current = true;
      gestureRef.current = { id: activeIdRef.current, x, y, moved: false };
    };

    const track = (x: number, y: number, event: Event) => {
      if (suppressMoveRef.current) {
        event.stopPropagation();
        return;
      }
      const gesture = gestureRef.current;
      if (!gesture || gesture.moved) return;
      if (Math.hypot(x - gesture.x, y - gesture.y) > TAP_SLOP) {
        gesture.moved = true;
        lockedRef.current = false;
        return;
      }
      event.stopPropagation();
    };

    const finish = (event: Event) => {
      const gesture = gestureRef.current;
      if (!gesture) return;
      gestureRef.current = null;
      lockedRef.current = false;
      if (gesture.moved || gesture.id != null) {
        suppressMoveRef.current = true;
        swallowClickRef.current = true;
      }
      if (gesture.moved || gesture.id == null) return;
      event.preventDefault();
      event.stopPropagation();
      onOpenRef.current(gesture.id);
    };

    const onPointerDown = (event: PointerEvent) => begin(axis(event.clientX), axis(event.clientY));
    const onTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) begin(axis(touch.clientX), axis(touch.clientY));
    };
    const onMouseMove = (event: MouseEvent) => track(axis(event.clientX), axis(event.clientY), event);
    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) track(axis(touch.clientX), axis(touch.clientY), event);
    };
    const onPointerUp = (event: PointerEvent) => finish(event);
    const onTouchEnd = (event: TouchEvent) => finish(event);
    const onClick = (event: MouseEvent) => {
      suppressMoveRef.current = false;
      if (!swallowClickRef.current) return;
      swallowClickRef.current = false;
      event.preventDefault();
      event.stopPropagation();
    };

    const capture = true;
    node.addEventListener('pointerdown', onPointerDown, capture);
    node.addEventListener('touchstart', onTouchStart, capture);
    node.addEventListener('mousemove', onMouseMove, capture);
    node.addEventListener('touchmove', onTouchMove, capture);
    node.addEventListener('pointerup', onPointerUp, capture);
    node.addEventListener('touchend', onTouchEnd, capture);
    node.addEventListener('click', onClick, capture);

    return () => {
      node.removeEventListener('pointerdown', onPointerDown, capture);
      node.removeEventListener('touchstart', onTouchStart, capture);
      node.removeEventListener('mousemove', onMouseMove, capture);
      node.removeEventListener('touchmove', onTouchMove, capture);
      node.removeEventListener('pointerup', onPointerUp, capture);
      node.removeEventListener('touchend', onTouchEnd, capture);
      node.removeEventListener('click', onClick, capture);
    };
  }, []);

  return { containerRef, showGame };
}

export default useSeasonChartOpen;
