module.exports = app => {
    const peliculas = require("../controllers/pelicula.controller.js");
    const router = require("express").Router();

    router.post("/", peliculas.create);
    router.get("/", peliculas.findAll);
    router.get("/:id", peliculas.findOne);
    router.put("/:id", peliculas.update);
    router.delete("/:id", peliculas.delete);
    app.use('/api/peliculas', router);
};