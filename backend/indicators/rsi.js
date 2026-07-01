export function rsi(closes, period = 14) {

    if (closes.length < period + 1)
        return 50;

    let gains = 0;
    let losses = 0;

    for (let i = closes.length - period; i < closes.length; i++) {

        const diff = closes[i] - closes[i - 1];

        if (diff > 0)
            gains += diff;
        else
            losses -= diff;

    }

    if (losses === 0)
        return 100;

    const rs = gains / losses;

    return Number((100 - (100 / (1 + rs))).toFixed(2));

}