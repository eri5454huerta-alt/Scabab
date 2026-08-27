const messagesEl = document.getElementById("messages");
const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const newChatBtn = document.getElementById("newChatBtn");
const suggestions = document.getElementById("suggestions");
const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");
const statusText = document.getElementById("statusText");

let history = JSON.parse(localStorage.getItem("nova-history") || "[]");

function saveHistory() {
  localStorage.setItem("nova-history", JSON.stringify(history.slice(-40)));
}

function escapeHTML(str) {
  return str.replace(/[&<>"']/g, ch => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;"
  }[ch]));
}

function addMessage(role, text, save = true) {
  const row = document.createElement("div");
  row.className = `message ${role}`;

  if (role === "bot") {
    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "AI";
    row.appendChild(avatar);
  }

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.innerHTML = escapeHTML(text);
  row.appendChild(bubble);
  messagesEl.appendChild(row);
  messagesEl.scrollTop = messagesEl.scrollHeight;

  if (save) {
    history.push({ role, text });
    saveHistory();
  }
}

function addTyping() {
  const row = document.createElement("div");
  row.className = "message bot";
  row.id = "typingMessage";
  row.innerHTML = `
    <div class="avatar">AI</div>
    <div class="bubble typing">Nova está escribiendo...</div>
  `;
  messagesEl.appendChild(row);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function removeTyping() {
  document.getElementById("typingMessage")?.remove();
}

function localAI(message) {
  const text = message.toLowerCase();

  if (text.includes("hola") || text.includes("buenas")) {
    return "¡Hola! 👋 ¿Qué quieres hacer hoy?";
  }

  if (text.includes("juego") || text.includes("videojuego")) {
    return "Podemos crear un videojuego web. Por ejemplo: acción, aventura, carreras, terror o disparos. Dime qué tipo de juego quieres y te ayudo a diseñarlo.";
  }

  if (text.includes("matem")) {
    return "Claro. Escríbeme el problema de matemáticas y lo resolvemos paso a paso.";
  }

  if (text.includes("quien eres") || text.includes("qué eres") || text.includes("que eres")) {
    return "Soy Nova IA, un asistente de chat creado para esta página web.";
  }

  if (text.includes("gracias")) {
    return "¡De nada! 😊";
  }

  return `Entendí tu mensaje: “${message}”.\n\nAhora mismo estoy funcionando en modo demo local. Para responder como una IA real, conecta esta página a un servidor de IA usando la sección indicada en script.js.`;
}

/*
  CONEXIÓN A UNA IA REAL
  ----------------------
  GitHub Pages es un sitio estático. NO guardes una API key aquí porque cualquier
  visitante podría verla.

  Cuando tengas un backend seguro, reemplaza localAI() por una llamada como:

  async function realAI(message) {
    const response = await fetch("https://TU-BACKEND.com/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, history })
    });

    if (!response.ok) throw new Error("Error del servidor");
    const data = await response.json();
    return data.reply;
  }

  Después, en sendMessage(), cambia:
      const reply = localAI(text);
  por:
      const reply = await realAI(text);
*/

async function sendMessage(text) {
  text = text.trim();
  if (!text) return;

  suggestions.style.display = "none";
  addMessage("user", text);
  input.value = "";
  resizeInput();

  sendBtn.disabled = true;
  statusText.textContent = "Pensando...";
  addTyping();

  try {
    await new Promise(resolve => setTimeout(resolve, 450));
    const reply = localAI(text);
    removeTyping();
    addMessage("bot", reply);
  } catch (err) {
    removeTyping();
    addMessage("bot", "Ocurrió un error. Inténtalo otra vez.");
    console.error(err);
  } finally {
    sendBtn.disabled = false;
    statusText.textContent = "Lista para ayudarte";
    input.focus();
  }
}

function resizeInput() {
  input.style.height = "auto";
  input.style.height = Math.min(input.scrollHeight, 160) + "px";
}

form.addEventListener("submit", e => {
  e.preventDefault();
  sendMessage(input.value);
});

input.addEventListener("input", resizeInput);

input.addEventListener("keydown", e => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage(input.value);
  }
});

suggestions.addEventListener("click", e => {
  const btn = e.target.closest("button[data-prompt]");
  if (btn) sendMessage(btn.dataset.prompt);
});

newChatBtn.addEventListener("click", () => {
  history = [];
  localStorage.removeItem("nova-history");
  messagesEl.innerHTML = "";
  addMessage("bot", "¡Nuevo chat iniciado! ¿En qué te ayudo?", false);
  suggestions.style.display = "flex";
  sidebar.classList.remove("open");
});

menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

if (history.length) {
  messagesEl.innerHTML = "";
  history.forEach(item => addMessage(item.role, item.text, false));
  suggestions.style.display = "none";
}
