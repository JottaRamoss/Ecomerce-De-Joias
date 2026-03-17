const PRODUCTS = [
  // --- COLEÇÃO RIO ---
  {
    id: "anel-rio",
    name: "Anel Rio",
    desc: "Design fluido inspirado nas curvas do Rio, em prata 950",
    price: 384,
    image: "Joias/anel.rio.jpg",
    category: "aneis",
    badge: "Destaque"
  },
  {
    id: "brinco-rio-curva",
    name: "Brinco Rio",
    desc: "Linhas orgânicas que acompanham o movimento",
    price: 336,
    image: "Joias/brinco rio.jpg",
    category: "brincos",
    badge: "Exclusivo"
  },
  {
    id: "colar-rio-maxi",
    name: "Maxi Colar Rio",
    desc: "Peça de impacto com design ondulado em prata",
    price: 3000,
    image: "Joias/colar Rio.jpg",
    category: "colares",
    badge: "Premium"
  },
  {
    id: "pendente-mapa-ouro",
    name: "Pendente Mapa Astral Ouro",
    desc: "Personalizado em Ouro 18k com detalhes astronômicos",
    price: 3500,
    image: "Joias/pendente mapa ouro.jpg",
    category: "colares",
    badge: "Premium"
  },
  {
    id: "mapa-astral-prata",
    name: "Colar Mapa Astral",
    desc: "O pendente Mapa Astral, personalizado e esculpido com precisão, mostrando a posição dos planetas e casas no momento do seu nascimento",
    price: 588,
    image: "Joias/mapa astral (1).jpg",
    category: "colares",
    badge: "Novo"
  },
  {
    id: "pingente-cosmos",
    name: "Conjunto Cosmos",
    desc: "Design orgânico inspirado nas constelações",
    price: 5400,
    image: "Joias/cosmos.jpeg",
    category: "colares",
    badge: "Premium"
  },
  {
    id: "cordao-prancha-chama",
    name: "Pendente Wave Onda Livre",
    desc: "Detalhes em resina e prata com design esportivo",
    price: 312,
    image: "Joias/cordao prancha 2.webp",
    category: "colares",
    badge: "Destaque"
  },
  {
    id: "cordao-prancha-mulher",
    name: "Pendente Wave",
    desc: " captura a essência do instante em que a surfista contempla o mar",
    price: 312,
    image: "Joias/Mulher prancha.jpg",
    category: "colares",
    badge: "Destaque"
  },
  {
    id: "cordao-prancha-homem",
    name: "Pendente Wave Maré Alta",
    desc: " transmite a ideia de estar em sintonia com o ritmo das marés e a força do oceano",
    price: 312,
    image: "Joias/Homem Prancha.jpg",
    category: "colares",
    badge: "Destaque"
  },
  {
    id: "cordao-Guardeira",
    name: "Pendente Guarderia Surfclub",
    desc: "Uma reverência ao espaço loja Que abraçou e expõe a coleção wave posto 6 Copacabana. ",
    price: 312,
    image: "Joias/Prancha 2.jpg",
    category: "colares",
    badge: "Destaque"
  },
  {
    id: "cordao-Prancha-Canoa",
    name: "Pendente Guarderia Surfclub",
    desc: " transmite a ideia de estar em sintonia com o ritmo das marés e a força do oceano",
    price: 312,
    image: "Joias/Prancha2.jpg",
    category: "colares",
    badge: "Destaque"
  },
  {
    id: "pendente-surf-ouro",
    name: "Pendente Wave Surfando",
    desc: "captura a essência do instante em que a surfista contempla o mar",
    price: 2000,
    image: "Joias/pendente  surf ouro.jpg",
    category: "colares",
    badge: "Edição"
  },
  {
    id: "pulseira-Va'a",
    name: "Pulseira Remo Va'a",
    desc: "Diamante 0.50ct em design exclusivo e náutico",
    price: 958,
    image: "Joias/pulseira remo.jpg",
    category: "pulseiras",
    badge: "Luxo"
  },
  {
    id: "Anel-Va'a-HB",
    name: "Anel Remo Va'a",
    desc: "A coleção VA’A é uma homenagem à paixão, liberdade e energia do VA’A, também conhecido como canoa havaiana",
    price: 456,
    image: "Joias/anel canoa havaiana fundo branco.jpg",
    category: "aneis",
    badge: "Luxo"
  },
  {
    id: "Brinco-Va'a",
    name: "Brinco Remo Va'a",
    desc: "A coleção VA’A é uma homenagem à paixão, liberdade e energia do VA’A, também conhecido como canoa havaiana.",
    price: 540,
    image: "Joias/brincos remo.jpg",
    category: "brincos",
    badge: "Luxo"
  },
  {
    id: "Anel-Va'a-Celebra",
    name: "Anel Va'a",
    desc: "O anel VA’A é uma celebração da liberdade e da alegria que o VA’A proporciona",
    price: 540,
    image: "Joias/anel Va'a.jpg",
    category: "aneis",
    badge: "Luxo"
  },
  {
    id: "Anel-Va'a-Earcuff",
    name: "Brinco Earcuff",
    desc: "Earcuff Va'a",
    price: 540,
    image: "Joias/brino earcuff.webp",
    category: "brincos",
    badge: "Luxo"
  },
  {
    id: "anel-sankofa",
    name: "Anel Sankofa",
    desc: "Meticulosamente confeccionado em prata 950 de alta qualidade, este anel é uma verdadeira obra de arte que simboliza iniciação e conexão",
    price: 588,
    image: "Joias/sankofa.jpg",
    category: "aneis",
    badge: "Luxo"
  },
  {
    id: "colar-sankofa-prata",
    name: "Colar Sankofa Prata",
    desc: "A Coleção Sankofa é uma celebração da ancestralidade e da sabedoria transmitida através das gerações.",
    price: 588,
    image: "Joias/colar sankofa.jpg ",
    category: "aneis",
    badge: "Luxo"
  },
  {
    id: "colar-sankofa-bronze",
    name: "Colar Sankofa Bronze",
    desc: "A Coleção Sankofa é uma celebração da ancestralidade e da sabedoria transmitida através das gerações.",
    price: 588,
    image: "Joias/sankofas.jpg ",
    category: "aneis",
    badge: "Luxo"
  },
  {
    id: "anel-infinito-geometrico",
    name: "Anel  INFINITY",
    desc: "Este anel icônico é uma representação perfeita do amor eterno. Feito em prata 950, o anel apresenta o símbolo do infinito em um design elegante e atemporal",
    price: 1078,
    image: "Joias/IMG_20230514_083502_401.jpg",
    category: "aneis",
    badge: "Popular"
  },
  {
    id: "alianca-organica",
    name: "Aliança Orgânica",
    desc: "Ouro 18k com textura exclusiva feita à mão",
    price: 4500,
    image: "Joias/aliança.jpg",
    category: "aneis",
    badge: "Luxo"
  },
  {
    id: "colar-namorados",
    name: "Colar Namorados",
    desc: "Pingentes que se complementam, design minimalista",
    price: 540,
    image: "Joias/colar namorados.jpg",
    category: "colares",
    badge: "Novo"
  },
  {
    id: "anel-urbano-concavo",
    name: "Anel Urbano Côncavo",
    desc: "Confeccionado em prata 950, um Anel com design côncavo e friso emborrachado de alta resistência, representando a profundidade e a complexidade da vida urbana.",
    price: 228,
    image: "Joias/anel urbano cores.jpg",
    category: "aneis",
    badge: "Tendência"
  },
  {
    id: "anel-urbano-unico",
    name: "Anel Prata Urbano Friso Único",
    desc: "Anel Urbano Friso Único, com um único friso central que percorre toda a circunferência, simbolizando a singularidade e a individualidade da vida urbana. ",
    price: 300,
    image: "Joias/anel.urbano 1.jpg",
    category: "aneis",
    badge: "Tendência"
  },
  {
    id: "anel-urbano-duplo",
    name: "Anel Prata Urbano Duplo Friso",
    desc: "Anel Urbano Duplo Friso, com dois frisos paralelos que percorrem toda a circunferência, representando a dualidade e a complexidade da vida na cidade. ",
    price: 420,
    image: "Joias/anel urbano 4.jpg",
    category: "aneis",
    badge: "Tendência"
  },
  {
    id: "anel-duo-perola",
    name: "Anel Duo",
    desc: "Pérolas do Mar do Sul com design autoral",
    price: 7200,
    image: "Joias/anel%20duo%202.png",
    category: "aneis",
    badge: "Destaque"
  },
  {
    id: "anel-duo-citrino",
    name: "Anel duplo Paralelo Citrino",
    desc: "Esta joia combina simplicidade e elegância destacando a harmonia e o equilíbrio em seu design",
    price: 456,
    image: "Joias/anel duo.jpg",
    category: "aneis",
    badge: "Destaque"
  },
  {
    id: "anel-duo-turmalina",
    name: "Anel Duplo Fio Turmalina Prata",
    desc: "Esta joia combina simplicidade e elegância destacando a harmonia e o equilíbrio em seu design",
    price: 456,
    image: "Joias/anel duo verde.jpg",
    category: "aneis",
    badge: "Destaque"
  },
  {
    id: "anel-fossil-ecos",
    name: "Anel Fóssil Ecos Da Terra",
    desc: "O anel Paisagem Eterna destaca uma dentrita com inclusões que evocam paisagens naturais.",
    price: 1080,
    image: "Joias/anel-fossil.jpg",
    category: "aneis",
    badge: "Premium"
  },
  {
    id: "anel-fossil-paisagem",
    name: "Anel Fóssil Paisagem Eterna",
    desc: "O anel Paisagem Eterna destaca uma dentrita com inclusões que evocam paisagens naturais.",
    price: 1080,
    image: "Joias/anel fossil 1.jpg",
    category: "aneis",
    badge: "Premium"
  },
  {
    id: "anel-bamboo",
    name: "Anel Bamboo",
    desc: "Traduz em elegância e sofisticação a sensação e fluidez das tramas e bambuzais",
    price: 718,
    image: "Joias/anel%20bamboo.jpeg",
    category: "aneis",
    badge: "Novo"
  },
  {
    id: "colar-nativa",
    name: "Colar Indigena Nativa",
    desc: "Inspirado nas múltiplas artesanais indígenas ",
    price: 1800,
    image: "Joias/brinco e colar indigena.jpg",
    category: "aneis",
    badge: "Novo"
  },
  {
    id: "pendente-criancas",
    name: "Pendente Dia Das Crianças",
    desc: "Pendente dia das crianças nas cores claro e escuro disponíveis",
    price: 420,
    image: "Joias/colar.jpg",
    category: "aneis",
    badge: "Novo"
  },
];

