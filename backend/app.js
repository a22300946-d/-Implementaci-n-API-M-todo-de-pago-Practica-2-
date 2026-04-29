const express = require('express');
const cors = require('cors');
const productosRoutes = require('./routes/productos.routes');
const pedidosRoutes = require('./routes/pedidos.routes');


const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', productosRoutes);
app.use('/api/pedidos', pedidosRoutes);

module.exports = app;