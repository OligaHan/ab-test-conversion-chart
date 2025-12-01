import type { ChartPointType } from '../../types/dataTypes';
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from 'recharts';

export default function ConversionChart({ data, variationNames }: { data: ChartPointType[]; variationNames: string[] }) {
    const colors = ["#ff4d4f", "#1677ff", "#52c41a", "#faad14"];

    return (
        <ResponsiveContainer height={300} width="100%">
            <LineChart data={data}>
                <CartesianGrid />
                <XAxis dataKey="date" />
                <YAxis 
                    domain={['auto', 'auto']} 
                    tickFormatter={(value) => (
                        value + '%'
                    )} />
                <Tooltip 
                    cursor={{ stroke: "gray", strokeWidth: 1 }} 
                    formatter={(value) => (
                        typeof value !== 'number' ? value : value.toFixed(2) + '%'
                    )} />
                {variationNames.map((name, i) => (
                    <Line 
                        key={name} 
                        dataKey={name} 
                        stroke={colors[i]}
                        strokeWidth={2}
                        type="monotone"
                        dot={false}
                    />
                ))}
            </LineChart>
        </ResponsiveContainer>
    )
}