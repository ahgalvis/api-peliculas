const Pelicula = require("../models/Pelicula");

// Obtener todas las películas
exports.getPeliculas = async (req, res) => {
  try {
    const peliculas = await Pelicula.find();
    res.json(peliculas);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener películas" });
  }
};

// Crear una nueva película
exports.createPelicula = async (req, res) => {
  try {
    const nuevaPelicula = new Pelicula(req.body);
    await nuevaPelicula.save();
    res.status(201).json(nuevaPelicula);
  } catch (error) {
    res.status(400).json({ error: "Error al crear película" });
  }
};

// Obtener una película por ID
exports.getPeliculaById = async (req, res) => {
  try {
    const pelicula = await Pelicula.findById(req.params.id);
    if (!pelicula) return res.status(404).json({ error: "Película no encontrada" });
    res.json(pelicula);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener película" });
  }
};

// Actualizar película
exports.updatePelicula = async (req, res) => {
  try {
    const pelicula = await Pelicula.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!pelicula) return res.status(404).json({ error: "Película no encontrada" });
    res.json(pelicula);
  } catch (error) {
    res.status(400).json({ error: "Error al actualizar película" });
  }
};

// Eliminar película
exports.deletePelicula = async (req, res) => {
  try {
    const pelicula = await Pelicula.findByIdAndDelete(req.params.id);
    if (!pelicula) return res.status(404).json({ error: "Película no encontrada" });
    res.json({ mensaje: "Película eliminada" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar película" });
  }
};
