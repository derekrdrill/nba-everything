'use client';

import { SyntheticEvent, useLayoutEffect, useRef, useState } from 'react';

import { placeChartTooltip } from '@/helpers';

type ChartDetailsCardProps = {
  coordinate?: { x?: number; y?: number };
  onOpen: () => void;
  children: React.ReactNode;
};

export default function ChartDetailsCard({ coordinate, onOpen, children }: ChartDetailsCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const width = card.offsetWidth;
    const height = card.offsetHeight;
    setSize(current =>
      current.width === width && current.height === height ? current : { width, height },
    );
  }, [children, coordinate?.x, coordinate?.y]);

  const frame = cardRef.current?.closest('[data-chart-frame]');
  const place =
    coordinate?.x != null && coordinate.y != null && frame instanceof HTMLElement && size.width > 0
      ? placeChartTooltip({
          x: coordinate.x,
          y: coordinate.y,
          width: size.width,
          height: size.height,
          frameWidth: frame.clientWidth,
          frameHeight: frame.clientHeight,
        })
      : { left: coordinate?.x ?? 0, top: coordinate?.y ?? 0 };

  const open = (event: SyntheticEvent) => {
    event.preventDefault();
    event.stopPropagation();
    onOpen();
  };

  return (
    <button
      className='absolute z-20 cursor-pointer rounded-xl border border-line bg-surface px-3 py-2 text-left text-sm shadow-xl'
      ref={cardRef}
      style={{ left: place.left, top: place.top, touchAction: 'manipulation' }}
      type='button'
      onClick={open}
      onTouchEnd={open}
    >
      {children}
    </button>
  );
}
