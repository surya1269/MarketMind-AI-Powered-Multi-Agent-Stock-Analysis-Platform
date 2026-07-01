import yfinance as yf
import pandas as pd
import ta

def get_technical_analysis(symbol):

    stock = yf.Ticker(symbol)

    df = stock.history(period="6mo")

    close = df["Close"]

    # RSI
    rsi = ta.momentum.RSIIndicator(close)
    df["RSI"] = rsi.rsi()

    # SMA
    df["SMA20"] = close.rolling(window=20).mean()
    df["SMA50"] = close.rolling(window=50).mean()

    # MACD
    macd = ta.trend.MACD(close)
    df["MACD"] = macd.macd()
    df["MACD_SIGNAL"] = macd.macd_signal()

    # Latest values
    current_price = close.iloc[-1]
    latest_rsi = df["RSI"].iloc[-1]
    latest_sma20 = df["SMA20"].iloc[-1]
    latest_sma50 = df["SMA50"].iloc[-1]
    latest_macd = df["MACD"].iloc[-1]
    latest_signal = df["MACD_SIGNAL"].iloc[-1]

    # Technical Score
    score = 50

    if latest_rsi > 50:
        score += 10

    if current_price > latest_sma20:
        score += 15

    if latest_sma20 > latest_sma50:
        score += 15

    if latest_macd > latest_signal:
        score += 10

    trend = "Bullish" if current_price > latest_sma20 else "Bearish"

    return {
        "symbol": symbol,
        "current_price": round(current_price, 2),
        "rsi": round(latest_rsi, 2),
        "sma20": round(latest_sma20, 2),
        "sma50": round(latest_sma50, 2),
        "macd": round(latest_macd, 2),
        "macd_signal": round(latest_signal, 2),
        "technical_score": score,
        "trend": trend
    }