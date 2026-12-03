const Fruta = require('../modelo/Fruta');

exports.alta = async (req, res) => {
    try {
        const fruta = new Fruta(req.body);
        await fruta.save();

        res.status(200).json({
            mensaje: 'Fruta registrada',
            fruta
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.buscar = async (req, res) => {
    try {
        const frutas = await Fruta.find();
        res.status(200).json({ frutas });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.buscarEspecifico = async (req, res) => {
    try {
        const fruta = await Fruta.findById(req.params.id);
        if (!fruta) {
            return res.status(404).json({ mensaje: 'Fruta no encontrada' });
        }
        res.status(200).json({ fruta });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.actualizar = async (req, res) => {
    try {
        const fruta = await Fruta.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!fruta) {
            return res.status(404).json({ mensaje: 'Fruta no encontrada' });
        }

        res.status(200).json({ fruta });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.borrar = async (req, res) => {
    try {
        const fruta = await Fruta.findByIdAndDelete(req.params.id);

        if (!fruta) {
            return res.status(404).json({ mensaje: 'Fruta no encontrada' });
        }

        res.status(200).json({ mensaje: 'Fruta eliminada' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};