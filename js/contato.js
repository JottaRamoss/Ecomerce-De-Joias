const WHATSAPP_PHONE = "5521981389626";

function openWhatsApp(text){
  const url = `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
}

function normalizePhone(phone){
  return phone.replace(/\D/g, "");
}

function buildMessage(data){
  return `Olá! Vim pelo site da Salutiano Joias.

Nome: ${data.name}
WhatsApp: ${data.phone}
E-mail: ${data.email}
Assunto: ${data.subject}

Mensagem:
${data.message}`;
}

function showSuccess(){
  const success = document.getElementById("formSuccess");
  if(!success) return;

  success.style.display = "flex";
  setTimeout(() => {
    success.style.display = "none";
  }, 2500);
}

document.addEventListener("DOMContentLoaded", () => {
  const btnHero = document.getElementById("btnWhatsHero");
  if(btnHero){
    btnHero.addEventListener("click", () => {
      openWhatsApp("Olá! Quero falar com a Salutiano Joias 😊");
    });
  }

  document.querySelectorAll(".quick-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const type = btn.getAttribute("data-quick");

      const messages = {
        pedido: "Olá! Quero ajuda com meu pedido. Pode me orientar? 😊",
        joias: "Olá! Quero saber mais sobre as joias disponíveis 💎",
        curso: "Olá! Quero saber mais sobre os cursos ✨",
        encomenda: "Olá! Tenho interesse em uma encomenda personalizada. Como funciona?"
      };

      openWhatsApp(messages[type] || "Olá! Quero falar com a Salutiano Joias 😊");
    });
  });

  const form = document.getElementById("contactForm");
  const btnClear = document.getElementById("btnClear");

  if(btnClear){
    btnClear.addEventListener("click", () => {
      form.reset();
    });
  }

  if(form){
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const data = {
        name: document.getElementById("name").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        email: document.getElementById("email").value.trim(),
        subject: document.getElementById("subject").value.trim(),
        message: document.getElementById("message").value.trim(),
      };

      if(!data.name || !data.phone || !data.email || !data.subject || !data.message){
        alert("Por favor, preencha todos os campos antes de enviar.");
        return;
      }

      const phoneNumber = normalizePhone(data.phone);
      if(phoneNumber.length < 10){
        alert("Digite um WhatsApp válido (com DDD).");
        return;
      }

      showSuccess();

      const msg = buildMessage(data);
      setTimeout(() => openWhatsApp(msg), 700);

      form.reset();
    });
  }
});
