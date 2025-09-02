async function fetchCoins() {
  try {
    const res = await fetch("https://api.binance.com/api/v3/ticker/24hr");
    const data = await res.json();

    // Filter hanya pasangan USDT
    const usdtPairs = data.filter(c => c.symbol.endsWith("USDT"));

    // Urutkan berdasarkan volume
    const sorted = usdtPairs.sort((a, b) => parseFloat(b.quoteVolume) - parseFloat(a.quoteVolume));

    // Ambil 40 coin teratas
    const topCoins = sorted.slice(0, 40);

    const container = document.getElementById("coin-list");
    container.innerHTML = "";

    topCoins.forEach(c => {
      const div = document.createElement("div");
      div.className = "coin-card";
      div.innerHTML = `<strong>${c.symbol}</strong><br>
                       Price: ${parseFloat(c.lastPrice).toFixed(4)}<br>
                       Volume: ${parseFloat(c.quoteVolume).toFixed(0)}`;
      container.appendChild(div);
    });
  } catch (err) {
    console.error(err);
    document.getElementById("coin-list").innerText = "Gagal memuat data.";
  }
}

fetchCoins();
