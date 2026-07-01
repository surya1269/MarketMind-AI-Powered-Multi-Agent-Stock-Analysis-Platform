function CompanyCard({ data }) {
    console.log(data);
    return (
        <div
            style={{
                backgroundColor: "#1e293b",
                border: "1px solid #334155",
                color: "white",
                borderRadius: "12px",
                padding: "20px",
                marginBottom: "20px",
            }}
        >
            <h2>{data.name}</h2>

            <p>Price: ₹{data.price}</p>

            <p>Sector: {data.sector}</p>

            <p>
                Market Cap:
                ₹{(data.market_cap / 10000000).toFixed(2)} Cr
            </p>
        </div>
    );
}

export default CompanyCard;