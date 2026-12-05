const SOFTWARE_EDITIONS = [
  {
    id: 1,
    title: "ARTventure. Engine – Seerosenteich Edition",
    artist: "Gamalagorn Janlamoonma",
    category: "Impressionismus",
    version: "v2.4 (Windows / macOS)",
    features: "4K-Parallax-Engine, Tageslicht-Farbverlauf & sanfte Wasserbewegung",
    price: "6,50 €",
    image: "images/Bild5.png",
    alt: "Impressionistisches digitales Artwork eines Seerosenteichs mit rosa Blüten und grünen Pflanzen"
  },
  {
    id: 2,
    title: "ARTventure. Engine – Blues Architecture",
    artist: "Gamalagorn Janlamoonma",
    category: "Moderne",
    version: "v2.4 (Windows / macOS)",
    features: "Multi-Monitor-Layout, Night-Shift-Kontrast & geometrische Lichtakzente",
    price: "7,80 €",
    image: "images/Bild2.png",
    alt: "Moderne geometrische Stadtansicht in Türkis, Blau und Gelb"
  },
  {
    id: 3,
    title: "ARTventure. Engine – Winter Mist",
    artist: "Gamalagorn Janlamoonma",
    category: "Atmosphäre",
    version: "v2.4 (Windows / macOS)",
    features: "Ruhiger Fokus-Modus, sanfte Nebel-Animation & Akku-Sparprofil",
    price: "6,90 €",
    image: "images/Bild6.png",
    alt: "Weiche, pastellfarbene Farbflächen wie sanfter Winternebel"
  },
  {
    id: 4,
    title: "ARTventure. Engine – Nächtliche Stille",
    artist: "Gamalagorn Janlamoonma",
    category: "Moderne",
    version: "v2.4 (Windows / macOS)",
    features: "OLED-Dark-Mode-Optimierung, Sternenlicht-Partikel & Timer-Wechsel",
    price: "6,20 €",
    image: "images/Bild4.png",
    alt: "Dunkelblauer Hintergrund mit feinen weißen Linien einer nächtlichen Häuserreihe"
  },
  {
    id: 5,
    title: "ARTventure. Engine – MEs Pop-Pattern",
    artist: "Gamalagorn Janlamoonma",
    category: "Illustration",
    version: "v2.4 (Windows / macOS)",
    features: "Interaktiver Maus-Parallax-Effekt & dynamische Muster-Skalierung",
    price: "5,90 €",
    image: "images/Bild1.png",
    alt: "Wiederholendes illustratives Muster mit kleinen Figuren, Herzen und bunten Formen"
  },
  {
    id: 6,
    title: "ARTventure. Engine – Maroon Trees",
    artist: "Gamalagorn Janlamoonma",
    category: "Illustration",
    version: "v2.4 (Windows / macOS)",
    features: "Kontraststarker Abend-Modus & sanfter Wind-Shader",
    price: "6,40 €",
    image: "images/Bild3.png",
    alt: "Dunkelroter Hintergrund mit weißen Konturen herzförmiger Baumkronen"
  }
];

function renderCatalog(filter = "Alle") {
  const grid = document.getElementById("catalog-grid");
  if (!grid) return;

  const filtered = filter === "Alle"
    ? SOFTWARE_EDITIONS
    : SOFTWARE_EDITIONS.filter(item => item.category === filter);

  grid.innerHTML = filtered.map(item => `
    <article class="card">
      <img src="${item.image}" alt="${item.alt}" loading="lazy">
      <div class="card-body">
        <span class="card-tag">${item.category} • ${item.version}</span>
        <h3>${item.title}</h3>
        <p>${item.features}</p>
        <p><small>Künstler: ${item.artist} (100 % handgezeichnetes Original-Asset)</small></p>
        <div class="card-footer">
          <span class="price">${item.price}</span>
          <button class="btn btn-primary" type="button" onclick="mockPurchase('${item.title}', '${item.price}')">
            Lizenz erwerben
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function mockPurchase(title, price) {
  const box = document.getElementById("cart-feedback");
  if (box) {
    box.hidden = false;
    box.innerHTML = `
      <div>
        <strong>Bestell-Simulation (Mock):</strong> <em>${title}</em> (${price}) wurde mit Einmal-Nutzungslizenz vorgemerkt. 
        <a href="lizenz.html">Lizenzbedingungen ansehen</a>
      </div>
      <button class="btn btn-secondary" type="button" onclick="this.parentElement.hidden=true">Schließen</button>
    `;
    box.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

// Synthetischer UI-Sound (Web Audio API – eigene Code-Erzeugung, keine fremden Urheberrechte)
function playPreviewTone() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  const ctx = new AudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(528, ctx.currentTime);
  gain.gain.setValueAtTime(0.08, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.6);

  const info = document.getElementById("audio-status");
  if (info) info.textContent = "Ambient-Startton der ARTventure. Wallpaper-Engine abgespielt (528 Hz Sinus-Synthese).";
}

document.addEventListener("DOMContentLoaded", () => {
  renderCatalog("Alle");

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderCatalog(btn.dataset.category);
    });
  });
});