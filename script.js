// Elementos del chatbot
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatMessages = document.getElementById("chat-messages");

// Respuestas predefinidas

const responses = {
    "hola": "¡Hola! ¿Cómo estás?",
    "buenos días": "¡Buenos días! ¿En qué puedo ayudarte?",
    "buenos dias": "¡Buenos días! ¿En qué puedo ayudarte?",
    "buenas tardes": "¡Buenas tardes! ¿En qué puedo ayudarte?",
    "buenas noches": "¡Buenas noches! ¿En qué puedo ayudarte?",
    "bien": "¡Me alegra! ¿En qué puedo ayudarte?",
    "muy bien": "¡Qué bueno! ¿En qué puedo ayudarte?",
    "bien gracias": "¡Me alegra saberlo! ¿En qué puedo ayudarte?",
    "bien, gracias": "¡Me alegra saberlo! ¿En qué puedo ayudarte?",
    "mal": "Lo siento. Espero que tu día mejore.",
    "más o menos": "Espero que tu día mejore. ¿Puedo ayudarte en algo?",
    "mas o menos": "Espero que tu día mejore. ¿Puedo ayudarte en algo?",

    "adiós": "¡Adiós! Que tengas un buen día.",
    "adios": "¡Adiós! Que tengas un buen día.",
    "hasta luego": "¡Adiós! Que tengas un buen día.",

    "cómo estás": "Estoy bien, gracias por preguntar.",
    "cómo estás?": "Estoy bien, gracias por preguntar.",
    "¿cómo estás?": "Estoy bien, gracias por preguntar.",
    "como estas": "Estoy bien, gracias por preguntar.",
    "como estas?": "Estoy bien, gracias por preguntar.",
    "cómo estas?": "Estoy bien, gracias por preguntar.",
    "¿como estas?": "Estoy bien, gracias por preguntar.",

    "qué puedes hacer": "Puedo responder preguntas sobre El Buen Mandado.",
    "qué puedes hacer?": "Puedo responder preguntas sobre El Buen Mandado.",
    "¿qué puedes hacer?": "Puedo responder preguntas sobre El Buen Mandado.",
    "que puedes hacer": "Puedo responder preguntas sobre El Buen Mandado.",
    "que puedes hacer?": "Puedo responder preguntas sobre El Buen Mandado.",

    "qué venden": "Tenemos abarrotes, frutas, verduras y lácteos.",
    "qué venden?": "Tenemos abarrotes, frutas, verduras y lácteos.",
    "¿qué venden?": "Tenemos abarrotes, frutas, verduras y lácteos.",
    "que venden": "Tenemos abarrotes, frutas, verduras y lácteos.",
    "que venden?": "Tenemos abarrotes, frutas, verduras y lácteos.",
    "qué productos tienen": "Tenemos abarrotes, frutas, verduras y lácteos.",
    "productos": "Tenemos abarrotes, frutas, verduras y lácteos.",

    "cómo comprar": "Selecciona tus productos, agrégalos al carrito y confirma tu pedido.",
    "cómo comprar?": "Selecciona tus productos, agrégalos al carrito y confirma tu pedido.",
    "¿cómo comprar?": "Selecciona tus productos, agrégalos al carrito y confirma tu pedido.",
    "como comprar": "Selecciona tus productos, agrégalos al carrito y confirma tu pedido.",
    "como comprar?": "Selecciona tus productos, agrégalos al carrito y confirma tu pedido.",
    "cómo hago un pedido": "Selecciona tus productos, agrégalos al carrito y confirma tu pedido.",

    "hacen entregas": "El Buen Mandado ofrece servicio de despensa a domicilio.",
    "hacen entregas?": "El Buen Mandado ofrece servicio de despensa a domicilio.",
    "¿hacen entregas?": "El Buen Mandado ofrece servicio de despensa a domicilio.",
    "tienen servicio a domicilio": "El Buen Mandado ofrece servicio de despensa a domicilio.",
    "envíos": "El Buen Mandado ofrece servicio de despensa a domicilio.",
    "envios": "El Buen Mandado ofrece servicio de despensa a domicilio.",

    "hay descuentos": "¡Obtén un 10% de descuento en tu primera compra!",
    "hay descuentos?": "¡Obtén un 10% de descuento en tu primera compra!",
    "¿hay descuentos?": "¡Obtén un 10% de descuento en tu primera compra!",
    "tienen descuentos": "¡Obtén un 10% de descuento en tu primera compra!",
    "promociones": "¡Obtén un 10% de descuento en tu primera compra!",
    "descuentos": "¡Obtén un 10% de descuento en tu primera compra!",

    "gracias": "¡De nada! Estoy para ayudarte.",
    "muchas gracias": "¡De nada! Estoy para ayudarte.",
    "gracias!": "¡De nada! Estoy para ayudarte."
};

// Generar la respuesta del chatbot
function getBotResponse(message) {
    const text = message.toLowerCase().trim();

    if (Object.hasOwn(responses, text)) {
        return responses[text];
    }

    return "Lo siento, no entendí tu pregunta.";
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