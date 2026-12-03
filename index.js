
// Importar dependencias
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

// Crear aplicación Express
const app = express();

// Configurar puerto
const PORT = process.env.PUERTO || 8080;

// Middleware para recibir JSON
app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
    res.send('¡Bienvenido a FrutiStock! El servidor funciona correctamente.');
});

// Ruta para verificar el estado del servidor
app.get('/estado', (req, res) => {
    res.json({
        mensaje: 'Servidor funcionando correctamente',
        puerto: PORT,
        baseDatos: mongoose.connection.readyState === 1
            ? 'Conectada'
            : 'Desconectada'
    });
});

// Conectar MongoDB e iniciar servidor
async function iniciarServidor() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log('Conexión exitosa a MongoDB Atlas');

        app.listen(PORT, () => {
            console.log(`Servidor FrutiStock ejecutándose en el puerto ${PORT}`);
            console.log(`Dirección: http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('Error al iniciar el servidor:', error.message);
        process.exit(1);
    }
}

// Ejecutar servidor
iniciarServidor();
