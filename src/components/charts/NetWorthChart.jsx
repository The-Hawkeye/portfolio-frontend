import {

    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer

} from "recharts";

export default function NetWorthChart({
    data
}) {

    return (

        <ResponsiveContainer
            width="100%"
            height={350}
        >

            <LineChart
                data={data}
            >

                <CartesianGrid
                    strokeDasharray="3 3"
                />

                <XAxis
                    dataKey="month"
                />

                <YAxis />

                <Tooltip />

                <Line
                    type="monotone"
                    dataKey="value"
                />

            </LineChart>

        </ResponsiveContainer>

    );
}