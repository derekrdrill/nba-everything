const OFFSET = 10;

type PlaceChartTooltipArgs = {
  x: number;
  y: number;
  width: number;
  height: number;
  frameWidth: number;
  frameHeight: number;
};

const placeChartTooltip = ({
  x,
  y,
  width,
  height,
  frameWidth,
  frameHeight,
}: PlaceChartTooltipArgs) => {
  const fitsRight = x + OFFSET + width <= frameWidth;
  const fitsBelow = y + OFFSET + height <= frameHeight;
  const left = fitsRight ? x + OFFSET : Math.max(0, x - width - OFFSET);
  const top = fitsBelow ? y + OFFSET : Math.max(0, y - height - OFFSET);

  return {
    left: Math.min(left, Math.max(0, frameWidth - width)),
    top: Math.min(top, Math.max(0, frameHeight - height)),
  };
};

export { placeChartTooltip };
