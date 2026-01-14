import TraderMade from "../src/index.js";

console.log("Test started");

const tm = new TraderMade();
tm.setRestApiKey(process.env.TRADERMADE_API_KEY || "F_rt91jDCXM6UwBKj75L");

(async () => {
    const data = await tm.getRestApiKey();
    console.log("API key:", data);
})();

(async () => {
    const data = await tm.getLiveCurrencyList();
    console.log("Currency list:", data);
})();

(async () => {
    const data = await tm.getLiveCurrencyList();
    console.log("Currency list:", data);
})();

(async () =>{
    const data = await tm.getStreamCurrencyList();
    console.log("Steaming Currency List", data)
})();

(async() => {
    const data = await tm.getCryptoList();
    console.log("Crypto List:",data)
})();

(async() => {
    const data = await tm.getHistoricalCurrencyList();
    console.log("Historical currencies list:",data)
})();

(async() => {
    const data = await tm.getCfdList();
    console.log("CFD list:",data);
})();

(async() => {
    const data = await tm.getLiveExchangeRates();
    console.log("Live exchange rates:",data)
})();

(async() => {
    const data = await tm.getHistoricalExchangeRates(
        "2021-04-22",
        "EURUSD"
    );
    console.log("Historical exchange rates:",data)
})();

(async()=>{
    const data = await tm.getHourlyHistoricalData(
        "2025-05-09-14:00",
        "GBPUSD"
    );
    console.log("Hourly Historical Data:",data);
})();

(async()=>{
    const data = await tm.getMinuteHistoricalData(
        "2019-10-10-13:24",
        "EURUSD"
    );
    console.log("Minute Historical Data:",data);
})();

(async() =>{
    const data = await tm.getHistoricalTickData(
        "GBPUSD",
        "2026-01-12 15:00",
        "2026-01-12 15:30"
    )
    console.log("Historical tick data:",data)
})();

(async() =>{
    const data = await tm.getHistoricalTickDataSample(
        "GBPUSD",
        "2026-01-12 15:00",
        "2026-01-12 15:30"
    );
    console.log("Historical Sample tick data:",data);
})();


(async()=>{
    const data = await tm.getTimeSeriesData(
        "EURUSD",
        "2026-01-08",
        "2026-01-10",
        "daily",
        "1",
        "records"
    )
    console.log("Here is your timeseriesData : ",data)
})();


(async()=>{
    const data = await tm.getOpenMarketStatus();
    console.log("Open Market Status:",data)
})();


(async()=>{
    const data = await tm.getMarketOpenTiming();
    console.log("Market Opening time data.",JSON.stringify(data,null,2));
})();


(async()=>{
    const data = await tm.getConvertCurrencyAmount(
        "EUR",
        "GBP",
        "1000"
    );
    console.log("Converted currency.",data)
})();


(async()=>{
    const data = await tm.getDataAsPandasDataFrame(
        "EURUSD",
        "2025-04-01",
        "2025-05-09",
        "records",
        "ohlc"
    );
    console.log("Your requested export data for Pandas DataFrame.",data)
})()