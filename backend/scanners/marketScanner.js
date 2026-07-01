import axios from "axios";
import fs from "fs";

import { rsi } from "../indicators/rsi.js";
import { ema } from "../indicators/ema.js";
import { macd } from "../indicators/macd.js";
import { obv } from "../indicators/obv.js";

const symbols = JSON.parse(
    fs.readFileSync("./data/universe.json", "utf8")
);

export async function scanMarket() {

    const output = [];

    for (const symbol of symbols) {

        try {

            const url =
                `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?range=3mo&interval=1d`;

            const r = await axios.get(url);

            const chart = r.data.chart.result[0];

            const quote = chart.indicators.quote[0];

            const close = chart.indicators.adjclose
                ? chart.indicators.adjclose[0].adjclose
                : quote.close;

            const volume = quote.volume;

            if (!close || close.length < 60)
                continue;

            const price = close.at(-1);
            const previous = close.at(-2);

            const change =
                ((price - previous) / previous) * 100;

            const ema20 = ema(close,20);
            const ema50 = ema(close,50);

            const rsi14 = rsi(close);

            const macdValue = macd(close);

            const obvValue = obv(close,volume);

            let ai = 0;

            if(price>ema20) ai+=20;
            if(price>ema50) ai+=20;
            if(rsi14>55) ai+=15;
            if(macdValue>0) ai+=20;
            if(change>2) ai+=15;
            if(obvValue>0) ai+=10;

            output.push({

                symbol,

                price,

                change,

                volume:volume.at(-1),

                ema20,

                ema50,

                rsi:rsi14,

                macd:macdValue,

                obv:obvValue,

                ai

            });

        } catch(e){

        }

    }

    output.sort((a,b)=>b.ai-a.ai);

    return output;

}