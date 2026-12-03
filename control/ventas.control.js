const Venta = require('../modelo/ventas.model');

// POST /venta/alta - Crear venta calculando el total
const alta = async (req, res) => {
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
    res.status(200).json({ venta: ventaGuardada });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al registrar la venta', error: error.message });
  }
};

// GET /venta/buscar - Consultar todas las ventas con .populate()
const buscar = async (req, res) => {
  try {
    const ventas = await Venta.find()
      .populate('usuario', 'nombre correo email')
      .populate('fruta', 'nombre categoria precio');

    res.status(200).json({ ventas });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener las ventas', error: error.message });
  }
};

module.exports = {
  alta,
  buscar
};