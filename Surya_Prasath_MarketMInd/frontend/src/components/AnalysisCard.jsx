function AnalysisCard({ title, items }) {
    return (
        <div
            style={{
                backgroundColor: "#1e293b",
                border: "1px solid #334155",
                color: "white",
                borderRadius: "12px",
                padding: "20px",
                marginTop: "20px",
            }}
        >
            <h2>{title}</h2>

            {items.map((item, index) => (
                <p key={index}>
                    <strong>{item.label}:</strong> {item.value}
                </p>
            ))}
        </div>
    );
}

export default AnalysisCard;