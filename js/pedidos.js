const ORDERS_KEY = "salutiano-orders";

function moneyBR(value) {
  return Number(value || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function updateCartCountBadge() {
  try {
    const cart = JSON.parse(localStorage.getItem("salutiano-cart") || "[]");
    const total = cart.reduce((acc, i) => acc + (Number(i.quantity) || 1), 0);

    document.querySelectorAll(".cart-count").forEach((el) => {
      el.textContent = total;
      el.style.display = total > 0 ? "flex" : "none";
    });
  } catch {
    document.querySelectorAll(".cart-count").forEach((el) => {
      el.textContent = "0";
      el.style.display = "none";
    });
  }
}

function loadOrders() {
  try {
    const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
    return Array.isArray(orders) ? orders : [];
  } catch {
    return [];
  }
}

function renderOrders() {
  const list = document.getElementById("ordersList");
  if (!list) return;

  const orders = loadOrders();

  if (orders.length === 0) {
    list.innerHTML = `
      <div class="empty-orders">
        <i class="fas fa-receipt"></i>
        <h2 style="font-family:'Playfair Display',serif;color:#534d31;margin-bottom:.3rem;">
          Nenhum pedido ainda
        </h2>
        <p>Quando você finalizar uma compra, ela aparecerá aqui.</p>

        <a href="joias.html"
           style="margin-top:1rem;display:inline-flex;gap:.6rem;align-items:center;
                  background:linear-gradient(135deg,#b29477,#a38466);color:#fff;
                  padding:.9rem 1.2rem;border-radius:14px;font-weight:900;">
          <i class="fas fa-gem"></i> Ir para produtos
        </a>
      </div>
    `;
    return;
  }

  list.innerHTML = orders
    .map((order) => {
      const createdAt = order.createdAt ? new Date(order.createdAt) : new Date();
      const dateText = createdAt.toLocaleString("pt-BR");

      const items = Array.isArray(order.items) ? order.items : [];
      const paymentMethod = (order.paymentMethod || "pix").toString();
      const status = (order.status || "Processando").toString();
      const total = Number(order.total || 0);

      const itemsHTML = items.slice(0, 3).map((item) => {
        const qty = Number(item.quantity) || 1;
        const img = item.image || "img/favicon-32x32-removebg-preview.png";
        const name = item.name || "Produto";
        const price = Number(item.price || 0);

        return `
          <div class="order-item">
            <img src="${img}" alt="${name}">
            <div>
              <strong>${name}</strong><br/>
              <span>${qty}x ${moneyBR(price)}</span>
            </div>
          </div>
        `;
      }).join("");

      const more =
        items.length > 3
          ? `<p style="color:#777;font-size:.9rem;margin-top:.6rem;">+ ${items.length - 3} item(ns) no pedido</p>`
          : "";

      return `
        <article class="order-card">
          <div class="order-top">
            <div>
              <div class="order-number">Pedido ${order.orderNumber || "#0000"}</div>
              <div class="order-meta">${dateText} • Pagamento: ${paymentMethod.toUpperCase()}</div>
            </div>
            <div class="order-status">${status}</div>
          </div>

          <div class="order-items">
            ${itemsHTML}
            ${more}
          </div>

          <div class="order-total">
            <span>Total</span>
            <span>${moneyBR(total)}</span>
          </div>
        </article>
      `;
    })
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCountBadge();
  renderOrders();

  const clearBtn = document.getElementById("clearOrders");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      const ok = confirm("Deseja realmente limpar o histórico de pedidos?");
      if (!ok) return;

      localStorage.removeItem(ORDERS_KEY);
      renderOrders();
      updateCartCountBadge();
    });
  }
});
