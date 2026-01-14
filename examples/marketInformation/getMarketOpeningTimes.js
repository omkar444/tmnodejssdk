import tm from "../../lib/tradermade.js"

async function main(){

    const data = await tm.getMarketOpenTiming();
    console.log(JSON.stringify(data,null,2));
};

main().catch(console.error)