import yfinance as yf

def get_market_data(symbol):

    stock = yf.Ticker(symbol)

    info = stock.info

    return {
        "symbol": symbol,
        "name": info.get("longName"),
        "sector": info.get("sector"),
        "industry": info.get("industry"),
        "price": info.get("currentPrice"),
        "market_cap": info.get("marketCap"),
        "volume": info.get("volume"),
        "currency": info.get("currency")
    }
