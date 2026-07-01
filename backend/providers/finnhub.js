import axios from "axios";
import keys from "../config/apiKeys.js";

export async function getNews(symbol){

    try{

        const today=new Date();

        const from=new Date(today);

        from.setDate(today.getDate()-3);

        const f=from.toISOString().substring(0,10);

        const t=today.toISOString().substring(0,10);

        const url=
`https://finnhub.io/api/v1/company-news?symbol=${symbol}&from=${f}&to=${t}&token=${keys.finnhub}`;

        const r=await axios.get(url);

        return r.data;

    }catch{

        return [];

    }

}