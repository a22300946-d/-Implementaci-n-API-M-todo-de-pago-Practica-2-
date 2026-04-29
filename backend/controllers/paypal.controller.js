const {
  createPaypalOrder,
  capturePaypalOrder
} = require('../services/paypal.service');

async function createOrder(req, res) {
  try {
    const { items, total } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Carrito vacío' });
    }

    const order = await createPaypalOrder({ items, total });

    res.json({ id: order.id });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error creando orden' });
  }
}

const db = require('../config/db');

async function captureOrder(req, res) {
  try {
    const { orderId } = req.body;

    const data = await capturePaypalOrder(orderId);

    console.log("🔥 RESPUESTA PAYPAL:", JSON.stringify(data, null, 2));

    // 🔥 validar pago
    if (data.status !== "COMPLETED") {
      return res.status(400).json({ error: "Pago no completado" });
    }

    // 🔥 obtener total
    const total = parseFloat(
      data.purchase_units?.[0]?.payments?.captures?.[0]?.amount?.value || 0
    );

    const usuario_id = 1;

    if (total <= 0) {
      return res.status(400).json({ error: "Total inválido" });
    }

    // 🔥 INSERT CON CALLBACK (SIN PROMISE)
    db.query(
      "INSERT INTO pedidos (usuario_id, total) VALUES (?, ?)",
      [usuario_id, total],
      (err, result) => {
        if (err) {
          console.error(err);
          return res.status(500).json({ error: "Error al guardar pedido" });
        }

        res.json({
          ok: true,
          mensaje: "Pedido guardado correctamente",
          pedidoId: result.insertId,
          total,
          paypal: data
        });
      }
    );

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error capturando orden' });
  }
}

module.exports = {
  createOrder,
  captureOrder
};