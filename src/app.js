require("dotenv").config();
const express = require("express");
const conectarDB = require("./config/db");

const app = express();

// Conexión DB
conectarDB();

// Middleware
app.use(express.json());

// Rutas
app.use("/api/peliculas", require("./routes/peliculas"));

// Puerto
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`));
