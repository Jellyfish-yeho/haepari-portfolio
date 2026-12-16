import { PALETTE } from "@/components/sea/sprites";

export function OgSprite({ rows, pixel }: { rows: string[]; pixel: number }) {
  const width = rows[0].length;
  const height = rows.length;
  return (
    <svg width={width * pixel} height={height * pixel} viewBox={`0 0 ${width} ${height}`} shapeRendering="crispEdges">
      {rows.flatMap((row, y) =>
        [...row].map((key, x) =>
          PALETTE[key] ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={PALETTE[key]} /> : null,
        ),
      )}
    </svg>
  );
}
