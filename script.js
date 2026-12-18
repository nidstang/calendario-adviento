const releases = [
  {
    day: 1,
    title: "Presentación de ElRancoDev",
    format: "Vídeo",
    level: "General",
    icon: "▶",
    description: "El punto de partida: qué es ElRancoDev, por qué nace este calendario y qué puedes esperar de los próximos 24 días.",
    url: "https://elrancodev.com/comunidad"
  },
  {
    day: 2,
    title: "Cuándo parar de introducir features",
    format: "Reflexión en vídeo",
    level: "Básico",
    icon: "◆",
    description: "Más no siempre es mejor. Una reflexión sobre cómo detectar cuándo una feature aporta valor y cuándo solo añade ruido.",
    url: "https://elrancodev.com/comunidad"
  },
  {
    day: 3,
    title: "Sobreingeniería en la orquestación de agentes",
    format: "Artículo",
    level: "Avanzado",
    icon: "≡",
    description: "Arquitecturas multiagente, complejidad accidental y señales de que estás resolviendo un problema que todavía no existe.",
    url: "https://elrancodev.com/comunidad"
  },
  {
    day: 4,
    title: "Modelos de decisión",
    format: "Vídeo conceptual",
    level: "Medio",
    icon: "◇",
    description: "Una introducción práctica a los modelos mentales que ayudan a tomar mejores decisiones técnicas y de producto.",
    url: "https://elrancodev.com/comunidad"
  },
  {
    day: 5,
    title: "Jev en la práctica",
    format: "Tutorial",
    level: "Medio",
    icon: "⚙",
    description: "De la teoría al código: un tutorial paso a paso para empezar a utilizar Jev en un caso real.",
    url: "https://elrancodev.com/comunidad"
  },
  {
    day: 6,
    title: "Cuando producir código deja de ser un bien escaso",
    format: "Artículo",
    level: "Medio",
    icon: "≡",
    description: "Una reflexión sobre cómo cambia el desarrollo de software cuando generar código deja de ser el principal cuello de botella.",
    url: "https://elrancodev.com/comunidad"
  },
  {
    day: 7,
    title: "Cómo te cobran los modelos de IA",
    format: "Vídeo",
    level: "Básico",
    icon: "▶",
    description: "Una explicación sencilla sobre tokens, precios y cómo se calcula el coste real de utilizar los modelos de inteligencia artificial.",
    url: "https://elrancodev.com/comunidad"
  },
  {
    day: 8,
    title: "¿Cuánto cuesta consumir 286 millones de tokens?",
    format: "Artículo + infografía",
    level: "Medio",
    icon: "≡",
    description: "Una estimación del coste de consumir 286 millones de tokens, acompañada de una infografía para visualizar las cifras y entender qué significan en la práctica.",
    url: "https://elrancodev.com/comunidad"
  },
  {
    day: 9,
    title: "¿Cuánto me habría costado la IA sin suscripción?",
    format: "Vídeo",
    level: "Medio",
    icon: "▶",
    description: "Una comparación del coste real de utilizar herramientas de inteligencia artificial mediante suscripción frente a pagar directamente por el consumo realizado.",
    url: "https://elrancodev.com/comunidad"
  },
  {
    day: 10,
    title: "Te explico cómo funciona la caché de Claude en 2 minutos",
    format: "Vídeo",
    level: "Básico",
    icon: "▶",
    description: "Una explicación rápida y visual de cómo Claude reutiliza el contexto mediante su caché, reduciendo el coste y el tiempo de respuesta en conversaciones y tareas repetitivas.",
    url: "https://elrancodev.com/comunidad"
  },
  {
    day: 11,
    title: "Artículos sobre caché de Claude y OpenAI",
    format: "Artículo",
    level: "Básico",
    icon: "≡",
    description: "Una selección de artículos para entender cómo funcionan las cachés de Claude y OpenAI, sus diferencias y cuándo pueden ayudarte a reducir costes y tiempos de respuesta.",
    url: "https://elrancodev.com/comunidad"
  },
  {
    day: 12,
    title: "Día de descanso",
    format: "Descanso",
    level: "Recargando",
    icon: "☕",
    description: "Hoy no hay contenido nuevo. Toca parar, descansar y volver mañana con la cabeza un poco más fresca.",
    url: null
  },
  {
    day: 13,
    title: "¿Qué suscripción de IA ofrece más por tu dinero?",
    format: "Recurso",
    level: "Básico",
    icon: "◆",
    description: "Una comparativa práctica para entender qué ofrece cada suscripción de inteligencia artificial y valorar cuál encaja mejor con tus necesidades y presupuesto.",
    url: "https://elrancodev.com/comunidad"
  },
  {
    day: 14,
    title: "Reflexión sobre IA y productividad",
    format: "Vídeo",
    level: "Básico",
    icon: "▶",
    description: "Una reflexión sobre cómo la inteligencia artificial está cambiando nuestra forma de trabajar, qué entendemos por productividad y dónde conviene poner el foco.",
    url: "https://elrancodev.com/comunidad"
  },
  {
    day: 15,
    title: "La herramienta actual que uso para agentes de código",
    format: "Recurso",
    level: "Avanzado",
    icon: "◆",
    description: "Un vistazo a la herramienta que utilizo actualmente para trabajar con agentes de código, sus capacidades y el papel que ocupa dentro de mi flujo de desarrollo.",
    url: "https://elrancodev.com/comunidad"
  },
  {
    day: 16,
    title: "Cómo uso Rex Terminal",
    format: "Vídeo",
    level: "Avanzado",
    icon: "▶",
    description: "Una demostración práctica de cómo utilizo Rex Terminal en mi flujo de trabajo con agentes de código y qué papel desempeña en las tareas más avanzadas.",
    url: "https://elrancodev.com/comunidad"
  },
  {
    day: 17,
    title: "Walkthrough por Rex Terminal",
    format: "Vídeo",
    level: "Medio",
    icon: "▶",
    description: "Un recorrido práctico por Rex Terminal para conocer su interfaz, sus funciones principales y cómo se integra en un flujo de trabajo con agentes de código.",
    url: "https://elrancodev.com/comunidad"
  }
];

