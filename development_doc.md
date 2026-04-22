# Documento de Desarrollo: Smart Chatbot Web

Este documento detalla el proceso de desarrollo, arquitectura y manual de uso del software "Smart Chatbot", una aplicación web inteligente construida con Express.js.

## 1. Modelamiento de Software

### Diagrama de Casos de Uso
El sistema permite al usuario interactuar con un motor de inteligencia artificial (simulado) para obtener respuestas dinámicas.

```mermaid
useCaseDiagram
    actor User
    actor AI_Engine as "Servicio IA"

    package Sistema_Chatbot {
        usecase "Enviar Mensaje" as UC1
        usecase "Recibir Respuesta" as UC2
        usecase "Ver Historial" as UC3
        usecase "Procesar Lógica" as UC4
    }

    User --> UC1
    User --> UC2
    User --> UC3
    UC1 ..> UC4 : <<include>>
    UC4 --> AI_Engine
    AI_Engine --> UC4
    UC4 ..> UC2 : <<include>>
```

### Diagrama Arquitectónico
Se utiliza una arquitectura de **Cliente-Servidor** para asegurar la escalabilidad y separación de responsabilidades.

```mermaid
graph TD
    subgraph Frontend [Frontend - Web]
        UI[Interfaz de Usuario - HTML/CSS]
        JS[Lógica de Cliente - JavaScript]
    end

    subgraph Backend [Backend - Express.js]
        Router[Enrutador]
        Controller[Controlador de Chat]
        Service[Servicio de IA]
    end

    UI <--> JS
    JS -- "POST /api/chat" --> Router
    Router --> Controller
    Controller --> Service
    Service --> Controller
    Controller -- "JSON" --> JS
    JS --> UI
```

## 2. Tecnologías Utilizadas

- **Servidor**: [Express.js](https://expressjs.com/) (Framework de Node.js).
- **Interfaz**: HTML5 Semántico y CSS3 con técnicas de **Glassmorphism**.
- **Control de Versiones**: Git.
- **Fuentes**: Google Fonts (Outfit).

## 3. Características Premium

1. **Diseño Moderno**: Interfaz en modo oscuro con efectos de transparencia y desenfoque (Glassmorphism).
2. **Interactividad**: Animaciones suaves al enviar y recibir mensajes.
3. **Indicador de Escritura**: Simula el tiempo de procesamiento de la IA para una experiencia más natural.
4. **Responsive**: Adaptable a dispositivos móviles y escritorio.

## 4. Instrucciones de Instalación y Uso

### Requisitos Previos
- Node.js instalado en el sistema.
- Git instalado.

### Pasos para Ejecutar
1. **Clonar o descargar el proyecto**:
   ```bash
   # El proyecto ya ha sido inicializado en el directorio local
   cd smart-chatbot-express
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Iniciar el servidor**:
   ```bash
   npm start
   ```

4. **Acceder a la aplicación**:
   Abre tu navegador en `http://localhost:3000`.

## 5. Control de Versiones (Git)
El proyecto ha sido inicializado localmente. Puedes verificar el historial con:
```bash
git log
```

---
**Desarrollado por**: Antigravity AI
**Fecha**: Abril 2026
