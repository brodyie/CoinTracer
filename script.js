// wait for everything to load then hide the preloader
window.addEventListener("load", function() {
  setTimeout(function() {
    document.getElementById("preloader").style.display = "none";
    document.getElementById("app").classList.remove("hidden");
  }, 2000);
});

// price update every 5 seconds
var price = 52000;
var high = 53200;
var low = 51100;

setInterval(function() {

  var change = (Math.random() - 0.5) * 400;
  price = price + change;

  if (price > high) {
    high = price;
  }
  if (price < low) {
    low = price;
  }

  document.getElementById("mainPrice").innerText = "$" + Math.round(price).toLocaleString();
  document.getElementById("dayHigh").innerText = "$" + Math.round(high).toLocaleString();
  document.getElementById("dayLow").innerText = "$" + Math.round(low).toLocaleString();

  var pct = (Math.random() * 2.5).toFixed(2);
  var changeEl = document.getElementById("priceChange");

  if (change > 0) {
    changeEl.innerText = "+" + pct + "% Today";
    changeEl.className = "green";
    showAlert("BTC moving up 📈");
  } else {
    changeEl.innerText = "-" + pct + "% Today";
    changeEl.className = "red";
    showAlert("BTC dropping 📉");
  }

}, 5000);

// alert popup function
function showAlert(msg) {
  var popup = document.getElementById("alertPopup");
  document.getElementById("alertText").innerText = msg;
  popup.style.display = "block";

  setTimeout(function() {
    popup.style.display = "none";
  }, 3000);
}

// line chart
new Chart(document.getElementById("priceChart"), {
  type: "line",
  data: {
    labels: ["6AM", "7AM", "8AM", "9AM", "10AM", "11AM", "12PM", "1PM", "2PM", "3PM", "4PM", "Now"],
    datasets: [{
      label: "BTC Price",
      data: [48800, 49400, 50100, 49700, 51200, 50800, 52000, 51500, 52800, 52200, 53000, 52000],
      borderColor: "#10b981",
      backgroundColor: "rgba(16, 185, 129, 0.08)",
      tension: 0.4,
      fill: true,
      pointRadius: 0
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: {
        ticks: { color: "#475569" },
        grid: { color: "rgba(255,255,255,0.05)" }
      },
      y: {
        ticks: { color: "#475569" },
        grid: { color: "rgba(255,255,255,0.05)" }
      }
    }
  }
});

// pie chart
new Chart(document.getElementById("pieChart"), {
  type: "pie",
  data: {
    labels: ["BTC", "ETH", "SOL", "ADA", "Other"],
    datasets: [{
      data: [48, 24, 14, 8, 6],
      backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"],
      borderWidth: 0
    }]
  },
  options: {
    plugins: {
      legend: {
        position: "bottom",
        labels: { color: "#64748b" }
      }
    }
  }
});

// bar chart
new Chart(document.getElementById("barChart"), {
  type: "bar",
  data: {
    labels: ["BTC", "ETH", "SOL", "ADA", "BNB"],
    datasets: [{
      label: "Volume",
      data: [38, 19, 8, 3, 5],
      backgroundColor: "#3b82f6"
    }]
  },
  options: {
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: {
        ticks: { color: "#475569" },
        grid: { display: false }
      },
      y: {
        ticks: { color: "#475569" },
        grid: { color: "rgba(255,255,255,0.05)" }
      }
    }
  }
});

// build the coin cards
var coins = [
  { name: "Ethereum",  sym: "ETH",  price: 3100,  change: "+1.8%", mcap: "$373B", color: "#10b981" },
  { name: "Solana",    sym: "SOL",  price: 140,   change: "-0.4%", mcap: "$62B",  color: "#f59e0b" },
  { name: "Cardano",   sym: "ADA",  price: 0.45,  change: "+3.1%", mcap: "$16B",  color: "#3b82f6" },
  { name: "Avalanche", sym: "AVAX", price: 38,    change: "-2.2%", mcap: "$15B",  color: "#ef4444" },
  { name: "BNB",       sym: "BNB",  price: 412,   change: "+0.9%", mcap: "$61B",  color: "#8b5cf6" },
  { name: "Polkadot",  sym: "DOT",  price: 8.74,  change: "-1.1%", mcap: "$11B",  color: "#06b6d4" }
];

var grid = document.getElementById("cryptoGrid");

coins.forEach(function(coin) {

  var isUp = coin.change.includes("+");

  var priceText;
  if (coin.price < 1) {
    priceText = "$" + coin.price;
  } else {
    priceText = "$" + coin.price.toLocaleString();
  }

  var card = document.createElement("div");
  card.className = "coin-card";

  card.innerHTML =
    '<div class="coin-card-top">' +
      '<div class="coin-circle" style="color:' + coin.color + '">' + coin.sym.charAt(0) + '</div>' +
      '<span class="coin-sym">' + coin.sym + '</span>' +
    '</div>' +
    '<h4>' + coin.name + '</h4>' +
    '<p class="coin-price">' + priceText + '</p>' +
    '<span class="coin-badge ' + (isUp ? "badge-green" : "badge-red") + '">' + coin.change + '</span>' +
    '<p class="coin-mktcap">Mkt Cap: ' + coin.mcap + '</p>';

  grid.appendChild(card);
});