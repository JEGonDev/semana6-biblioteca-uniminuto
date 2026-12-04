const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const express = require('express');
const mysql = require('mysql2');

const app = express();
const port = process.env.PORT || 3000;

// Configura la conexión a la base de datos usando variables de entorno
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// Conecta con el motor MySQL / MariaDB
db.connect((err) => {
  if (err) {
    console.error('Error al conectar a la base de datos:', err);
    throw err;
  }
  console.log('Conexión a la base de datos MySQL exitosa');
});

// Middleware nativo de Express para interpretar cuerpos JSON
app.use(express.json());

// Expone únicamente los archivos públicos del frontend (index.html y conexion.js)
app.use(express.static(path.join(__dirname, '..', 'public')));

// Ruta POST de la API para registrar un préstamo de libro
app.post('/api/registrar_prestamo', (req, res) => {
  const { nombre, titulo, fecha_prestamo, fecha_devolucion } = req.body;

  const sql = 'INSERT INTO prestamos (nombre, titulo, fecha_prestamo, fecha_devolucion) VALUES (?, ?, ?, ?)';
  const values = [nombre, titulo, fecha_prestamo, fecha_devolucion];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error('Error al registrar el préstamo:', err);
      res.status(500).json({ success: false, message: 'Error al registrar el préstamo' });
    } else {
      console.log('Préstamo registrado con éxito');
      res.status(200).json({ success: true, message: 'Préstamo registrado con éxito' });
    }
  });
});

// Ruta GET de la API para listar todos los préstamos registrados
app.get('/api/prestamos', (req, res) => {
  const sql = "SELECT id, nombre, titulo, DATE_FORMAT(fecha_prestamo, '%Y-%m-%d') AS fecha_prestamo, DATE_FORMAT(fecha_devolucion, '%Y-%m-%d') AS fecha_devolucion FROM prestamos ORDER BY id DESC";

  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error al consultar los préstamos:', err);
      res.status(500).json({ success: false, message: 'Error al consultar los préstamos' });
    } else {
      res.status(200).json({ success: true, data: results });
    }
  });
});

app.listen(port, () => {
  console.log(`Servidor en ejecución en http://localhost:${port}`);
});