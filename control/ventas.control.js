const Venta = require('../modelo/ventas.model');

// Crear una nueva venta calculando el total
const crearVenta = async (req, res) => {
  try {
    const { usuario, fruta, cantidad, precioUnitario } = req.body;
    const total = cantidad * precioUnitario;

    const nuevaVenta = new Venta({
      usuario,
      fruta,
      cantidad,
      precioUnitario,
      total
    });

    const ventaGuardada = await nuevaVenta.save();
    res.status(201).json(ventaGuardada);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al registrar la venta', error: error.message });
  }
};

// Obtener todas las ventas usando .populate()
const obtenerVentas = async (req, res) => {
  try {
    const ventas = await Venta.find()
      .populate('usuario', 'nombre correo') // Trae datos del usuario
      .populate('fruta', 'nombre precio');  // Trae datos de la fruta

    res.status(200).json(ventas);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener las ventas', error: error.message });
  }
};

module.exports = {
  crearVenta,
  obtenerVentas
};