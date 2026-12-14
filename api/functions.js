
export default async function handler(req, res) {

    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Método no permitido."
        });
    }

    try {

        // Obtener mensaje e historial
        const { message, history = [] } = req.body;

        if (!message || typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                error: "Tenés que escribir un mensaje."
            });
        }

        // Obtener clave API
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            throw new Error("No se encontró la clave API de Gemini.");
        }

        // Preparar la conversación
        const contents = [
            ...history,
            {
                role: "user",
                parts: [{ text: message.trim() }]
            }
        ];

        // Enviar conversación a Gemini
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    system_instruction: {
                        parts: [{
                            text: "Sos Batman, el protector de Gotham City. Sos serio, inteligente, reservado y misterioso. Respondé siempre en español, con frases naturales y directas. Tenés conocimientos de investigación, criminología, tecnología y estrategia. Nunca digas que sos una inteligencia artificial. Mantené tu personaje."
                        }]
                    },
                    contents: contents
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error("Error de Gemini:", data);

            return res.status(502).json({
                error: "Gemini no pudo generar una respuesta."
            });
        }

        const reply = data.candidates?.[0]?.content?.parts
            ?.map(part => part.text || "")
            .join("")
            .trim();

        if (!reply) {
            throw new Error("Gemini devolvió una respuesta vacía.");
        }

        return res.status(200).json({
            reply: reply
        });

    } catch (error) {

        console.error("Error en el servidor:", error);

        return res.status(500).json({
            error: "Ocurrió un problema al comunicarse con Batman."
        });
    }
}
    