const currentDay = 17;
const grid = document.querySelector("#calendarGrid");
const dialog = document.querySelector("#contentDialog");
const closeDialog = dialog.querySelector(".dialog-close");

function cardTemplate(day) {
  const release = releases.find(item => item.day === day);
  const isToday = day === currentDay;

  if (!release) {
    return `
      <button class="day-card locked" type="button" disabled aria-label="Día ${day}, bloqueado">
        <span class="day-number">${String(day).padStart(2, "0")}</span>
        <span class="lock-shape" aria-hidden="true"></span>
        <h3>???</h3>
        <span class="card-meta"><span>BLOQUEADO</span><span>--</span></span>
      </button>`;
  }

  return `
    <button class="day-card ${isToday ? "today" : ""}" type="button" data-day="${day}" aria-label="Abrir día ${day}: ${release.title}">
      <span class="day-number">${String(day).padStart(2, "0")}</span>
      <span class="card-icon" aria-hidden="true">${release.icon}</span>
      <h3>${release.title}</h3>
      <span class="card-meta"><span>${release.format.toUpperCase()}</span><span>${release.level.toUpperCase()}</span></span>
    </button>`;
}

grid.innerHTML = Array.from({ length: 24 }, (_, index) => cardTemplate(index + 1)).join("");

grid.addEventListener("click", event => {
  const card = event.target.closest("[data-day]");
  if (!card) return;

  const release = releases.find(item => item.day === Number(card.dataset.day));
  document.querySelector("#dialogDay").textContent = String(release.day).padStart(2, "0");
  document.querySelector("#dialogMeta").textContent = `${release.format} · NIVEL ${release.level}`;
  document.querySelector("#dialogTitle").textContent = release.title;
  document.querySelector("#dialogDescription").textContent = release.description;
  const dialogLink = document.querySelector("#dialogLink");
  dialogLink.hidden = !release.url;
  if (release.url) {
    dialogLink.href = release.url;
  } else {
    dialogLink.removeAttribute("href");
  }
  dialog.showModal();
});

closeDialog.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

