module.exports = (sequelize, Sequelize) => {
    const Pelicula = sequelize.define("pelicula", {
        nombre: {
            type: Sequelize.STRING,
            allowNull: false 
        },
        sinopsis: {
            type: Sequelize.TEXT
        },
        actores: {
            type: Sequelize.STRING
        },
        duracion: {
            type: Sequelize.INTEGER
        },
        tipo: {
            type: Sequelize.STRING 
        },
        categoria: {
            type: Sequelize.STRING
                },
            clasificacion: {
            type: Sequelize.STRING
        },
        año_lanzamiento: {
            type: Sequelize.INTEGER
        }
    }, {
        tableName: 'peliculas',
        timestamps: false 
    });

    return Pelicula;
};