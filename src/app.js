require('dotenv').config();
const express = require('express');
const path = require('path');
const db = require('./database');

const app = express();

// Archivos estáticos
app.use(express.static(path.join(__dirname, '../public')));

// Página principal
app.get('/', async (req, res) => {
  try {
    const [autos] = await db.query('SELECT * FROM autos');

    let filas = autos.map(auto => `
      <tr>
        <td>${auto.marca}</td>
        <td>${auto.modelo}</td>
        <td>${auto.potencia} HP</td>
        <td>${auto.color}</td>
      </tr>
    `).join('');

    res.send(`
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <title>Lista de Autos</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background: #0f172a;
            color: white;
            padding: 40px;
          }
          h1 {
            color: #38bdf8;
            text-align: center;
          }
          table {
            width: 70%;
            margin: auto;
            border-collapse: collapse;
            background: #1e293b;
            border-radius: 10px;
            overflow: hidden;
          }
          th, td {
            padding: 12px;
            text-align: center;
          }
          th {
            background: #334155;
          }
          tr:nth-child(even) {
            background: #273449;
          }
        </style>
      </head>
      <body>
        <h1>🚗 Base de Datos de Autos</h1>
        <table>
          <tr>
            <th>Marca</th>
            <th>Modelo</th>
            <th>Potencia</th>
            <th>Color</th>
          </tr>
          ${filas}
        </table>
      </body>
      </html>
    `);
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al obtener los autos');
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:3000`);
});
