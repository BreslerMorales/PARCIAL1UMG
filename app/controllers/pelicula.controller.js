const db = require("../models");
const Pelicula = db.peliculas; 
const Op = db.Sequelize.Op; 

exports.create = (req, res) => {
    if (!req.body.nombre) {
        res.status(400).send({ message: "El nombre no puede estar vacio." });
        return;
    }

    Pelicula.create(req.body)
        .then(data => {
            res.status(201).send(data);
        })
        .catch(err => {
            res.status(500).send({ message: err.message || "Ocurrioo un error al crear la pelicula." });
        });
};

exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    const condition = nombre ? { nombre: { [Op.like]: `%${nombre}%` } } : null;

    Pelicula.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({ message: err.message || "Ocurrio un error al obtener las peliculas." });
        });
};

exports.findOne = (req, res) => {
    const id = req.params.id;

    Pelicula.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({ message: `No se encontro la película con id=${id}.` });
            }
        })
        .catch(err => {
            res.status(500).send({ message: "Error obteniendo la película con id=" + id });
        });
};

exports.update = (req, res) => {
    const id = req.params.id;

    Pelicula.update(req.body, { where: { id: id } })
        .then(num => {
            if (num == 1) {
                res.send({ message: "Película actualizada correctamente." });
            } else {
                res.status(404).send({ message: `No se puede actualizar la película con id=${id}. Tal vez no se encontró.` });
            }
        })
        .catch(err => {
            res.status(500).send({ message: "Error actualizando la película con id=" + id });
        });
};

exports.delete = (req, res) => {
    const id = req.params.id;

    Pelicula.destroy({ where: { id: id } })
        .then(num => {
            if (num == 1) {
                res.send({ message: "Película eliminada correctamente." });
            } else {
                res.status(404).send({ message: `No se pudo eliminar la película con id=${id}. Tal vez no se encontró.` });
            }
        })
        .catch(err => {
            res.status(500).send({ message: "Error eliminando la película con id=" + id });
        });
};