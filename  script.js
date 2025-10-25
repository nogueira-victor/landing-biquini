// Abrir/fechar chat
const chatBubble = document.getElementById("chat-bubble");
const chatBox = document.getElementById("chat-box");
chatBubble.addEventListener("click", () => chatBox.classList.toggle("hidden"));

// Enviar mensagem
const sendBtn = document.getElementById("send-btn");
const chatInput = document.getElementById("chat-input");
const chatMessages = document.getElementById("chat-messages");

async function sendMessage() {
  const msg = chatInput.value.trim();
  if (!msg) return;

  addMessage(msg, "user");
  chatInput.value = "";

  // Envia para o webhook (substitua pelo seu link real)
  const webhookURL = "https://link_do_seu_webhook";
  const chatId = Date.now();

  try {
    const res = await fetch(webhookURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        human_message: msg
      })
    });
    const data = await res.json();
    addMessage(data.response || "Nossa consultora responderá em breve 💬", "bot");
  } catch (err) {
    addMessage("Erro ao conectar com a IA 😔", "bot");
  }
}

function addMessage(text, sender) {
  const div = document.createElement("div");
  div.classList.add("message", sender);
  div.textContent = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

sendBtn.addEventListener("click", sendMessage);
chatInput.addEventListener("keypress", e => {
  if (e.key === "Enter") sendMessage();
});
