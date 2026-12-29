const BATCH = 12;
const CAT_LABEL = {
  fidgets: "Fidgets",
  toys: "Toys",
  kitchen: "Kitchen",
  travel: "Travel",
  bathgarden: "Bath & Garden",
  tools: "Tools"
};

function esc(s) {
  return String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function cardHTML(m) {
  return `<article class="card">
    <div class="card-head">
      <h2>${esc(m.name)}</h2>
    </div>
    <div class="shots">
      <img src="../images/library/${esc(m.img)}" alt="${esc(m.name)}" width="900" height="675" loading="lazy" decoding="async">
    </div>
    <div class="body">
      <p class="desc">${esc(m.desc)}</p>
      <p class="meta"><span class="price">${esc(m.price)}</span><span class="size">${esc(m.size)}</span></p>
    </div>
  </article>`;
}

(function () {
  const grid = document.getElementById("grid");
  if (!grid) return;
  const cat = grid.dataset.category;
  const label = CAT_LABEL[cat] || cat;
  const countEl = document.getElementById("count");
  const more = document.getElementById("more");
  let items = [];
  let shown = 0;

  function renderNext() {
    const next = items.slice(shown, shown + BATCH);
    grid.insertAdjacentHTML("beforeend", next.map(cardHTML).join(""));
    shown += next.length;
    countEl.textContent = items.length
      ? `Showing ${shown} of ${items.length} ${label.toLowerCase()} models.`
      : "No models found.";
    if (shown >= items.length) {
      more.hidden = true;
    } else {
      more.hidden = false;
      more.textContent = `Show ${Math.min(BATCH, items.length - shown)} more`;
    }
  }

  fetch(`data/${cat}.json`)
    .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
    .then(data => { items = data; renderNext(); })
    .catch(() => {
      countEl.textContent = "Could not load models. Reload the page.";
      more.hidden = true;
    });

  more.addEventListener("click", renderNext);
})();
