const mongoose = require('mongoose');

const ventaSchema = new mongoose.Schema({
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario', // Verifica si el modelo de Chris se llama 'Usuario' o 'Usuarios'
    required: true
  },
  fruta: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Fruta', // Verifica el nombre exacto del modelo de Frutas en el SDD
    required: true
  },
  cantidad: {
    type: Number,
    required: true,
    min: 1
  },
  precioUnitario: {
    type: Number,
    required: true,
    min: 0
  },
  total: {
    type: Number,
    default: 0
  },
  fecha: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Venta', ventaSchema);