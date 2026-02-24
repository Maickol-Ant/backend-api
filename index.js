const express = require('express');
const cors = require('cors');

require('dotenv').config();

const authRoutes = require('./routes/usuarios.routes');
const usuariosRoutes = require('./routes/usuarios.routes');
const idiomasRoutes = require('./routes/idiomas.routes');
const leccionesRoutes = require('./routes/lecciones.routes');
const progresoRoutes = require('./routes/progreso.routes');
const pagosRoutes = require('./routes/pagos.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensaje: 'API funcionando correctamente' });
});

app.use('/auth', authRoutes);
app.use('/usuarios', usuariosRoutes);
app.use('/idiomas', idiomasRoutes);
app.use('/lecciones', leccionesRoutes);
app.use('/progreso', progresoRoutes);
app.use('/pagos', pagosRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});