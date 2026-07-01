# 📈 MarketMind – AI-Powered Multi-Agent Stock Analysis Platform

## Overview

MarketMind is an AI-powered stock analysis platform that assists investors by evaluating stocks using multiple intelligent agents. Instead of relying on a single metric, MarketMind combines technical indicators, financial fundamentals, business performance, and risk analysis to generate an overall investment recommendation.

The project follows a **Multi-Agent AI Architecture**, where each agent specializes in analyzing a different aspect of a stock before a Chief Investment Officer (CIO) Agent combines their outputs into a final recommendation.

---

## Features

* 📈 Real-time stock data using Yahoo Finance
* 🤖 Multi-Agent AI architecture
* 📊 Technical Analysis (RSI, SMA20, SMA50)
* 📚 Fundamental Analysis (PE Ratio, ROE, Revenue Growth)
* 💼 Business Performance Analysis (Revenue Growth, Earnings Growth, Profit Margin, Operating Margin, Dividend Yield)
* 🛡️ Safety Analysis (Volatility, Maximum Drawdown)
* 🧠 AI Recommendation Engine
* 📉 Interactive 6-Month Stock Price Chart
* 🎯 Confidence Score for Recommendations
* 🌙 Modern Dark-Themed Dashboard

---

## Multi-Agent Architecture

### 1. Market Agent

Retrieves company information including:

* Company Name
* Current Price
* Sector
* Market Capitalization

### 2. Technical Agent

Performs technical analysis using:

* Relative Strength Index (RSI)
* 20-Day Simple Moving Average (SMA20)
* 50-Day Simple Moving Average (SMA50)

Generates a **Technical Score (0–100).**

### 3. Fundamental Agent

Evaluates the financial health of a company using:

* PE Ratio
* Return on Equity (ROE)
* Revenue Growth

Generates a **Fundamental Score (0–100).**

### 4. Business Performance Agent

Measures company growth and profitability using:

* Revenue Growth
* Earnings Growth
* Profit Margin
* Operating Margin
* Dividend Yield
* Return on Equity (ROE)

Generates a **Performance Score (0–100).**

### 5. Safety Agent

Measures investment risk using:

* Annualized Volatility
* Maximum Drawdown

Generates a **Safety Score (0–100).**

### 6. CIO Agent

Acts as the decision-making agent by combining the outputs from all other agents.

Current Weight Distribution:

* Technical Analysis – 20%
* Fundamental Analysis – 35%
* Business Performance – 25%
* Safety Analysis – 20%

Final Recommendations:

* 🟢 Strong Buy
* 🟢 Buy
* 🟡 Hold
* 🟠 Sell
* 🔴 Avoid
* 🔴 Strong Avoid

---

## Technology Stack

### Frontend

* React.js
* Axios
* Recharts

### Backend

* FastAPI
* Python

### Libraries

* yfinance
* pandas
* NumPy
* ta (Technical Analysis Library)

---

## Project Structure

```text
MarketMind/
│
├── frontend/
│   ├── src/
│   ├── components/
│   └── App.jsx
│
├── backend/
│   ├── agents/
│   │   ├── market_agent.py
│   │   ├── technical_agent.py
│   │   ├── fundamental_agent.py
│   │   ├── performance_agent.py
│   │   ├── risk_agent.py
│   │   └── cio_agent.py
│   │
│   ├── main.py
│   └── requirements.txt
│
└── README.md
```

---

### Backend

```bash
cd backend

pip install -r requirements.txt

uvicorn main:app --reload
```

Backend runs at:

```
http://127.0.0.1:8000
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## Dashboard

The dashboard displays:

* Company Information
* AI Recommendation
* Confidence Score
* Technical Score
* Fundamental Score
* Safety Score
* Business Performance Score
* Interactive Price Chart
* Detailed Technical Analysis
* Detailed Fundamental Analysis
* Risk Analysis
* Business Performance Analysis

---

## Future Enhancements

* Stock Search with Auto-Suggestions
* Portfolio Tracking
* ETF-Specific Analysis
* Watchlist Management
* Historical Recommendation Tracking
* AI-based Price Forecasting
* Mobile Responsive UI

---

## Conclusion

MarketMind demonstrates how a **Multi-Agent AI System** can support investment decision-making by combining multiple financial perspectives into a single recommendation. The modular architecture allows each agent to specialize in a specific analysis task, making the system scalable, explainable, and easy to extend.

---

## Author

**Surya Prasath**

Integrated M.Tech – VIT Chennai

AI & Software Development Enthusiast
