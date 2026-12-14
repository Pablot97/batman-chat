
import {
    cleanMessage,
    isValidMessage,
    formatMessage
} from "./utils.js";

// Historial de la conversación
const conversationHistory = [];

// Seleccionar elementos HTML
const chatForm = document.querySelector("#chat-form");
const messageInput = document.querySelector("#message-input");
const messagesContainer = document.querySelector("#messages");
const chatStatus = document.querySelector("#chat-status");
const sendButton = document.querySelector("#send-button");


// 1. MOSTRAR MENSAJES
function displayMessage(text, sender) {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add("message");

    if (sender === "user") {
        messageDiv.classList.add("user-message");
    } else {
        messageDiv.classList.add("batman-message");
    }

    const paragraph = document.createElement("p");
    paragraph.textContent = text;

    messageDiv.appendChild(paragraph);
    messagesContainer.appendChild(messageDiv);

    // Bajar automáticamente hasta el último mensaje
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}


// 2. MOSTRAR ESTADO DE CARGA
function showLoading() {

    chatStatus.textContent = "🦇 Batman está investigando...";

    chatStatus.classList.add("loading");
    chatStatus.classList.remove("error");
}


// 3. LIMPIAR ESTADOS
function clearStatus() {

    chatStatus.textContent = "";

    chatStatus.classList.remove("loading");
    chatStatus.classList.remove("error");
}


// 4. ENVIAR MENSAJE AL SERVIDOR
async function sendMessage(message) {

    try {

        showLoading();

        sendButton.disabled = true;
        messageInput.disabled = true;

        const response = await fetch("/api/functions", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message,
                history: conversationHistory.slice(0, -1)
            })
        });

        if (!response.ok) {
            throw new Error("Error al comunicarse con el servidor.");
        }

        const data = await response.json();

        if (!data.reply) {
            throw new Error("Batman no devolvió una respuesta válida.");
        }

        // Guardar respuesta de Batman
        conversationHistory.push({
            role: "model",
            parts: [{ text: data.reply }]
        });

        displayMessage(data.reply, "batman");

        clearStatus();

    } catch (error) {

        console.error("Error al enviar el mensaje:", error);

        chatStatus.textContent =
            "No pude comunicarme con Batman. Intentá nuevamente.";

        chatStatus.classList.add("error");
        chatStatus.classList.remove("loading");

    } finally {

        sendButton.disabled = false;
        messageInput.disabled = false;

        messageInput.focus();
    }
}


// 5. PROCESAR EL FORMULARIO
function handleChatSubmit(event) {

    event.preventDefault();

    const message = cleanMessage(messageInput.value);

    if (!isValidMessage(message)) {
        return;
    }

    // Preparar mensaje del usuario
    const formattedMessage = formatMessage(message);

    // Guardar mensaje en el historial
    conversationHistory.push({
        role: "user",
        parts: [{ text: formattedMessage.content }]
    });

    // Mostrar mensaje en pantalla
    displayMessage(message, "user");

    // Limpiar campo de texto
    messageInput.value = "";

    // Enviar mensaje a Gemini
    sendMessage(message);
}


// 6. INICIAR EL CHAT
export function initChat() {

    if (!chatForm) {
        return;
    }

    chatForm.addEventListener("submit", handleChatSubmit);
}
