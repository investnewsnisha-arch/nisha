import express from "express";
import cors from "cors";

import { scanMarket } from "./scanners/marketScanner.js";

const app = express();

app.use(cors());

const PORT = 5000;

let market = [];

async function refresh(){

    console.log("Scanning market...");

    market = await scanMarket();

    console.log("Found",market.length,"stocks");

}

refresh();

setInterval(refresh,300000);

app.get("/api/market",(req,res)=>{

    res.json(market);

});

app.listen(PORT,()=>{

    console.log("Backend running on port",PORT);

});