const Pedido = require('../models/pedidos.model');

exports.crearPedido = async (req, res) => {
  const { usuario_id, productos, total } = req.body;

  try {
    // 1. Crear pedido
    const pedidoId = await Pedido.crearPedido(usuario_id, total);

    // 2. Guardar productos
    for (let producto of productos) {
      await Pedido.agregarDetalle(pedidoId, producto);
    }

    res.json({
      mensaje: "Pedido guardado correctamente",
      pedidoId
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al guardar pedido" });
  }
};