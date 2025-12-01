document.addEventListener("DOMContentLoaded", () => {
  // --- Elements / safe checks
  const body = document.body;
  const toggleBtn = document.getElementById("darkToggle"); // matches your HTML id
  const ctaBtn = document.getElementById("primaryCta");

  // --- Initialize theme: prefer saved, else default to dark
  const saved = localStorage.getItem("pj-theme");
  if (saved === "light") {
    body.classList.remove("dark");
    body.classList.add("light");
  } else {
    // default = dark
    body.classList.remove("light");
    body.classList.add("dark");
    localStorage.setItem("pj-theme", "dark");
  }

  // --- Toggle handler (if you want theme locked, remove this block)
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      if (body.classList.contains("dark")) {
        body.classList.replace("dark", "light");
        localStorage.setItem("pj-theme", "light");
      } else {
        body.classList.replace("light", "dark");
        localStorage.setItem("pj-theme", "dark");
      }
      // after theme switch, refresh charts colors
      updateChartColors();
    });
  }

  // --- Smooth scroll for CTA (safe)
if (ctaBtn) {
  ctaBtn.addEventListener("click", () => {
    const target = document.getElementById("dados");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

  // --- Utility: read computed color from document (returns hex/rgb string)
  function cssVar(name) {
    return getComputedStyle(body).getPropertyValue(name).trim() || null;
  }

  // --- Charts (create only if Chart exists and canvas present)
  let charts = {}; // store chart instances

  function createMiniChart() {
    const el = document.getElementById("miniChart");
    if (!el || typeof Chart === "undefined") return;
    const ctx = el.getContext("2d");
    charts.mini = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: ["Participação Eleitoral", "Participação Ativa"],
        datasets: [{
          data: [62, 38],
          backgroundColor: [cssVar("--mint") || "#8ee0c7", cssVar("--indigo") || "#2b3a8c"],
          borderWidth: 0
        }]
      },
      options: {
        plugins: { legend: { display: false } },
        cutout: "65%",
        responsive: true,
        maintainAspectRatio: false
      }
    });
  }

  function createPositiveChart() {
    const el = document.getElementById("chartPositivo");
    if (!el || typeof Chart === "undefined") return;
    const ctx = el.getContext("2d");
    charts.pos = new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Intenção de voto", "Projetos comunitários", "Confiança cívica"],
        datasets: [{
          label: "Aumento (%)",
          data: [23, 18, 21],
          backgroundColor: cssVar("--mint") || "#8ee0c7"
        }]
      },
      options: {
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, max: 40, ticks: { color: cssVar("--text") || "#fff" } },
          x: { ticks: { color: cssVar("--text") || "#fff" } }
        },
        responsive: true,
        maintainAspectRatio: false
      }
    });
  }

function createUnicefChart() {
    const el = document.getElementById("unicefChart");
    if (!el || typeof Chart === "undefined") return;

    const ctx = el.getContext("2d");

    charts.unicef = new Chart(ctx, {
        type: "line",
        data: {
            labels: [
                      "Colômbia","Brasil","Romênia","Itália","França","Chipre","Espanha",
                      "Suécia","Dinamarca","Lituânia","Polônia","Malta","Bulgária",
                      "Noruega","Eslovênia","Letônia","Eslováquia","Estônia",
                      "Croácia","Países Baixos","Sérvia"
            ],
            datasets: [
                {
                    label: "Garotos",
                    data: [53.5, 52.4, 51.2, 50.8, 51.5, 50.9, 50.1, 49.8, 49.6, 50.2, 
                          48.9, 51.3, 49.1, 50.0, 49.4, 49.7, 48.9, 48.4, 47.9, 46.8, 47.5],
                    borderColor: "#1f77b4",
                    backgroundColor: "#1f77b4",
                    borderWidth: 3,
                    tension: 0.35,
                    fill: false,
                    pointRadius: 3,
                    pointHoverRadius: 7,
                    pointBackgroundColor: "#1f77b4",
                    pointBorderColor: "#1f77b4"
},
{
                    label: "Garotas",
                    data: [52.1, 51.7, 50.8, 49.9, 49.7, 49.5, 49.1, 48.7, 49.2, 48.9,
                           48.3, 48.0, 47.6, 47.2, 46.9, 46.1, 45.8, 45.1, 44.9, 44.5, 44.0],
                    borderColor: "#ff7f0e",
                    backgroundColor: "#ff7f0e",
                    borderWidth: 3,
                    tension: 0.35,
                    fill: false,
                    pointRadius: 3,
                    pointHoverRadius: 7,
                    pointBackgroundColor: "#ff7f0e",
                    pointBorderColor: "#ff7f0e"
}
            ]
        },
        options: {
            plugins: {
                legend: {
                    position: "top",
                    labels: {
                        color: cssVar("--text") || "#fff",
                        usePointStyle: true,
                        pointStyle: "circle"
                    }
                },
                tooltip: {
                    enabled: true,
                    backgroundColor: "rgba(0,0,0,0.7)",
                    titleColor: "#fff",
                    bodyColor: "#fff",
                    padding: 10,
                    cornerRadius: 6,
                    callbacks: {
                        label: function(ctx) {
                            return `${ctx.dataset.label}: ${ctx.formattedValue}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 44,
                    max: 56,
                    ticks: { color: cssVar("--text") || "#fff" },
                    grid: { color: "rgba(180,180,180,0.2)" }
                },
                x: {
                    ticks: {
                        color: cssVar("--text") || "#fff",
                        maxRotation: 55,
                        minRotation: 55,
                        autoSkip: false
                    },
                    grid: { display: false }
                }
            },
            responsive: true,
            maintainAspectRatio: false
        }
    });
}


  // create charts
  createMiniChart();
  createPositiveChart();
  createUnicefChart();

  // --- Update chart colors when theme changes
  function updateChartColors() {
    const textColor = cssVar("--text") || "#fff";
    const indigo = cssVar("--indigo") || "#2b3a8c";
    const mint = cssVar("--mint") || "#8ee0c7";

    Object.values(charts).forEach(chart => {
      if (!chart) return;
      // update dataset colors
      chart.data.datasets.forEach(ds => {
        if (ds.label && ds.label.toLowerCase().includes("eleitoral")) {
          ds.borderColor = indigo;
          ds.backgroundColor = indigo + "22";
        } else if (ds.label && ds.label.toLowerCase().includes("ativa")) {
          ds.borderColor = mint;
          ds.backgroundColor = mint + "22";
        } else {
          // fallback: alternate
          ds.backgroundColor = ds.backgroundColor || mint;
        }
      });

      // update scales & legend label colors
      if (chart.options.scales) {
        Object.keys(chart.options.scales).forEach(axis => {
          if (chart.options.scales[axis].ticks) {
            chart.options.scales[axis].ticks.color = textColor;
          }
        });
      }
      if (chart.options.plugins && chart.options.plugins.legend && chart.options.plugins.legend.labels) {
        chart.options.plugins.legend.labels.color = textColor;
      }

      chart.update();
    });
  }

  // ensure initial chart colors reflect initial theme
  updateChartColors();

});
