
import { initChat } from "./chat.js";

// ===============================
// 1. DEFINIR LAS RUTAS
// ===============================

const routes = {
    "/": "home-view",
    "/home": "home-view",
    "/chat": "chat-view",
    "/about": "about-view"
};


// ===============================
// 2. MOSTRAR LA VISTA CORRECTA
// ===============================

export function renderRoute(pathname) {
    const viewId = routes[pathname] || "home-view";

    const views = document.querySelectorAll(".view");

    views.forEach((view) => {
        view.hidden = view.id !== viewId;
    });
}


// ===============================
// 3. NAVEGAR ENTRE PANTALLAS
// ===============================

export function navigateTo(path) {
    if (!routes[path]) {
        path = "/home";
    }

    window.history.pushState({}, "", path);

    renderRoute(path);
}


// ===============================
// 4. DETECTAR CLICS EN LOS ENLACES
// ===============================

export function handleLinkClick(event) {
    const link = event.target.closest("a[data-link]");

    if (!link) {
        return;
    }

    const url = new URL(link.href);

    if (url.origin !== window.location.origin) {
        return;
    }

    const path = url.pathname;

    if (!routes[path]) {
        return;
    }

    event.preventDefault();

    navigateTo(path);
}


// ===============================
// 5. INICIAR EL ROUTER
// ===============================

export function initRouter() {
    document.addEventListener("click", handleLinkClick);

    window.addEventListener("popstate", () => {
        renderRoute(window.location.pathname);
    });

    const currentPath = window.location.pathname;

    if (!routes[currentPath]) {
        window.history.replaceState({}, "", "/home");
        renderRoute("/home");
    } else {
        renderRoute(currentPath);
    }
}


// ===============================
// 6. INICIAR LA APLICACIÓN
// ===============================

initRouter();

initChat();
