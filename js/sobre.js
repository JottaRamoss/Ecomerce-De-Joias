const WHATSAPP_PHONE = "5521981389626";

function openWhatsApp(text){
  const url = `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
}

function animateCounters(){
  const counters = document.querySelectorAll("[data-count]");
  if(!counters.length) return;

  counters.forEach(counter => {
    const target = Number(counter.getAttribute("data-count")) || 0;
    let current = 0;

    const step = Math.max(1, Math.floor(target / 60));
    const interval = setInterval(() => {
      current += step;
      if(current >= target){
        counter.textContent = target;
        clearInterval(interval);
      } else {
        counter.textContent = current;
      }
    }, 18);
  });
}

function initFAQ(){
  const qs = document.querySelectorAll(".faq-q");
  qs.forEach(q => {
    q.addEventListener("click", () => {
      const next = q.nextElementSibling;
      const icon = q.querySelector("i");
      const isOpen = next.style.display === "block";

      document.querySelectorAll(".faq-a").forEach(a => a.style.display = "none");
      document.querySelectorAll(".faq-q i").forEach(i => i.className = "fas fa-chevron-down");

      if(!isOpen){
        next.style.display = "block";
        icon.className = "fas fa-chevron-up";
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  animateCounters();
  initFAQ();

  const btn = document.getElementById("btnAboutWhats");
  if(btn){
    btn.addEventListener("click", () => {
      openWhatsApp("Olá! Quero saber mais sobre as joias e encomendas da Salutiano 😊");
    });
  }
});
