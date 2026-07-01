function ScoreCard({ title, score }) {

    let borderColor = "#64748b";

    if (score >= 80)
        borderColor = "#22c55e";      // Green

    else if (score >= 60)
        borderColor = "#eab308";      // Yellow

    else if (score >= 40)
        borderColor = "#f97316";      // Orange

    else
        borderColor = "#ef4444";      // Red

    return (
        <div
            style={{
                backgroundColor: "#1e293b",
                border: `2px solid ${borderColor}`,
                borderRadius: "12px",
                padding: "20px",
                width: "180px",
                textAlign: "center",
                color: "white",
                transition: "0.3s",
                boxShadow: `0 0 12px ${borderColor}30`
            }}
        >
            <h3
                style={{
                    color: "#cbd5e1",
                    marginBottom: "15px"
                }}
            >
                {title}
            </h3>

            <h1
                style={{
                    fontSize: "42px",
                    margin: 0,
                    color: borderColor
                }}
            >
                {score}
            </h1>
        </div>
    );
}

export default ScoreCard;