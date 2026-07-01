import yfinance as yf


def get_performance(symbol):

    stock = yf.Ticker(symbol)
    info = stock.info

    revenue_growth = info.get("revenueGrowth")
    earnings_growth = info.get("earningsGrowth")
    dividend_yield = info.get("dividendYield")
    payout_ratio = info.get("payoutRatio")
    profit_margin = info.get("profitMargins")
    operating_margin = info.get("operatingMargins")
    roe = info.get("returnOnEquity")

    score = 50

    # Revenue Growth
    if revenue_growth is not None:
        revenue_growth *= 100

        if revenue_growth > 15:
            score += 12
        elif revenue_growth > 8:
            score += 8
        elif revenue_growth > 0:
            score += 4
        else:
            score -= 10

    # Earnings Growth
    if earnings_growth is not None:
        earnings_growth *= 100

        if earnings_growth > 15:
            score += 15
        elif earnings_growth > 8:
            score += 10
        elif earnings_growth > 0:
            score += 5
        else:
            score -= 12

    # Profit Margin
    if profit_margin is not None:
        profit_margin *= 100

        if profit_margin > 20:
            score += 10
        elif profit_margin > 10:
            score += 5
        else:
            score -= 5

    # Operating Margin
    if operating_margin is not None:
        operating_margin *= 100

        if operating_margin > 20:
            score += 8
        elif operating_margin > 10:
            score += 4

    # Dividend
    if dividend_yield is not None:

    # Convert to percentage only if Yahoo returns decimal
        if dividend_yield < 1:
            dividend_yield *= 100

        has_dividend = dividend_yield > 0

        if dividend_yield >= 1:
            score += 5

    else:
        dividend_yield = 0
        has_dividend = False

    # Return on Equity (ROE)
    if roe is not None:
        roe *= 100

        if roe > 25:
            score += 10
        elif roe > 15:
            score += 6
        elif roe > 10:
            score += 3
        else:
            score -= 3

    score=max(0,min(score,100))
    return {
        "symbol": symbol,
        "revenue_growth": round(revenue_growth, 2) if revenue_growth is not None else None,
        "earnings_growth": round(earnings_growth, 2) if earnings_growth is not None else None,
        "profit_margin": round(profit_margin, 2) if profit_margin is not None else None,
        "operating_margin": round(operating_margin, 2) if operating_margin is not None else None,
        "dividend_yield": round(dividend_yield, 2) if dividend_yield is not None else 0,
        "has_dividend": has_dividend,
        "roe": round(roe, 2) if roe is not None else None,
        "performance_score": score
    }