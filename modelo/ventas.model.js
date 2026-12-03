const mongoose = require('mongoose');

const ventaSchema = new mongoose.Schema({
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Usuario', // Confirmar con Chris si su modelo se llama 'Usuario' o 'Usuarios'
    required: true
  },
  fruta: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Fruta',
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