/* =====================================================
   ✅ SCRIPT GLOBAL - SALUTIANO JOIAS
   - Menu mobile (hamburger)
   - Fecha menu ao clicar fora / link
   - Smooth scroll seguro
   - Lazy loading seguro
   - NÃO interfere no carrinho (cart.js faz isso)
===================================================== */

class MobileMenu {
  constructor() {
    this.menu = document.querySelector(".main-nav");
    this.hamburger = document.querySelector(".hamburger");
    this.body = document.body;

    // Se não existir menu nessa página, não inicializa
    if (!this.menu || !this.hamburger) return;

    this.links = this.menu.querySelectorAll("a");

    this.handleDocumentClick = this.handleDocumentClick.bind(this);
    this.toggleMenu = this.toggleMenu.bind(this);

    this.init();
  }

  init() {
    this.hamburger.addEventListener("click", this.toggleMenu);

    // fecha ao clicar em qualquer link do menu
    this.links.forEach((link) => {
      link.addEventListener("click", () => {
        if (this.menu.classList.contains("nav-open")) {
          this.toggleMenu();
        }
      });
    });

    // fecha clicando fora
    document.addEventListener("click", this.handleDocumentClick);

    // acessibilidade
    this.hamburger.setAttribute("aria-expanded", "false");
  }

  handleDocumentClick(e) {
    if (
      this.menu.classList.contains("nav-open") &&
      !this.menu.contains(e.target) &&
      !this.hamburger.contains(e.target)
    ) {
      this.toggleMenu();
    }
  }

  toggleMenu() {
    const isActive = this.hamburger.classList.toggle("is-active");
    this.menu.classList.toggle("nav-open", isActive);
    this.body.classList.toggle("no-scroll", isActive);

    this.hamburger.setAttribute("aria-expanded", String(isActive));
  }
}

/* =====================================================
   ✅ Atualizar contador do carrinho (universal)
   - funciona mesmo sem cart.js carregado
   - se cart.js existir ele também atualiza
===================================================== */
function updateCartCountBadgeGlobal() {
  try {
    const cart = JSON.parse(localStorage.getItem("salutiano-cart") || "[]");
    const total = cart.reduce((acc, item) => acc + (Number(item.quantity) || 1), 0);

    document.querySelectorAll(".cart-count").forEach((badge) => {
      badge.textContent = total;
      badge.style.display = total > 0 ? "flex" : "none";
    });
  } catch {
    document.querySelectorAll(".cart-count").forEach((badge) => {
      badge.textContent = "0";
      badge.style.display = "none";
    });
  }
}

/* =====================================================
   ✅ Smooth scroll seguro para âncoras internas
===================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const targetElement = document.querySelector(href);
      if (!targetElement) return;

      e.preventDefault();
      targetElement.scrollIntoView({ behavior: "smooth" });
    });
  });
}

/* =====================================================
   ✅ Lazy Loading moderno + fallback seguro
===================================================== */
function initLazyLoading() {
  const lazyImages = document.querySelectorAll("img[data-src]");
  if (!lazyImages.length) return;

  // suporte nativo
  if ("loading" in HTMLImageElement.prototype) {
    lazyImages.forEach((img) => {
      img.src = img.dataset.src;
      img.removeAttribute("data-src");
    });
    return;
  }

  // intersection observer
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
          obs.unobserve(img);
        }
      });
    });

    lazyImages.forEach((img) => observer.observe(img));
    return;
  }

  // fallback simples
  lazyImages.forEach((img) => {
    img.src = img.dataset.src;
    img.removeAttribute("data-src");
  });
}

/* =====================================================
   ✅ INIT
===================================================== */
document.addEventListener("DOMContentLoaded", () => {
  new MobileMenu();
  updateCartCountBadgeGlobal();
  initSmoothScroll();
  initLazyLoading();
});

// Atualiza contador se outra aba mexer no carrinho
window.addEventListener("storage", (e) => {
  if (e.key === "salutiano-cart") {
    updateCartCountBadgeGlobal();
  }
});
document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    
    // Se voltar da página de produto após comprar
    if (urlParams.get('openCart') === 'true') {
        // Tenta abrir a sacola lateral se ela existir
        const cartDrawer = document.querySelector('.cart-sidebar') || document.querySelector('.side-cart');
        const overlay = document.querySelector('.cart-overlay');
        
        if (cartDrawer) {
            cartDrawer.classList.add('active');
            if (overlay) overlay.classList.add('active');
        } else {
            // Se não houver classe active, tenta clicar no ícone da sacola do seu header
            const cartIcon = document.querySelector('.fa-shopping-bag')?.parentElement;
            if (cartIcon) cartIcon.click();
        }

        // Limpa a URL para ficar bonita
        window.history.replaceState({}, document.title, window.location.pathname);
    }
});