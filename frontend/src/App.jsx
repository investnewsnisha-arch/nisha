import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {

    const [stocks, setStocks] = useState([]);

    async function load() {

        try {

            const r = await axios.get("http://localhost:5000/api/market");

            setStocks(r.data);

        } catch (e) {

            console.log(e);

        }

    }

    useEffect(() => {

        load();

        const t = setInterval(load, 30000);

        return () => clearInterval(t);

    }, []);

    return (

        <div style={{
            background: "#101418",
            color: "white",
            minHeight: "100vh",
            padding: 30,
            fontFamily: "Arial"
        }}>

            <h1>Market Analyzer Pro</h1>

            <table width="100%" cellPadding="8">

                <thead>

                <tr>

                    <th align="left">Ticker</th>
                    <th>Price</th>
                    <th>%</th>
                    <th>AI</th>

                </tr>

                </thead>

                <tbody>

                {

                    stocks.map(stock =>

                        <tr key={stock.symbol}>

                            <td>{stock.symbol}</td>

                            <td>{stock.price?.toFixed(2)}</td>

                            <td>{stock.change?.toFixed(2)}%</td>

                            <td>{stock.ai}</td>

                        </tr>

                    )

                }

                </tbody>

            </table>

        </div>

    );

}