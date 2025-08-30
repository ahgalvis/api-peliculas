const mongoose = require("mongoose");

const peliculaSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true,
  },
  director: {
    type: String,
    required: true,
  },
  genero: {
    type: String,
    required: true,
  },
  anio: {
    type: Number,
    required: true,
  },
  duracion: {
    type: Number, // minutos
    required: true,
  },
});

module.exports = mongoose.model("Pelicula", peliculaSchema);

