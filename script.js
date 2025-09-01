const API_URL = "https://corsproxy.io/?https://api.binance.com/api/v3/ticker/24hr";

async function fetchData(symbol) {
    try {
        let url = API_URL;
        if (symbol && symbol !== "") {
            url += `?symbol=${symbol.toUpperCase()}`;
        }

        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (Array.isArray(data)) {
            return data;
        }
        return [data];

    } catch (err) {
        console.error("Error fetching data:", err);
        return [];
    }
}

function startScan() {
    const symbol = document.querySelector("#search").value.trim();
    fetchData(symbol).then(data => {
        const historyDiv = document.querySelector("#history");
        if (data.length === 0) {
            historyDiv.innerHTML = "<span style='color:red'>Error fetching data</span>";
            return;
        }

        let output = "<ul>";
        data.forEach(item => {
            output += `<li><b>${item.symbol}</b> | Price: ${item.lastPrice} | Volume: ${item.volume}</li>`;
        });
        output += "</ul>";

        historyDiv.innerHTML = output;
    });
}

document.querySelector("#startBtn").addEventListener("click", startScan);
