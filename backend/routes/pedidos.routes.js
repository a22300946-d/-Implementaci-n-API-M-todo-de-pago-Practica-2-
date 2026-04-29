const express = require('express');
const router = express.Router();
const pedidosController = require('../controllers/pedidos.controller');

router.post('/crear', pedidosController.crearPedido);

module.exports = router;