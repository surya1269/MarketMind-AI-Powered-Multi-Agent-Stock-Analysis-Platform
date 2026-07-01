def get_recommendation(
    technical_score,
    fundamental_score,
    performance,
    risk_score
):

    # Hard Safety Filters

    if fundamental_score < 40:
        return {
            "recommendation": "STRONG AVOID",
            "confidence": 95,
            "reason": "Poor fundamentals"
        }

    if risk_score < 40:
        return {
            "recommendation": "STRONG AVOID",
            "confidence": 95,
            "reason": "High risk profile"
        }

    # Weighted Score

    final_score = (
        technical_score * 0.20 +
        fundamental_score * 0.35 +
        performance * 0.25 +
        risk_score * 0.20
    )

    if final_score >= 90:
        recommendation = "STRONG BUY"

    elif final_score >= 80:
        recommendation = "BUY"

    elif final_score >= 65:
        recommendation = "HOLD"

    elif final_score >= 50:
        recommendation = "SELL"

    elif final_score >= 35:
        recommendation = "AVOID"

    else:
        recommendation = "STRONG AVOID"

    confidence = round(final_score)

    return {
        "recommendation": recommendation,
        "confidence": confidence,
        "technical_score": technical_score,
        "fundamental_score": fundamental_score,
        "performance_score": performance,
        "risk_score": risk_score
    }