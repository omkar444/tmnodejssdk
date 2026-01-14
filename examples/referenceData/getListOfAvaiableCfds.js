import tm from "../../lib/tradermade.js"

async function main(){
    
    const data = await tm.getCfdList();
    console.log(data);
};

main().catch(console.error)