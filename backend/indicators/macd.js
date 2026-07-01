import { ema } from "./ema.js";

export function macd(values) {

    return Number((ema(values,12)-ema(values,26)).toFixed(2));

}