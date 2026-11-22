document.addEventListener("DOMContentLoaded", () => {
  const statusEl = document.getElementById("cache-status");
  const loadTimeEl = document.getElementById("load-time");
  const assetCountEl = document.getElementById("asset-count");
  const testBtn = document.getElementById("btn-test-cache");

  // Mede o tempo de carregamento e número de recursos via Performance API
  window.addEventListener("load", () => {
    setTimeout(() => {
      const navEntries = performance.getEntriesByType("navigation");
      if (navEntries.length > 0) {
        const duration = Math.round(navEntries[0].responseEnd - navEntries[0].startTime);
        loadTimeEl.textContent = `${duration} ms`;
      }
      const resources = performance.getEntriesByType("resource");
      assetCountEl.textContent = `${resources.length} ficheiros`;
    }, 50);
  });

  // Consulta o servidor para ler o cabeçalho X-Cache-Status enviado pelo NGINX Cache
  async function checkCacheHeader() {
    statusEl.textContent = "A testar...";
    statusEl.className = "stat-value";

    try {
      const start = performance.now();
      const response = await fetch(window.location.href, { method: "HEAD" });
      const elapsed = (performance.now() - start).toFixed(1);

      const cacheHeader = response.headers.get("X-Cache-Status") || "ATIVO (Sem header explícito)";
      statusEl.textContent = `${cacheHeader} (${elapsed} ms)`;

      if (cacheHeader.toUpperCase().includes("HIT")) {
        statusEl.classList.add("hit");
      } else {
        statusEl.classList.add("miss");
      }
    } catch (err) {
      statusEl.textContent = "Erro de ligação";
      statusEl.classList.add("miss");
    }
  }

  checkCacheHeader();
  testBtn.addEventListener("click", checkCacheHeader);
});
