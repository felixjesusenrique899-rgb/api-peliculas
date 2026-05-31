const { Sequelize, DataTypes } = require("sequelize");

const sequelize = new Sequelize({
    dialect: "sqlite",
    storage: "peliculas.db"
});

const Pelicula = sequelize.define("Pelicula", {
    titulo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    anio: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
});

module.exports = {
    sequelize,
    Pelicula
};