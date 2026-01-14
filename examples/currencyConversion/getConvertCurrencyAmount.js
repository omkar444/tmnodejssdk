import tm from "../../lib/tradermade.js"

async function main(){

    const data = await tm.getConvertCurrencyAmount(
        "EUR",
        "GBP",
        "1000"
    )
    console.log(data);
};

main().catch(console.error)