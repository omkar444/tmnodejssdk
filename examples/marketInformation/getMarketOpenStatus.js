import tm from "../../lib/tradermade.js"

async function main(){

    const data = await tm.getOpenMarketStatus();
    console.log(data);
};

main().catch(console.error)