import express from "express";

const app = express();
app.use(express.static("./"));

let cache = {
  btc: "--",
  btc_24h: 0,
  xmr: "--",
  xmr_24h: 0,
  gold: "--",
  gold_24h: 0,
  link: "--",
  link_24h: 0,
  sol: "--",
  sol_24h: 0,
  near: "--",
  near_24h: 0,
  hype: "--",
  hype_24h: 0,
  time: 0
};

const CACHE_TTL = 60 * 1000;

app.get("/api/price", async (req, res) => {
  const now = Date.now();

  if (now - cache.time < CACHE_TTL) {
    return res.json(cache);
  }

  try {
    const r = await fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,monero,tether-gold,chainlink,solana,near,hyperliquid&vs_currencies=usd&include_24hr_change=true"
    );

    const data = await r.json();

    cache = {
      btc: data.bitcoin.usd,
      btc_24h: data.bitcoin.usd_24h_change?.toFixed(2) ?? 0,

      xmr: data.monero.usd,
      xmr_24h: data.monero.usd_24h_change?.toFixed(2) ?? 0,
      
      gold: data["tether-gold"].usd,
      gold_24h: data["tether-gold"].usd_24h_change?.toFixed(2) ?? 0,

      link: data.chainlink.usd,
      link_24h: data.chainlink.usd_24h_change?.toFixed(2) ?? 0,

      sol: data.solana.usd,
      sol_24h: data.solana.usd_24h_change?.toFixed(2) ?? 0,

      near: data.near.usd,
      near_24h: data.near.usd_24h_change?.toFixed(2) ?? 0,

      hype: data.hyperliquid.usd,
      hype_24h: data.hyperliquid.usd_24h_change?.toFixed(2) ?? 0,

      time: now
    };

    res.json(cache);

  } catch (e) {
    res.json(cache);
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("running on " + PORT);
});