let currentFilter = "all";

function moneyBR(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function renderProducts(list) {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  if (list.length === 0) {
    grid.innerHTML = `
      <div style="background:#fff;border:1px solid rgba(0,0,0,.06);border-radius:18px;padding:1.5rem;grid-column:1/-1;text-align:center;color:#666;">
        Nenhum produto encontrado.
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-media">
        <img src="${p.image}" alt="${p.name}">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
      </div>
      <div class="product-body">
        <div class="product-title">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-bottom">
          <div class="product-price">${moneyBR(p.price)}</div>
        </div>
        <div class="product-actions">
          <button class="btn-outline" type="button" 
                  onclick="window.location.href='produto.html?id=${p.id}'">
            <i class="fas fa-eye"></i> Ver
          </button>
          <button class="btn-primary" type="button" onclick="adicionarAoCarrinho('${p.id}')">
            <i class="fas fa-shopping-bag"></i> Comprar
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function getFilteredProducts() {
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");
  const search = searchInput ? searchInput.value.trim().toLowerCase() : "";
  const sort = sortSelect ? sortSelect.value : "featured";

  let list = [...PRODUCTS];
  if (currentFilter !== "all") {
    list = list.filter(p => p.category === currentFilter);
  }
  if (search) {
    list = list.filter(p =>
      p.name.toLowerCase().includes(search) ||
      p.desc.toLowerCase().includes(search)
    );
  }
  if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
  if (sort === "name-asc") list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function initFilters() {
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.getAttribute("data-filter");
      renderProducts(getFilteredProducts());
    });
  });
}

function initSearchAndSort() {
  const search = document.getElementById("searchInput");
  const sort = document.getElementById("sortSelect");
  if (search) search.addEventListener("input", () => renderProducts(getFilteredProducts()));
  if (sort) sort.addEventListener("change", () => renderProducts(getFilteredProducts()));
}

// --- FUNÇÕES DE CARRINHO E INTERFACE ---

function updateCartUI() {
  const cart = JSON.parse(localStorage.getItem("salutiano-cart")) || [];
  
  // 1. Atualiza todos os contadores de sacola no site
  const counts = document.querySelectorAll(".cart-count");
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  
  counts.forEach(c => {
    c.innerText = totalItems;
    c.style.display = totalItems > 0 ? "flex" : "none";
  });

  // 2. Se você tiver uma função que desenha os itens na sacola lateral, chame-a aqui
  if (typeof renderCartItems === "function") {
      renderCartItems();
  }
}

function adicionarAoCarrinho(productId) {
  const produto = PRODUCTS.find(p => p.id === productId);
  if (!produto) return;

  let cart = JSON.parse(localStorage.getItem("salutiano-cart")) || [];
  const index = cart.findIndex(item => item.id === productId);

  if (index > -1) {
    cart[index].quantity += 1;
  } else {
    cart.push({
      id: produto.id,
      name: produto.name,
      price: produto.price,
      image: produto.image,
      quantity: 1
    });
  }

  localStorage.setItem("salutiano-cart", JSON.stringify(cart));
  
  // Atualiza os números na tela imediatamente
  updateCartUI();
  
  // Abre a sacola lateral
  abrirSacola();
}

function abrirSacola() {
  const cartSidebar = document.getElementById("cartSidebar");
  const overlay = document.querySelector(".cart-overlay");
  
  if (cartSidebar) {
    cartSidebar.classList.add("active");
    if (overlay) overlay.classList.add("active");
  }
}

// --- INICIALIZAÇÃO ---
document.addEventListener("DOMContentLoaded", () => {
  initFilters();
  initSearchAndSort();
  renderProducts(getFilteredProducts());
  
  // Atualiza o contador assim que a página carrega para não começar em 0
  updateCartUI();
});