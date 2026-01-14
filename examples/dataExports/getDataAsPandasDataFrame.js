import tm from "../../lib/tradermade.js"

async function main(){

    const data = await tm.getDataAsPandasDataFrame(
        "EURUSD",
        "2025-04-01",
        "2025-05-09",
        "index",
        "close"
    )
    console.log(data);
};

main().catch(console.error);