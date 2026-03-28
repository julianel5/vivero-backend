const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Proveedor = sequelize.define('Proveedor', {
    nombre_empresa: {
        type: DataTypes.STRING,
        allowNull: false
    },
    contacto_nombre: {
        type: DataTypes.STRING
    },
    telefono_prov: {
        type: DataTypes.STRING
    }
});

module.exports = Proveedor;