import yfinance as yf

def convert_to_crores(value):

    if value is None:
        return None

    return round(value / 10000000, 2)

def get_fundamental_analysis(symbol):

    stock = yf.Ticker(symbol)

    info = stock.info
    roe_percent= round(info.get("returnOnEquity")*100,2)
    pe_ratio=info.get("trailingPE")
    debt_to_equity= info.get("debtToEquity")

    market_cap_in_crores= convert_to_crores(info.get("marketCap"))

    revenue_growth_percent= round(info.get("revenueGrowth")*100,2)

    profit_margin_percent= round(info.get("profitMargins")*100,2)

    profitability_score = 50

    if roe_percent and roe_percent > 20:
        profitability_score += 20

    if profit_margin_percent and profit_margin_percent > 15:
        profitability_score += 20

    profitability_score = min(100, profitability_score)

    growth_score = 50

    if revenue_growth_percent and revenue_growth_percent > 0.1:
        growth_score += 30

    growth_score = min(100, growth_score)

    health_score = 50

    if debt_to_equity and debt_to_equity < 50:
        health_score += 30

    health_score = min(100, health_score)

    valuation_score = 50

    if pe_ratio and pe_ratio < 25:
        valuation_score += 30

    valuation_score = min(100, valuation_score)

    overall_score = round(
        (
            profitability_score +
            growth_score +
            health_score +
            valuation_score
        ) / 4
    )   
    return {

        "symbol": symbol,

        "company_name": info.get("longName"),

        "pe_ratio": info.get("trailingPE"),

        "pb_ratio": info.get("priceToBook"),

        "eps": info.get("trailingEps"),

        "roe_percent": round(info.get("returnOnEquity")*100,2),

        "debt_to_equity": info.get("debtToEquity"),

        "market_cap_in_crores": convert_to_crores(info.get("marketCap")),

        "revenue_growth_percent": round(info.get("revenueGrowth")*100,2),

        "profit_margin_percent": round(info.get("profitMargins")*100,2),

        "profitability_score": profitability_score,
        "growth_score": growth_score,
        "financial_health_score": health_score,
        "valuation_score": valuation_score,
        "overall_fundamental_score": overall_score
    }