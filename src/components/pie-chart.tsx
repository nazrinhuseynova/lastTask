import { useWindowDimensions } from 'react-native';
import Svg, { G, Path, Text as SvgText } from 'react-native-svg';

export type PieSlice = {
  id: string;
  value: number;
  color: string;
};

type Props = {
  data: PieSlice[];
  onSlicePress: (id: string) => void;
};

const START = -Math.PI / 2; 

function point(cx: number, cy: number, r: number, angle: number) {
  return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
}

function slicePath(cx: number, cy: number, r: number, start: number, end: number) {
  const from = point(cx, cy, r, start);
  const to = point(cx, cy, r, end);
  const largeArc = end - start > Math.PI ? 1 : 0;
  return `M ${cx} ${cy} L ${from.x} ${from.y} A ${r} ${r} 0 ${largeArc} 1 ${to.x} ${to.y} Z`;
}

export function PieChart({ data, onSlicePress }: Props) {
  const { width } = useWindowDimensions();
  const size = Math.min(width - 48, 320);
  const c = size / 2;
  const r = c - 4;
  const total = data.reduce((sum, d) => sum + d.value, 0);

  let angle = START;

  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {data.map((d) => {
        const sweep = (d.value / total) * Math.PI * 2;
        const start = angle;
        const end = angle + sweep;
        angle = end;

        const mid = point(c, c, r * 0.65, (start + end) / 2);
        const percent = Math.round((d.value / total) * 100);

        return (
          <G key={d.id} onPress={() => onSlicePress(d.id)}>
            <Path d={slicePath(c, c, r, start, end)} fill={d.color} stroke="#ffffff" strokeWidth={2} />
            <SvgText
              x={mid.x}
              y={mid.y}
              fill="#ffffff"
              fontSize={15}
              fontWeight="bold"
              textAnchor="middle"
              alignmentBaseline="middle"
              pointerEvents="none">
              {percent}%
            </SvgText>
          </G>
        );
      })}
    </Svg>
  );
}