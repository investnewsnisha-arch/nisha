import axios from "axios";

const SYMBOLS = [
  "AAPL",
  "MSFT",
  "NVDA",
  "AMD",
  "META",
  "AMZN",
  "GOOGL",
  "TSLA",
  "PLTR",
  "AVGO"
];

export async function getMarket() {

  const list = [];

  for (const symbol of SYMBOLS) {

    try {

      const url =
        `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}`;

      const r = await axios.get(url);

      const meta = r.data.chart.result[0].meta;

      list.push({

        symbol,

        price: meta.regularMarketPrice,

        previousClose: meta.previousClose,

        volume: meta.regularMarketVolume

      });

    } catch (e) {

      console.log(symbol, "failed");

    }

  }

  return list;

}