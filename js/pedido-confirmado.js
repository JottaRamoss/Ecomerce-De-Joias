const LAST_ORDER_KEY = "salutiano-last-order";

function moneyBR(value){
  return Number(value || 0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
}

function updateCartCountBadge(){
  const cart = JSON.parse(localStorage.getItem("salutiano-cart") || "[]");
  const total = cart.reduce((acc,i)=>acc + (Number(i.quantity)||1), 0);
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = total);
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCountBadge();

  const order = JSON.parse(localStorage.getItem(LAST_ORDER_KEY) || "null");

  const n = document.getElementById("orderNumber");
  const s = document.getElementById("orderStatus");
  const t = document.getElementById("orderTotal");

  if (!order) {
    if (n) n.textContent = "Pedido não encontrado";
    if (s) s.textContent = "-";
    if (t) t.textContent = "-";
    return;
  }

  if (n) n.textContent = order.orderNumber || "--";
  if (s) s.textContent = order.status || "--";
  if (t) t.textContent = moneyBR(order.total);
});
