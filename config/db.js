const { Sequelize } = require('sequelize');

// Usamos SQLite para que el equipo de QA no tenga que instalar MySQL/PostgreSQL
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite' 
});

module.exports = sequelize;