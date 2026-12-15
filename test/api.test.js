import {
    describe,
    test,
    expect,
    beforeEach,
    afterEach,
    vi
} from "vitest";

import handler from "../api/functions.js";

function createResponse() {
    const res = {};

    res.status = vi.fn().mockReturnValue(res);
    res.json = vi.fn().mockReturnValue(res);

    return res;
}

let originalApiKey;

describe("Función de API de Batman", () => {

    beforeEach(() => {
        originalApiKey = process.env.GEMINI_API_KEY;
        process.env.GEMINI_API_KEY = "clave-de-prueba";
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        vi.restoreAllMocks();

        if (originalApiKey === undefined) {
            delete process.env.GEMINI_API_KEY;
        } else {
            process.env.GEMINI_API_KEY = originalApiKey;
        }
    });

    test("Debe rechazar métodos que no sean POST", async () => {
        const req = {
            method: "GET",
            body: {}
        };

        const res = createResponse();

        await handler(req, res);

        expect(res.status).toHaveBeenCalledWith(405);
        expect(res.json).toHaveBeenCalledWith({
            error: "Método no permitido."
        });
    });

    test("Debe rechazar un mensaje vacío", async () => {
        const req = {
            method: "POST",
            body: {
                message: "   "
            }
        };

        const res = createResponse();

        await handler(req, res);

        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({
            error: "Tenés que escribir un mensaje."
        });
    });

    test("Debe devolver la respuesta de Gemini cuando funciona correctamente", async () => {
        const fakeFetch = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => ({
                candidates: [
                    {
                        content: {
                            parts: [
                                { text: "Soy Batman." }
                            ]
                        }
                    }
                ]
            })
        });

        vi.stubGlobal("fetch", fakeFetch);

        const req = {
            method: "POST",
            body: {
                message: "Hola Batman",
                history: []
            }
        };

        const res = createResponse();

        await handler(req, res);

        expect(fakeFetch).toHaveBeenCalledOnce();
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            reply: "Soy Batman."
        });
    });

    test("Debe devolver un error 502 si Gemini falla", async () => {
        const fakeFetch = vi.fn().mockResolvedValue({
            ok: false,
            json: async () => ({
                error: {
                    message: "Error simulado"
                }
            })
        });

        vi.stubGlobal("fetch", fakeFetch);

        const req = {
            method: "POST",
            body: {
                message: "Hola Batman",
                history: []
            }
        };

        const res = createResponse();

        await handler(req, res);

        expect(res.status).toHaveBeenCalledWith(502);
        expect(res.json).toHaveBeenCalledWith({
            error: "Gemini no pudo generar una respuesta."
        });
    });
});