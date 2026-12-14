
 // @vitest-environment jsdom

import {
    describe,
    test,
    expect,
    beforeEach,
    afterEach,
    vi
} from "vitest";


// Preparar el HTML que necesita el chat
function createDOM() {

    document.body.innerHTML = `
        <form id="chat-form">
            <input id="message-input" />
            <button id="send-button">Enviar</button>
        </form>

        <div id="messages"></div>
        <div id="chat-status"></div>
    `;
}


describe("Funcionamiento del chat", () => {

    beforeEach(() => {

        createDOM();

        // Reiniciar los módulos antes de cada prueba
        vi.resetModules();

    });

    afterEach(() => {

        vi.unstubAllGlobals();

    });


    test("Debe enviar un mensaje y mostrar la respuesta de Batman", async () => {

        // Simular la respuesta del servidor
        const mockFetch = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => ({
                reply: "Soy Batman. ¿Qué necesitás?"
            })
        });

        // Reemplazar fetch por nuestra simulación
        vi.stubGlobal("fetch", mockFetch);

        // Importar e iniciar el chat
        const { initChat } = await import("../src/chat.js");

        initChat();

        // Escribir un mensaje
        const input = document.querySelector("#message-input");

        input.value = "Hola Batman";

        // Enviar el formulario
        const form = document.querySelector("#chat-form");

        form.dispatchEvent(
            new Event("submit", {
                bubbles: true,
                cancelable: true
            })
        );

        // Esperar la respuesta simulada
        await vi.waitFor(() => {

            expect(
                document.querySelector("#messages").textContent
            ).toContain("Soy Batman");

        });

        // Comprobar que se llamó a fetch
        expect(mockFetch).toHaveBeenCalledOnce();

        // Comprobar que se envió el mensaje correcto
        const request = JSON.parse(mockFetch.mock.calls[0][1].body);

        expect(request.message).toBe("Hola Batman");

        // Comprobar que se mostró la respuesta
        expect(
            document.querySelector("#messages").textContent
        ).toContain("Soy Batman");

    });


    test("Debe mostrar un error si falla la comunicación", async () => {

        // Simular un error del servidor
        const mockFetch = vi.fn().mockResolvedValue({
            ok: false
        });

        vi.stubGlobal("fetch", mockFetch);

        const { initChat } = await import("../src/chat.js");

        initChat();

        const input = document.querySelector("#message-input");

        input.value = "Hola Batman";

        const form = document.querySelector("#chat-form");

        form.dispatchEvent(
            new Event("submit", {
                bubbles: true,
                cancelable: true
            })
        );

        // Esperar a que aparezca el mensaje de error
        await vi.waitFor(() => {

            expect(
                document.querySelector("#chat-status").textContent
            ).toContain("No pude comunicarme");

        });

        expect(mockFetch).toHaveBeenCalledOnce();

    });

});
