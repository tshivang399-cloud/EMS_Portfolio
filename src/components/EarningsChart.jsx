import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
const data=[
    {month:"Jan",earnings:4000},
    {month:"Feb",earnings:4500},
    {month:"Mar",earnings:5600},
    {month:"Apr",earnings:6500},
    {month:"May",earnings:7500},
    {month:"Jun",earnings:8500}
];

function EarningsChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
            type="monotone"
            dataKey="earnings"
            stroke="#0d6efd"
            strokeWidth={3}
            />
        </LineChart>
    </ResponsiveContainer>
  )
}

export default EarningsChart