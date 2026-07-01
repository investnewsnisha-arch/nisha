import axios from "axios";
import keys from "../config/apiKeys.js";

const BASE = "https://financialmodelingprep.com/api/v3";

export async function getQuote(symbol) {

    try {

        const url =
            `${BASE}/quote/${symbol}?apikey=${keys.fmp}`;

        const r = await axios.get(url);

        if (!r.data.length)
            return null;

        return r.data[0];

    } catch {

        return null;

    }

}

export async function getProfile(symbol){

    try{

        const r=await axios.get(
            `${BASE}/profile/${symbol}?apikey=${keys.fmp}`
        );

        return r.data[0];

    }catch{

        return null;

    }

}