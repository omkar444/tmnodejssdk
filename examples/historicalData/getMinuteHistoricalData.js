import tm from "../../lib/tradermade.js"

async function main(){

    const data = await tm.getMinuteHistoricalData(
        "2019-10-10-13:24",
        "EURUSD"
    )
    console.log(data);
};

main().catch(console.error)