function RecommendationCard({ recommendation, confidence }) {
    let borderColor = "gray";

    if (recommendation === "STRONG BUY")
        borderColor = "darkgreen";

    else if (recommendation === "BUY")
        borderColor = "green";

    else if (recommendation === "HOLD")
        borderColor = "gold";

    else if (recommendation === "SELL")
        borderColor = "orange";

    else
        borderColor = "red";
    return (
        <div
            style={{
                border: `3px solid ${borderColor}`,
                borderRadius: "12px",
                padding: "20px",
                marginTop: "20px",
            }}
        >
            <h2>{recommendation}</h2>
            <h3>Confidence: {confidence}%</h3>
        </div>
    );
}

export default RecommendationCard;