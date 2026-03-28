const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Usuario = sequelize.define('Usuario', {
    nombre_completo: { type: DataTypes.STRING, allowNull: false },
    correo: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    telefono: { type: DataTypes.STRING },
    rol: { 
        type: DataTypes.ENUM('Administrador', 'Cliente'), 
        defaultValue: 'Cliente' 
    }
});

module.exports = Usuario;