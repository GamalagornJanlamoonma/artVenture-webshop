const SOFTWARE_EDITIONS = [
  {
    id: 1,
    title: "Seerosenteich Edition",
    artist: "Gamalagorn Janlamoonma",
    category: "Impressionismus",
    version: "(Windows / macOS)",
    features: "4K-Skalierung, sanfte Wasserbewegung, ",
    price: "5,90 €",
    image: "images/Bild5.png",
    alt: "Impressionistisches digitales Artwork eines Seerosenteichs mit rosa Blüten und grünen Pflanzen"
  },
  {
    id: 2,
    title: "Blues Edition",
    artist: "Gamalagorn Janlamoonma",
    category: "Moderne",
    version: "(Windows / macOS)",
    features: "4K-Skalierung, animierte Lichter von den Häusern, Nacht- oder Tagmodus",
    price: "7,80 €",
    image: "images/Bild2.png",
    alt: "Moderne geometrische Stadtansicht in Türkis, Blau und Gelb"
  },
  {
    id: 3,
    title: "Winter Mist - Edition",
    artist: "Gamalagorn Janlamoonma",
    category: "Atmosphäre",
    version: "(Windows / macOS)",
    features: "4K-Skalierung, poppiger Kontrast",
    price: "6,90 €",
    image: "images/Bild6.png",
    alt: "Weiche, pastellfarbene Farbflächen wie sanfter Winternebel"
  },
  {
    id: 4,
    title: "Nächtliche Stille - Edition",
    artist: "Gamalagorn Janlamoonma",
    category: "Moderne",
    version: "(Windows / macOS)",
    features: "4K-Skalierung, Schnee-Partikel, Leuchteffekte für die Fenster",
    price: "6,90 €",
    image: "images/Bild4.png",
    alt: "Dunkelblauer Hintergrund mit feinen weißen Linien einer nächtlichen Häuserreihe"
  },
  {
    id: 5,
    title: "MEs - Edition",
    artist: "Gamalagorn Janlamoonma",
    category: "Illustration",
    version: "(Windows / macOS)",
    features: "4K-Skalierung, bewegende Illustration",
    price: "5,90 €",
    image: "images/Bild1.png",
    alt: "Wiederholendes illustratives Muster mit kleinen Figuren, Herzen und bunten Formen"
  },
  {
    id: 6,
    title: "Maroon - Edition",
    artist: "Gamalagorn Janlamoonma",
    category: "Illustration",
    version: "(Windows / macOS)",
    features: "4K-Skalierung, sanfter Wind-Shader",
    price: "6,90 €",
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
        <strong>Bestell-Simulation:</strong> <em>${title}</em> (${price}) wurde mit Einmallizenz vorgemerkt. 
        <a href="lizenz.html">Lizenzbedingungen ansehen</a>
      </div>
      <button class="btn btn-secondary" type="button" onclick="this.parentElement.hidden=true">Schließen</button>
    `;
    box.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function handleCookieChoice(choice) {
  localStorage.setItem("artventure_cookies", choice);
  const banner = document.getElementById("cookie-banner");
  if (banner) {
    banner.hidden = true;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const savedChoice = localStorage.getItem("artventure_cookies");
  const banner = document.getElementById("cookie-banner");
  if (banner && savedChoice) {
    banner.hidden = true;
  }
});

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