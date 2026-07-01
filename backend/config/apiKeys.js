import dotenv from "dotenv";

dotenv.config();

export default {
    fmp: process.env.FMP_API_KEY,
    finnhub: process.env.FINNHUB_API_KEY,
    alpha: process.env.ALPHA_VANTAGE_API_KEY,
    sec: process.env.SEC_API_KEY
};