const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Mock AI Logic
const getSmartResponse = (message) => {
    const msg = message.toLowerCase();
    if (msg.includes('hola') || msg.includes('hello')) {
        return "¡Hola! Soy tu asistente inteligente. ¿En qué puedo ayudarte hoy?";
    } else if (msg.includes('quien eres') || msg.includes('who are you')) {
        return "Soy un Chatbot inteligente diseñado con Node.js y Express para brindarte una experiencia premium.";
    } else if (msg.includes('clima') || msg.includes('weather')) {
        return "Actualmente no tengo acceso a datos en tiempo real, pero puedo decirte que el clima para innovar es perfecto.";
    } else if (msg.includes('adios') || msg.includes('bye')) {
        return "¡Hasta luego! Ha sido un placer conversar contigo.";
    } else {
        return `Has dicho: "${message}". Es un tema interesante. ¿Podrías contarme más al respecto?`;
    }
};

// Routes
app.post('/api/chat', (req, res) => {
    const { message } = req.body;
    
    if (!message) {
        return res.status(400).json({ error: 'Mensaje no proporcionado' });
    }

    // Simulate AI processing time
    setTimeout(() => {
        const response = getSmartResponse(message);
        res.json({ response });
    }, 800);
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
