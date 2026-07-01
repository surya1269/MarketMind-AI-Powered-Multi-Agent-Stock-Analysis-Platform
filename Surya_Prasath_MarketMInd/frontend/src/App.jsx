import { useState } from "react";
import axios from "axios";
import ScoreCard from "./components/ScoreCard";
import RecommendationCard from "./components/RecommendationCard";
import StockChart from "./components/StockChart";
import CompanyCard from "./components/CompanyCard";
import AnalysisCard from "./components/AnalysisCard";

function App() {
  const [technicalData, setTechnicalData] = useState(null);
  const [fundamentalData, setFundamentalData] = useState(null);
  const [riskData, setRiskData] = useState(null);
  const [symbol, setSymbol] = useState("TCS.NS");
  const [data, setData] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [stockInfo, setStockInfo] = useState(null);
  const [reasons, setReasons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [performanceData, setPerformanceData] = useState(null);
  const analyzeStock = async () => {
  
    setLoading(true); 

    try {

      const response = await axios.get(
        `http://127.0.0.1:8000/recommendation/${symbol}`
      );

      setData(response.data);
      console.log(response.data);

      let recommendationReasons = [];

      // Fundamental
      if (response.data.fundamental_score >= 80)
        recommendationReasons.push(
          `📊 Strong financial fundamentals (${response.data.fundamental_score}/100)`
        );
      else if (response.data.fundamental_score >= 60)
        recommendationReasons.push(
          `📊 Stable financial fundamentals (${response.data.fundamental_score}/100)`
        );
      else
        recommendationReasons.push(
          `📊 Weak financial fundamentals (${response.data.fundamental_score}/100)`
        );

      // Performance
      if (response.data.performance_score >= 80)
        recommendationReasons.push(
          `📈 Excellent business performance (${response.data.performance_score}/100)`
        );
      else if (response.data.performance_score >= 60)
        recommendationReasons.push(
          `📈 Healthy business performance (${response.data.performance_score}/100)`
        );
      else
        recommendationReasons.push(
          `📈 Business growth needs improvement (${response.data.performance_score}/100)`
        );

      // Safety
      if (response.data.risk_score >= 80)
        recommendationReasons.push(
          `🛡️ Strong safety profile (${response.data.risk_score}/100)`
        );
      else if (response.data.risk_score >= 60)
        recommendationReasons.push(
          `🛡️ Moderate investment risk (${response.data.risk_score}/100)`
        );
      else
        recommendationReasons.push(
          `🛡️ Higher investment risk (${response.data.risk_score}/100)`
        );

      // Technical
      if (response.data.technical_score >= 70)
        recommendationReasons.push(
          `📉 Positive technical momentum (${response.data.technical_score}/100)`
        );
      else
        recommendationReasons.push(
          `📉 Weak short-term technical momentum (${response.data.technical_score}/100)`
        );

      setReasons(recommendationReasons);

      
      

      const chartResponse = await axios.get(
        `http://127.0.0.1:8000/chart/${symbol}`
      );

      setChartData(chartResponse.data);

      const stockResponse = await axios.get(
        `http://127.0.0.1:8000/stock/${symbol}`
      );

      setStockInfo(stockResponse.data);
      
      const techResponse = await axios.get(
        `http://127.0.0.1:8000/technical/${symbol}`
      );

      setTechnicalData(techResponse.data);

      const fundamentalResponse = await axios.get(
        `http://127.0.0.1:8000/fundamental/${symbol}`
      );

      setFundamentalData(fundamentalResponse.data);

      const riskResponse = await axios.get(
        `http://127.0.0.1:8000/risk/${symbol}`
      );

      setRiskData(riskResponse.data);

      const performanceResponse = await axios.get(
        `http://127.0.0.1:8000/performance/${symbol}`
      );

      setPerformanceData(performanceResponse.data);

    } catch (error) {

      console.error(error);
    } finally {

      setLoading(false);

    }
  };

  return (
    <div
      style={{
        padding: "30px",
        minHeight: "100vh",
        backgroundColor: "#0f172a",
        color: "white",
      }}
    >

      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <h1 style={{ fontSize: "48px", marginBottom: "10px" }}>
          📈 MarketMind
        </h1>

        <p
          style={{
            color: "#94a3b8",
            fontSize: "18px"
          }}
        >
          AI-Powered Multi-Agent Stock Analysis Platform
        </p>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px",
          marginBottom: "30px",
        }}
      >
      <input
        type="text"
        value={symbol}
        onChange={(e) => setSymbol(e.target.value)}
        style={{
          padding: "12px",
          borderRadius: "8px",
          border: "none",
          width: "250px",
          marginRight: "10px"
        }}
      />

      <button
        onClick={analyzeStock}
        disabled={loading}
        style={{
          padding: "12px 20px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#22c55e",
          color: "white",
          cursor: "pointer"
        }}
      >
        {loading ? "Analyzing..." : "Analyze"}
      </button>
      </div>
      {data && (
        <>
          {stockInfo && (
            <CompanyCard data={stockInfo} />
          )}

          <RecommendationCard
            recommendation={data.recommendation}
            confidence={data.confidence}
          />

          {reasons.length > 0 && (
            <div
              style={{
                backgroundColor: "#1e293b",
                border: "1px solid #334155",
                borderRadius: "12px",
                padding: "20px",
                marginTop: "20px",
              }}
            >
              <h3>Why This Recommendation?</h3>

              {reasons.map((reason, index) => (
                <div
                  key={index}
                  style={{
                    padding: "10px",
                    marginTop: "10px",
                    backgroundColor: "#334155",
                    borderRadius: "8px"
                  }}
                >
                  {reason}
                </div>
              ))}
            </div>
          )}
          
          <div
            style={{
              display: "flex",
              gap: "30px",
              marginTop: "20px",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            <ScoreCard
              title="Technical"
              score={data.technical_score}
            />

            <ScoreCard
              title="Fundamental"
              score={data.fundamental_score}
            />

            <ScoreCard
              title="Safety"
              score={data.risk_score}
            />

            <ScoreCard
              title="Performance"
              score={data.performance_score}
            />

            
          </div>
          {chartData.length > 0 && (
            <StockChart data={chartData} />
          )}

          {technicalData && (
            <AnalysisCard
              title="Technical Analysis"
              items={[
                { label: "RSI", value: technicalData.rsi },
                { label: "SMA20", value: technicalData.sma20 },
                { label: "SMA50", value: technicalData.sma50 }
              ]}
            />
          )}

          {fundamentalData && (
            <AnalysisCard
              title="Fundamental Analysis"
              items={[
                { label: "PE Ratio", value: fundamentalData.pe_ratio },
                { label: "ROE", value: fundamentalData.roe_percent + "%" },
                { label: "Revenue Growth", value: fundamentalData.revenue_growth_percent + "%" }
              ]}
            />
          )}

          {riskData && (
            <AnalysisCard
              title="Safety Analysis"
              items={[
                { label: "Volatility", value: riskData.volatility_percent + "%" },
                { label: "Max Drawdown", value: riskData.max_drawdown_percent + "%" }
              ]}
            />
          )}
          {performanceData && (
            <AnalysisCard
              title="Business Performance"
              items={[
                {
                  label: "Revenue Growth",
                  value:
                    performanceData.revenue_growth != null
                      ? performanceData.revenue_growth + "%"
                      : "N/A",
                },
                {
                  label: "Earnings Growth",
                  value:
                    performanceData.earnings_growth != null
                      ? performanceData.earnings_growth + "%"
                      : "N/A",
                },
                {
                  label: "Profit Margin",
                  value:
                    performanceData.profit_margin != null
                      ? performanceData.profit_margin + "%"
                      : "N/A",
                },
                
                {
                  label: "Operating Margin",
                  value:
                    performanceData.operating_margin != null
                      ? performanceData.operating_margin + "%"
                      : "N/A",
                },
                {
                  label: "ROE",
                  value:
                    performanceData.roe != null
                      ? performanceData.roe + "%"
                      : "N/A",
                },
                {
                  label: "Dividend Yield",
                  value:
                    performanceData.has_dividend
                      ? performanceData.dividend_yield + "%"
                      : "No Dividend",
                },
              ]}
            />
          )}
          <div
            style={{
              textAlign: "center",
              marginTop: "50px",
              color: "#94a3b8",
            }}
          >
            MarketMind v1.0
            <br />
            Built with React, FastAPI, Groq and Yahoo Finance
          </div>
        </>
        
      )}

    </div>
    
  );
}

export default App;