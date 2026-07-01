import yfinance as yf
import numpy as np

def get_risk_analysis(symbol):

    stock = yf.Ticker(symbol)

    df = stock.history(period="1y")

    close = df["Close"]

    # Daily returns
    returns = close.pct_change().dropna()

    # Annualized volatility
    volatility = returns.std() * np.sqrt(252)

    # Drawdown
    rolling_max = close.cummax()

    drawdown = (close - rolling_max) / rolling_max

    max_drawdown = drawdown.min()

    risk_score = 100

    # Volatility penalty
    if volatility > 0.40:
        risk_score -= 40

    elif volatility > 0.25:
        risk_score -= 20

    # Drawdown penalty
    if abs(max_drawdown) > 0.50:
        risk_score -= 30

    elif abs(max_drawdown) > 0.30:
        risk_score -= 15

    risk_score = max(0, risk_score)

    return {
        "symbol": symbol,
        "volatility_percent": round(volatility * 100, 2),
        "max_drawdown_percent": round(abs(max_drawdown) * 100, 2),
        "risk_score": risk_score
    }