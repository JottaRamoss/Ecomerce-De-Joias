// ===============================
// 🛒 CART SYSTEM - SALUTIANO JOIAS
// LocalStorage key: "salutiano-cart"
// ===============================

const CART_KEY = "salutiano-cart";

// Regras
const FREE_SHIPPING_MIN = 500; // acima disso frete grátis
const DEFAULT_SHIPPING = 29.9;

// Cupons
const COUPONS = {
  SALUTIANO10: { type: "percent", value: 10 },      // 10% off
  PRIMEIRACOMPRA: { type: "fixed", value: 50 }      // R$50 off
};

let appliedCoupon = null;

// ===============================
// Helpers
// ===============================
function moneyBR(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function parsePrice(value) {
  // garante número
  const n = Number(value);
  return isNaN(n) ? 0 : n;
}

function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const cart = raw ? JSON.parse(raw) : [];
    return Array.isArray(cart) ? cart : [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function getCartItemCount(cart) {
  return cart.reduce((acc, item) => acc + (Number(item.quantity) || 1), 0);
}

function updateCartCountBadge() {
  const cart = getCart();
  const total = getCartItemCount(cart);

  const badges = document.querySelectorAll(".cart-count");
  badges.forEach((b) => {
    b.textContent = total;
  });
}

// ===============================
// Cart Calculations
// ===============================
function calcSubtotal(cart) {
  return cart.reduce((acc, item) => {
    const price = parsePrice(item.price);
    const qty = Number(item.quantity) || 1;
    return acc + price * qty;
  }, 0);
}

function calcShipping(subtotal) {
  if (subtotal >= FREE_SHIPPING_MIN) return 0;
  if (subtotal <= 0) return 0;
  return DEFAULT_SHIPPING;
}

function calcDiscount(subtotal) {
  if (!appliedCoupon) return 0;

  const c = COUPONS[appliedCoupon];
  if (!c) return 0;

  if (c.type === "percent") {
    return subtotal * (c.value / 100);
  }

  if (c.type === "fixed") {
    return Math.min(c.value, subtotal);
  }

  return 0;
}

// ===============================
// Render Cart Page
// ===============================
function renderCartPage() {
  const cartItemsEl = document.getElementById("cartItems");

  // se não está na página carrinho, apenas atualiza badge e sai
  if (!cartItemsEl) {
    updateCartCountBadge();
    return;
  }

  const cart = getCart();
  updateCartCountBadge();

  // Se vazio
  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="empty-cart">
        <i class="fas fa-shopping-bag"></i>
        <h3>Seu carrinho está vazio</h3>
        <p>Adicione produtos para continuar.</p>
        <a href="joias.html" class="cta-button">
          <i class="fas fa-arrow-left"></i> Ver produtos
        </a>
      </div>
    `;
    updateSummaryUI(0, 0, 0, 0);
    return;
  }

  // Render itens
  cartItemsEl.innerHTML = cart
    .map((item) => {
      const id = item.id;
      const name = item.name || "Produto";
      const image = item.image || "img/placeholder.png";
      const price = parsePrice(item.price);
      const qty = Number(item.quantity) || 1;

      return `
        <div class="cart-item" data-id="${id}">
          <img src="${image}" alt="${name}">
          
          <div class="item-details">
            <h3>${name}</h3>
            <p>Produto selecionado da Salutiano Joias</p>

            <div class="item-quantity">
              <button type="button" class="quantity-btn" data-action="decrease" aria-label="Diminuir">-</button>
              <span class="quantity">${qty}</span>
              <button type="button" class="quantity-btn" data-action="increase" aria-label="Aumentar">+</button>
            </div>
          </div>

          <div class="item-price">
            <span class="price">${moneyBR(price)}</span>
            <button type="button" class="remove-item" aria-label="Remover">×</button>
          </div>
        </div>
      `;
    })
    .join("");

  // Atualiza resumo
  const subtotal = calcSubtotal(cart);
  const shipping = calcShipping(subtotal);
  const discount = calcDiscount(subtotal);
  const total = Math.max(subtotal + shipping - discount, 0);

  updateSummaryUI(subtotal, shipping, discount, total);
  updateFreeShippingMessage(subtotal);

  // Eventos (delegation)
  cartItemsEl.addEventListener("click", onCartItemsClick);

  // Cupom
  const applyCouponBtn = document.querySelector(".apply-coupon");
  const couponInput = document.getElementById("couponCode");
  if (applyCouponBtn && couponInput) {
    applyCouponBtn.onclick = () => {
      const code = couponInput.value.trim().toUpperCase();

      if (!code) {
        alert("Digite um cupom.");
        return;
      }

      if (!COUPONS[code]) {
        alert("Cupom inválido.");
        return;
      }

      appliedCoupon = code;
      alert(`✅ Cupom aplicado: ${code}`);
      renderCartPage();
    };
  }

  // Checkout
  const checkoutBtn = document.getElementById("checkoutBtn");
  if (checkoutBtn) {
    checkoutBtn.onclick = () => {
      window.location.href = "checkout.html";
    };
  }
}

function onCartItemsClick(e) {
  const btn = e.target.closest("button");
  if (!btn) return;

  const cartItem = e.target.closest(".cart-item");
  if (!cartItem) return;

  const id = cartItem.getAttribute("data-id");
  let cart = getCart();

  const idx = cart.findIndex((x) => String(x.id) === String(id));
  if (idx === -1) return;

  // Remover item
  if (btn.classList.contains("remove-item")) {
    cart.splice(idx, 1);
    saveCart(cart);
    renderCartPage();
    return;
  }

  // + / -
  if (btn.classList.contains("quantity-btn")) {
    const action = btn.getAttribute("data-action");
    const currentQty = Number(cart[idx].quantity) || 1;

    if (action === "increase") {
      cart[idx].quantity = currentQty + 1;
    } else if (action === "decrease") {
      cart[idx].quantity = Math.max(currentQty - 1, 1);
    }

    saveCart(cart);
    renderCartPage();
    return;
  }
}

function updateSummaryUI(subtotal, shipping, discount, total) {
  const subtotalEl = document.querySelector(".cart-subtotal");
  const shippingEl = document.querySelector(".cart-shipping");
  const discountEl = document.querySelector(".cart-discount");
  const totalEl = document.querySelector(".cart-total");

  if (subtotalEl) subtotalEl.textContent = moneyBR(subtotal);
  if (shippingEl) shippingEl.textContent = moneyBR(shipping);
  if (discountEl) discountEl.textContent = `- ${moneyBR(discount)}`;
  if (totalEl) totalEl.textContent = moneyBR(total);
}

function updateFreeShippingMessage(subtotal) {
  const msgEl = document.getElementById("freeShippingMsg");
  if (!msgEl) return;

  if (subtotal >= FREE_SHIPPING_MIN) {
    msgEl.innerHTML = `
      <i class="fas fa-truck"></i>
      <span>Parabéns! Você ganhou frete grátis!</span>
    `;
    return;
  }

  const missing = FREE_SHIPPING_MIN - subtotal;
  msgEl.innerHTML = `
    <i class="fas fa-truck"></i>
    <span>Faltam ${moneyBR(missing)} para frete grátis!</span>
  `;
}

// ===============================
// Add-to-cart support (para outras páginas)
// ===============================
function addToCart(product) {
  const cart = getCart();

  const existing = cart.find((x) => String(x.id) === String(product.id));
  if (existing) {
    existing.quantity = (Number(existing.quantity) || 1) + 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: parsePrice(product.price),
      image: product.image,
      quantity: 1
    });
  }

  saveCart(cart);
  updateCartCountBadge();
  showCartToast("✅ Produto adicionado ao carrinho!");
}

// Evento universal (botões com data-*)
function bindAddToCartButtons() {
  const buttons = document.querySelectorAll("[data-add-to-cart]");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const name = btn.getAttribute("data-name");
      const price = btn.getAttribute("data-price");
      const image = btn.getAttribute("data-image");

      addToCart({ id, name, price, image });
    });
  });
}

function showCartToast(message) {
  // toast simples
  const toast = document.createElement("div");
  toast.className = "cart-notification";
  toast.innerHTML = `
    <p>${message}</p>
    <a href="carrinho.html" class="view-cart">Ver carrinho</a>
  `;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 2500);
}

// ===============================
// Init
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  updateCartCountBadge();
  renderCartPage();
  bindAddToCartButtons();
});
