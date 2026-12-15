
# 🦇 Batman Chat

Aplicación web interactiva que permite conversar con Batman mediante inteligencia artificial.

El proyecto fue desarrollado como parte del Proyecto Integrador 3, utilizando una arquitectura SPA (Single Page Application), JavaScript y la API de Google Gemini.

## 🎯 Descripción

Batman Chat permite al usuario enviar mensajes y recibir respuestas de Batman, manteniendo el contexto de la conversación durante la sesión.

El personaje está configurado para responder en español, con una personalidad seria, inteligente, reservada y misteriosa.

## 🛠️ Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Node.js
- API de Google Gemini
- Vercel Serverless Functions
- Vitest
- jsdom
- Git y GitHub

## 📁 Estructura del proyecto

```text
batman-chat/
├── api/
│   └── functions.js
├── src/
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   ├── chat.js
│   └── utils.js
├── test/
│   ├── app.test.js
│   └── utils.test.js
├── .env
├── .env.example
├── .gitignore
├── package.json
├── vercel.json
└── README.md
```

## 🚀 Instalación

1. Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

2. Entrar en la carpeta:

```bash
cd batman-chat
```

3. Instalar las dependencias:

```bash
npm install
```

4. Crear un archivo `.env` en la raíz del proyecto y agregar la clave de Gemini:

```env
GEMINI_API_KEY=tu_clave_de_gemini
```

5. Iniciar el servidor local:

```bash
npx vercel dev
```

6. Abrir en el navegador:

```text
http://localhost:3000
```

## 🔑 Variables de entorno

El proyecto utiliza una variable de entorno para proteger la clave de acceso a Google Gemini.

```env
GEMINI_API_KEY=tu_clave_de_gemini
```

El archivo `.env` no debe subirse a GitHub.

Se incluye `.env.example` como referencia para configurar el proyecto.

## 🧪 Pruebas

Para ejecutar las pruebas automatizadas:

```bash
npm test
```

Las pruebas verifican funciones auxiliares y el comportamiento de la navegación entre las diferentes vistas.

## 🌐 Demo

https://batman-chat-77sg.vercel.app/

## 📸 Capturas de pantalla

### Página de inicio
![Página de inicio](capturas/inicio.png)

### Chat con Batman
![Chat con Batman](capturas/chat.png)

### Página Acerca de
![Página Acerca de](capturas/acerca-de.png)

## 🤖 Uso de inteligencia artificial

Se utilizó ChatGPT como herramienta de apoyo durante el desarrollo del proyecto.

Se utilizó para:

- Comprender conceptos de JavaScript y arquitectura SPA.
- Recibir explicaciones sobre navegación mediante History API.
- Resolver dudas sobre HTML, CSS y diseño responsive.
- Implementar la comunicación con la API de Gemini.
- Comprender el funcionamiento de las funciones serverless.
- Crear y revisar pruebas automatizadas.
- Documentar el proyecto.

La implementación, las pruebas y las modificaciones fueron realizadas y verificadas durante el proceso de desarrollo.

## 👨‍💻 Autor

Proyecto desarrollado por Pablo Tulian.
