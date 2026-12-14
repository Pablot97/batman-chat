
import { describe, test, expect } from "vitest";

import {
    cleanMessage,
    isValidMessage,
    formatMessage
} from "../src/utils.js";


describe("Funciones auxiliares", () => {

    test("Debe eliminar espacios al inicio y al final", () => {

        const result = cleanMessage("  Hola Batman  ");

        expect(result).toBe("Hola Batman");

    });


    test("Debe validar un mensaje correcto", () => {

        const result = isValidMessage("Hola Batman");

        expect(result).toBe(true);

    });


    test("Debe rechazar un mensaje vacío", () => {

        const result = isValidMessage("   ");

        expect(result).toBe(false);

    });


    test("Debe transformar un mensaje en un objeto", () => {

        const result = formatMessage("Hola Batman");

        expect(result).toEqual({
            role: "user",
            content: "Hola Batman"
        });

    });

});
