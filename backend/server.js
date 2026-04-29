const express = require('express');
const cors = require('cors');

const paypalRoutes = require('./routes/paypal.routes');
const productosRoutes = require('./routes/productos.routes');

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 PRODUCTOS (ajustado a tu ruta actual)
app.use('/api', productosRoutes);
// esto hará que funcione: /api/productos

// 🔥 PAYPAL (lo dejamos limpio)
app.use('/api/paypal', paypalRoutes);

app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});