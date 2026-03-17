const COLLECTIONS = [
  {
    id: "wave",
    name: "Coleção Wave",
    desc: "Uma reverência ao espaço loja que abraçou e expõe a coleção Wave em Copacabana.",
    cover: "img/coleçao%20wave.png",
    badge: "Autorais",
    tags: ["Design orgânico", "Copacabana", "Premium"],
    products: [
      {
        id: "wave-anel",
        name: "Anel Wave",
        desc: "Linhas fluidas com acabamento premium",
        price: 4200,
        image: "img/anel%20bamboo.jpeg"
      },
      {
        id: "wave-pulseira",
        name: "Pulseira Wave",
        desc: "Minimalista e sofisticada",
        price: 5200,
        image: "img/pulseira-remo.jpg"
      }
    ]
  },
  {
    id: "fossil",
    name: "Coleção Fóssil",
    desc: "Peças que evocam o tempo, a memória e a arqueologia urbana.",
    cover: "img/coleçao%20fossil.png",
    badge: "Limitada",
    tags: ["Edição limitada", "Arqueologia urbana", "Alta joalheria"],
    products: [
      {
        id: "fossil-anel",
        name: "Anel Fossil",
        desc: "Ouro 18k com diamantes",
        price: 6300,
        image: "img/anel-fossil.jpg"
      },
      {
        id: "fossil-colar",
        name: "Colar Fossil",
        desc: "Textura e presença marcante",
        price: 7800,
        image: "img/colar%20prancha.jpg"
      }
    ]
  },
  {
    id: "nativa",
    name: "Coleção Nativa",
    desc: "Design sofisticado com diamantes e metais nobres.",
    cover: "img/coleçao%20nativa.png",
    badge: "Luxo",
    tags: ["Diamantes", "Ouro 18k", "Exclusivo"],
    products: [
      {
        id: "nativa-brinco",
        name: "Brinco Nativa",
        desc: "Brilho intenso com acabamento fino",
        price: 3600,
        image: "img/brinco-remo.jpg"
      },
      {
        id: "nativa-anel",
        name: "Anel Nativa",
        desc: "Imponente e atemporal",
        price: 8900,
        image: "img/anel%20duo%202.png"
      }
    ]
  }
];

function moneyBR(value){
  return value.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
}

function renderCollections(list){
  const grid = document.getElementById("collectionsGrid");
  if(!grid) return;

  if(list.length === 0){
    grid.innerHTML = `
      <div style="background:#fff;border:1px solid rgba(0,0,0,.06);border-radius:18px;padding:1.5rem;text-align:center;color:#666;">
        Nenhuma coleção encontrada.
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map(c => `
    <article class="collection-card">
      <div class="collection-cover" style="background-image:url('${c.cover}')">
        <span class="collection-badge">${c.badge}</span>
      </div>

      <div class="collection-body">
        <div class="collection-title">${c.name}</div>
        <div class="collection-desc">${c.desc}</div>

        <div class="collection-footer">
          <button class="btn-outline" type="button" data-open="${c.id}">
            <i class="fas fa-eye"></i> Ver coleção
          </button>

          <button class="btn-primary" type="button" data-open="${c.id}">
            <i class="fas fa-gem"></i> Explorar
          </button>
        </div>
      </div>
    </article>
  `).join("");

  document.querySelectorAll("[data-open]").forEach(btn => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-open")));
  });
}

function getFilteredCollections(){
  const search = document.getElementById("searchCollection")?.value.trim().toLowerCase() || "";
  const sort = document.getElementById("sortCollections")?.value || "featured";

  let list = [...COLLECTIONS];

  if(search){
    list = list.filter(c =>
      c.name.toLowerCase().includes(search) ||
      c.desc.toLowerCase().includes(search)
    );
  }

  if(sort === "name-asc"){
    list.sort((a,b)=>a.name.localeCompare(b.name));
  }

  return list;
}

/* MODAL */
function openModal(collectionId){
  const modal = document.getElementById("collectionModal");
  const c = COLLECTIONS.find(x => x.id === collectionId);
  if(!modal || !c) return;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");

  document.getElementById("modalCover").style.backgroundImage = `url('${c.cover}')`;
  document.getElementById("modalTitle").textContent = c.name;
  document.getElementById("modalDesc").textContent = c.desc;

  const tagsEl = document.getElementById("modalTags");
  tagsEl.innerHTML = (c.tags || []).map(t => `<span><i class="fas fa-star"></i> ${t}</span>`).join("");

  const productsEl = document.getElementById("modalProducts");
  productsEl.innerHTML = c.products.map(p => `
    <article class="modal-product">
      <img src="${p.image}" alt="${p.name}">
      <div class="p-body">
        <div class="p-title">${p.name}</div>
        <div class="p-desc">${p.desc}</div>
        <div class="p-price">${moneyBR(p.price)}</div>

        <div class="p-actions">
          <button class="btn-outline" type="button" data-view="${p.id}">
            <i class="fas fa-eye"></i> Ver
          </button>

          <button
            class="btn-primary"
            type="button"
            data-add-to-cart
            data-id="${p.id}"
            data-name="${p.name}"
            data-price="${p.price}"
            data-image="${p.image}">
            <i class="fas fa-shopping-bag"></i> Comprar
          </button>
        </div>
      </div>
    </article>
  `).join("");

  // detalhes simples
  document.querySelectorAll("[data-view]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-view");
      const prod = c.products.find(x => x.id === id);
      if(!prod) return;
      alert(`${prod.name}\n\n${prod.desc}\n\nPreço: ${moneyBR(prod.price)}`);
    });
  });

  // importante: rebind do add-to-cart (por render dinâmico)
  if (typeof bindAddToCartButtons === "function") {
    bindAddToCartButtons();
  }
}

function closeModal(){
  const modal = document.getElementById("collectionModal");
  if(!modal) return;

  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

function initModalClose(){
  document.querySelectorAll("[data-close-modal]").forEach(el => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (e) => {
    if(e.key === "Escape") closeModal();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderCollections(getFilteredCollections());
  initModalClose();

  const search = document.getElementById("searchCollection");
  const sort = document.getElementById("sortCollections");

  if(search){
    search.addEventListener("input", () => {
      renderCollections(getFilteredCollections());
    });
  }

  if(sort){
    sort.addEventListener("change", () => {
      renderCollections(getFilteredCollections());
    });
  }
});
