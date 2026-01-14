import tm from "../../lib/tradermade.js"

async function main(){

    const data = await tm.getLiveCurrencyList()
    console.log(data);
};

main().catch(console.error)