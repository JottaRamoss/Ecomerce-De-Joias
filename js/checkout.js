const CART_KEY = "salutiano-cart";

function moneyBR(v){
return v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
}

function getCart(){
return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

let selectedPayment = "pix";

document.addEventListener("DOMContentLoaded", () => {

document.querySelectorAll(".pay-btn").forEach(btn => {

btn.addEventListener("click", () => {

document.querySelectorAll(".pay-btn").forEach(b => b.classList.remove("active"));

btn.classList.add("active");

selectedPayment = btn.dataset.payment;

});

});

});

function renderCheckoutSummary(){

const cart = getCart();

const itemsEl = document.getElementById("checkoutItems");

if(!itemsEl) return;

const subtotal = cart.reduce((acc,i)=> acc + i.price * i.quantity,0);

const shipping = subtotal >= 500 || subtotal === 0 ? 0 : 29.9;

const total = subtotal + shipping;

itemsEl.innerHTML = cart.map(item => `

<div class="summary-item" style="display:flex; gap:10px; margin-bottom:15px; align-items:center;">
<img src="${item.image}" width="50">

<div style="flex:1">
<p>${item.name}</p>
<small>${item.quantity}x ${moneyBR(item.price)}</small>
</div>

</div>

`).join("");

document.querySelector(".checkout-subtotal").textContent = moneyBR(subtotal);

document.querySelector(".checkout-shipping").textContent =
shipping === 0 ? "Grátis" : moneyBR(shipping);

document.querySelector(".checkout-total").textContent = moneyBR(total);

}

async function processCheckout(e){

e.preventDefault();

const cart = getCart();

if(cart.length === 0){
alert("Carrinho vazio!");
return;
}

const subtotal = cart.reduce((acc,i)=> acc + i.price * i.quantity,0);

const shipping = subtotal >= 500 ? 0 : 29.9;

const total = Number((subtotal + shipping).toFixed(2));

const btn = document.getElementById("finishOrderBtn");

btn.disabled = true;
btn.innerHTML = "Redirecionando...";

try{

const response = await fetch("http://localhost:3000/api/create-payment",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify({

items: cart,
total: total,
payment_method: selectedPayment

})

});

const data = await response.json();

if(!data.init_point){

throw new Error("Erro ao gerar pagamento");

}

window.location.href = data.init_point;

}catch(error){

console.error(error);

alert("Erro ao gerar pagamento.");

btn.disabled = false;
btn.innerHTML = "Ir para pagamento";

}

}

document.addEventListener("DOMContentLoaded",()=>{

renderCheckoutSummary();

const checkoutForm = document.getElementById("checkoutForm");

if(checkoutForm){

checkoutForm.addEventListener("submit",processCheckout);

}

});