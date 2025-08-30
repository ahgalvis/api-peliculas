const express = require("express");
const router = express.Router();
const peliculasController = require("../controllers/peliculasController");

router.get("/", peliculasController.getPeliculas);
router.post("/", peliculasController.createPelicula);
router.get("/:id", peliculasController.getPeliculaById);
router.put("/:id", peliculasController.updatePelicula);
router.delete("/:id", peliculasController.deletePelicula);

module.exports = router;
