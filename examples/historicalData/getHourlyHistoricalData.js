import tm from "../../lib/tradermade.js"

async function main(){

    const data = await tm.getHourlyHistoricalData(
        "2025-05-09-14:00",
        "GBPUSD"
    )
    console.log(data);
};

main().catch(console.error)