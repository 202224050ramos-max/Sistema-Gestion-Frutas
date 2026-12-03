const express = require('express');
const router = express.Router();

const frutaController = require('../control/frutaController');

router.post('/alta', frutaController.alta);
router.get('/buscar', frutaController.buscar);
router.get('/buscarEspecifico/:id', frutaController.buscarEspecifico);
router.put('/actualizar/:id', frutaController.actualizar);
router.delete('/borrar/:id', frutaController.borrar);

module.exports = router;