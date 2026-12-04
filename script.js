// Elementos del chatbot
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatMessages = document.getElementById("chat-messages");

// Respuestas predefinidas
const responses = {
    "hola": "¡Hola! ¿Cómo estás?",
    "buenos dias": "¡Buenos días! ¿En qué puedo ayudarte?",
    "buenas tardes": "¡Buenas tardes! ¿En qué puedo ayudarte?",
    "buenas noches": "¡Buenas noches! ¿En qué puedo ayudarte?",

    "bien": "¡Me alegra! ¿En qué puedo ayudarte?",
    "muy bien": "¡Qué bueno! ¿En qué puedo ayudarte?",
    "bien gracias": "¡Me alegra saberlo! ¿En qué puedo ayudarte?",
    "mal": "Lo siento. Espero que tu día mejore.",
    "mas o menos": "Espero que tu día mejore. ¿Puedo ayudarte en algo?",

    "adios": "¡Adiós! Que tengas un buen día.",
    "hasta luego": "¡Adiós! Que tengas un buen día.",

    "como estas": "Estoy bien, gracias por preguntar.",

    "que puedes hacer": "Puedo responder preguntas sobre El Buen Mandado.",

    "que venden": "Tenemos abarrotes, frutas, verduras y lácteos.",
    "que productos tienen": "Tenemos abarrotes, frutas, verduras y lácteos.",
    "productos": "Tenemos abarrotes, frutas, verduras y lácteos.",

    "como comprar": "Selecciona tus productos, agrégalos al carrito y confirma tu pedido.",
    "como hago un pedido": "Selecciona tus productos, agrégalos al carrito y confirma tu pedido.",

    "hacen entregas": "El Buen Mandado ofrece servicio de despensa a domicilio.",
    "tienen servicio a domicilio": "El Buen Mandado ofrece servicio de despensa a domicilio.",
    "envios": "El Buen Mandado ofrece servicio de despensa a domicilio.",

    "hay descuentos": "¡Obtén un 10% de descuento en tu primera compra!",
    "tienen descuentos": "¡Obtén un 10% de descuento en tu primera compra!",
    "promociones": "¡Obtén un 10% de descuento en tu primera compra!",
    "descuentos": "¡Obtén un 10% de descuento en tu primera compra!",

    "gracias": "¡De nada! Estoy para ayudarte.",
    "muchas gracias": "¡De nada! Estoy para ayudarte."
};

// Generar la respuesta del chatbot
function getBotResponse(message) {
    const normalizedMessage = message
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[¿?¡!.,]/g, "")
        .trim();

    if (Object.hasOwn(responses, normalizedMessage)) {
        return responses[normalizedMessage];
    }

    return "Lo siento, no entendí tu pregunta. ¿Puedes escribirla de otra manera?";
}

// Agregar mensajes a la conversación
function addMessage(message, type) {
    const messageElement = document.createElement("div");

    messageElement.classList.add("message", type);
    messageElement.textContent = message;

    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Enviar el mensaje del usuario
function sendMessage(event) {
    event.preventDefault();

    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    addMessage(message, "user-message");

    const response = getBotResponse(message);

    addMessage(response, "bot-message");

    userInput.value = "";
    userInput.focus();
}

// Evento para enviar mensajes
chatForm.addEventListener("submit", sendMessage);