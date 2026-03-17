const WHATSAPP_PHONE = "5521981389626";

const COURSES = [
  {
    id: "cera",
    title: "Modelagem em Cera",
    level: "Intermediário",
    desc: "Aprenda a modelar com precisão e crie peças autorais com acabamento premium.",
    duration: "6 horas",
    classes: "10 aulas",
    price: 697,
    cover: "img/banner%20curso.png",
    modules: [
      "Introdução e ferramentas",
      "Tipos de cera e preparo",
      "Modelagem básica e simetria",
      "Criação de volume e textura",
      "Acabamento e detalhes finos",
      "Erros comuns e correções",
      "Checklist de finalização"
    ]
  },
  {
    id: "fundamentos",
    title: "Fundamentos da Joalheria",
    level: "Iniciante",
    desc: "Do zero ao seu primeiro projeto: base técnica, materiais e processos essenciais.",
    duration: "4 horas",
    classes: "8 aulas",
    price: 497,
    cover: "img/cera.jpg",
    modules: [
      "Materiais e composição",
      "Ferramentas essenciais",
      "Introdução ao design",
      "Técnicas de montagem",
      "Acabamento inicial",
      "Primeira peça completa"
    ]
  },
  {
    id: "acabamento",
    title: "Acabamento Profissional",
    level: "Avançado",
    desc: "Polimento, brilho e detalhes finos para elevar a joia ao nível premium.",
    duration: "5 horas",
    classes: "9 aulas",
    price: 797,
    cover: "img/coleçao%20fossil.png",
    modules: [
      "Tipos de polimento",
      "Texturas e contraste",
      "Correções e nivelamento",
      "Brilho espelhado",
      "Detalhes de alta joalheria",
      "Controle de qualidade"
    ]
  }
];

function moneyBR(v){
  return v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
}

function buildWhatsAppMessage(course){
  const msg = `Olá! Quero me inscrever no curso: ${course.title}.
Nível: ${course.level}
Investimento: ${moneyBR(course.price)}

Pode me passar detalhes e datas?`;
  return encodeURIComponent(msg);
}

function openWhatsApp(course){
  const url = `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${buildWhatsAppMessage(course)}`;
  window.open(url, "_blank");
}

function renderCourses(list){
  const grid = document.getElementById("coursesGrid");
  if(!grid) return;

  if(list.length === 0){
    grid.innerHTML = `
      <div style="background:#fff;border:1px solid rgba(0,0,0,.06);border-radius:18px;padding:1.5rem;text-align:center;color:#666;">
        Nenhum curso encontrado.
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map(c => `
    <article class="course-card">
      <div class="course-cover" style="background-image:url('${c.cover}')">
        <span class="level-badge">${c.level}</span>
      </div>

      <div class="course-body">
        <div class="course-title">${c.title}</div>
        <div class="course-desc">${c.desc}</div>

        <div class="course-meta">
          <div><i class="fas fa-clock"></i> ${c.duration}</div>
          <div><i class="fas fa-video"></i> ${c.classes}</div>
        </div>

        <div class="course-price">${moneyBR(c.price)}</div>

        <div class="course-actions">
          <button class="btn-outline" type="button" data-details="${c.id}">
            <i class="fas fa-eye"></i> Ver
          </button>

          <button class="btn-primary" type="button" data-buy="${c.id}">
            <i class="fab fa-whatsapp"></i> Inscrever
          </button>
        </div>
      </div>
    </article>
  `).join("");

  document.querySelectorAll("[data-details]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-details");
      openCourseModal(id);
    });
  });

  document.querySelectorAll("[data-buy]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-buy");
      const course = COURSES.find(x => x.id === id);
      if(course) openWhatsApp(course);
    });
  });
}

function getFilteredCourses(){
  const search = document.getElementById("searchCourse")?.value.trim().toLowerCase() || "";
  const filter = document.getElementById("filterCourse")?.value || "all";

  let list = [...COURSES];

  if(filter !== "all"){
    list = list.filter(c => c.level.toLowerCase() === filter);
  }

  if(search){
    list = list.filter(c =>
      c.title.toLowerCase().includes(search) ||
      c.desc.toLowerCase().includes(search)
    );
  }

  return list;
}

/* FAQ Toggle */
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

/* Modal */
function openCourseModal(courseId){
  const modal = document.getElementById("courseModal");
  const course = COURSES.find(x => x.id === courseId);
  if(!modal || !course) return;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");

  document.getElementById("courseCover").style.backgroundImage = `url('${course.cover}')`;
  document.getElementById("courseLevel").textContent = course.level;
  document.getElementById("courseTitle").textContent = course.title;
  document.getElementById("courseDesc").textContent = course.desc;
  document.getElementById("courseDuration").textContent = course.duration;
  document.getElementById("courseClasses").textContent = course.classes;
  document.getElementById("coursePrice").textContent = moneyBR(course.price);

  const ul = document.getElementById("courseModules");
  ul.innerHTML = course.modules.map(m => `<li>${m}</li>`).join("");

  const buyBtn = document.getElementById("courseBuyBtn");
  buyBtn.onclick = () => openWhatsApp(course);
}

function closeCourseModal(){
  const modal = document.getElementById("courseModal");
  if(!modal) return;

  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

function initModalClose(){
  document.querySelectorAll("[data-close-modal]").forEach(el => {
    el.addEventListener("click", closeCourseModal);
  });

  document.addEventListener("keydown", (e) => {
    if(e.key === "Escape") closeCourseModal();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Botão grande do hero
  const mainBtn = document.getElementById("btnMainCourse");
  if(mainBtn){
    const mainCourse = COURSES.find(c => c.id === "cera") || COURSES[0];
    mainBtn.addEventListener("click", () => openWhatsApp(mainCourse));
  }

  renderCourses(getFilteredCourses());
  initFAQ();
  initModalClose();

  const search = document.getElementById("searchCourse");
  const filter = document.getElementById("filterCourse");

  if(search){
    search.addEventListener("input", () => renderCourses(getFilteredCourses()));
  }

  if(filter){
    filter.addEventListener("change", () => renderCourses(getFilteredCourses()));
  }
});
