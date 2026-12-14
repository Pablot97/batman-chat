
// ===============================
// 1. LIMPIAR UN MENSAJE
// ===============================

export function cleanMessage(message) {
    return message.trim();
}


// ===============================
// 2. VALIDAR UN MENSAJE
// ===============================

export function isValidMessage(message) {
    return typeof message === "string" && message.trim().length > 0;
}


// ===============================
// 3. TRANSFORMAR EL MENSAJE
// ===============================

export function formatMessage(message) {
    return {
        role: "user",
        content: cleanMessage(message)
    };
}
