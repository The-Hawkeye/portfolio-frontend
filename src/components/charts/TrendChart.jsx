import {

    ResponsiveContainer,
    LineChart,
    Line,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip

} from "recharts";

export default function TrendChart({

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