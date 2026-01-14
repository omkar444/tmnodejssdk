import tm from "../../lib/tradermade.js"


async function main() {

    const data = await tm.getHistoricalExchangeRates(
        "2021-04-22",
        "EURUSD"              
    );
    console.log(data);
}

main().catch(console.error)