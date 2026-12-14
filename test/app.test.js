// @vitest-environment jsdom

import { describe, test, expect, beforeEach, vi } from "vitest";

// Simular los elementos HTML
function createDOM() {

    document.body.innerHTML = `
        <section id="home-view" class="view"></section>
        <section id="chat-view" class="view" hidden></section>
        <section id="about-view" class="view" hidden></section>
    `;

}

// Importar la función que queremos probar
import { renderRoute } from "../src/app.js";


describe("Navegación de la aplicación", () => {

    beforeEach(() => {
        createDOM();
    });

    test("Debe mostrar la pantalla de inicio", () => {

        renderRoute("/home");

        expect(document.querySelector("#home-view").hidden).toBe(false);
        expect(document.querySelector("#chat-view").hidden).toBe(true);

    });

    test("Debe mostrar la pantalla de chat", () => {

        renderRoute("/chat");

        expect(document.querySelector("#chat-view").hidden).toBe(false);
        expect(document.querySelector("#home-view").hidden).toBe(true);

    });

    test("Debe mostrar la pantalla acerca de", () => {

        renderRoute("/about");

        expect(document.querySelector("#about-view").hidden).toBe(false);
        expect(document.querySelector("#home-view").hidden).toBe(true);

    });

});
