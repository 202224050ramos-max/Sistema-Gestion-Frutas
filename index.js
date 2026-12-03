// Importar dotenv para leer las variables de entorno
require('dotenv').config();

// Importar dependencias
const express = require('express');
const mongoose = require('mongoose');

// Crear aplicación Express
const app = express();

// Middleware para recibir datos JSON
app.use(express.json());

// Conectar con MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Atlas conectado correctamente');

        // Importar rutas de frutas
        const frutaRoutes = require('./routers/frutaRoutes');

        // Registrar rutas
        app.use('/fruta', frutaRoutes);

        // Iniciar servidor
        app.listen(8080, () => {
            console.log('Servidor conectado en puerto 8080');
        });

    })
    .catch((error) => {
        console.error('Error al conectar MongoDB Atlas:');
        console.error(error.message);
    });

