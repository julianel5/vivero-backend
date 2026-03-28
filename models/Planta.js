const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Planta = sequelize.define('Planta', {
    nombre_comun: {
        type: DataTypes.STRING,
        allowNull: false
    },
    nombre_cientifico: {
        type: DataTypes.STRING
    },
    precio: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    stock: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
});

module.exports = Planta;