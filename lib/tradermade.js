import TraderMade from "../src/index.js";

const tm = new TraderMade();
tm.setRestApiKey(process.env.TRADERMADE_API_KEY || "F_rt91jDCXM6UwBKj75L");

export default tm;