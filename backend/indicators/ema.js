export function ema(values, period) {

    if (values.length < period)
        return 0;

    const k = 2 / (period + 1);

    let ema = values[0];

    for (let i = 1; i < values.length; i++) {

        ema = values[i] * k + ema * (1 - k);

    }

    return Number(ema.toFixed(2));

}