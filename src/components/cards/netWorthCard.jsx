import MetricCard
from "./MetricCard";

export default function NetWorthCard({
    value
}) {

    return (

        <MetricCard
            title="Net Worth"
            value={value}
        />

    );
}