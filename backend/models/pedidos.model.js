const db = require('../config/db');

const Pedido = {
  crearPedido: async (usuario_id, total) => {
    const [result] = await db.query(
      "INSERT INTO pedidos (usuario_id, total) VALUES (?, ?)",
      [usuario_id, total]
    );
    return result.insertId;
  }
};

module.exports = Pedido;