import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer
} from "recharts";
const CustomTooltip = ({ active, payload, label }) => {

    if (active && payload && payload.length) {

        return (
            <div
                style={{
                    background: "#1e293b",
                    padding: "10px",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    color: "lightgreen"
                }}
            >
                <p>Date: {label}</p>

                <p>
                    Price: ₹{payload[0].value}
                </p>
            </div>
        );
    }

    return null;
  };
function StockChart({ data }) {

    return (
        <div
            style={{
                marginTop: "30px",
                backgroundColor: "#1e293b",
                border: "1px solid #334155",
                color: "white",
                padding: "20px",
                borderRadius: "10px"
            }}
        >
            <h2>Price Trend</h2>

            <ResponsiveContainer
                width="100%"
                height={400}
            >
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis
                        dataKey="date"
                        tick={{ fill: "white", fontSize: 12 }}
                        interval={20}
                    />
                    <YAxis
                        tick={{ fill: "white", fontSize: 12 }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Line
                        type="monotone"
                        dataKey="price"
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}

export default StockChart;