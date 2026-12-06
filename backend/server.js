const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const librosRoutes = require('./routes/librosRoutes');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/libros', librosRoutes);

app.listen(PORT, () => {
  console.log(`Servidor Biblioteca corriendo en http://localhost:${PORT}`);
});
