from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import yfinance as yf

from agents.market_agent import get_market_data
from agents.technical_agent import get_technical_analysis
from agents.fundamental_agent import get_fundamental_analysis
from agents.performance_agent import get_performance
from agents.risk_agent import get_risk_analysis
from agents.cio_agent import get_recommendation

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "MarketMind Backend Running"}


# -------------------------------
# Company Information
# -------------------------------

@app.get("/stock/{symbol}")
def stock(symbol: str):
    return get_market_data(symbol)


# -------------------------------
# Technical Analysis
# -------------------------------

@app.get("/technical/{symbol}")
def technical(symbol: str):
    return get_technical_analysis(symbol)


# -------------------------------
# Fundamental Analysis
# -------------------------------

@app.get("/fundamental/{symbol}")
def fundamental(symbol: str):
    return get_fundamental_analysis(symbol)


# -------------------------------
# Performance Analysis
# -------------------------------

@app.get("/performance/{symbol}")
def performance(symbol: str):
    return get_performance(symbol)


# -------------------------------
# Safety Analysis
# -------------------------------

@app.get("/risk/{symbol}")
def risk(symbol: str):
    return get_risk_analysis(symbol)


# -------------------------------
# Final Recommendation
# -------------------------------

@app.get("/recommendation/{symbol}")
def recommendation(symbol: str):

    technical = get_technical_analysis(symbol)

    fundamental = get_fundamental_analysis(symbol)

    performance = get_performance(symbol)

    risk = get_risk_analysis(symbol)

    result = get_recommendation(
        technical["technical_score"],
        fundamental["overall_fundamental_score"],
        performance["performance_score"],
        risk["risk_score"]
    )

    return {
        "symbol": symbol,

        "technical_score": technical["technical_score"],

        "fundamental_score": fundamental["overall_fundamental_score"],

        "performance_score": performance["performance_score"],

        "risk_score": risk["risk_score"],

        **result
    }


# -------------------------------
# Price Chart
# -------------------------------

@app.get("/chart/{symbol}")
def chart(symbol: str):

    stock = yf.Ticker(symbol)

    df = stock.history(period="6mo")

    chart_data = []

    for date, row in df.iterrows():

        chart_data.append({
            "date": date.strftime("%Y-%m-%d"),
            "price": round(row["Close"], 2)
        })

    return chart_data