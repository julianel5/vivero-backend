const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');

// 1. Obtener solo los que son clientes
router.get('/', async (req, res) => {
    try {
        const clientes = await Usuario.findAll({ where: { rol: 'Cliente' } });
        res.json(clientes);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener clientes' });
    }
});

// 2. Crear un cliente desde el panel admin
router.post('/', async (req, res) => {
    try {
        const { nombre_completo, correo, password, telefono } = req.body;
        const nuevo = await Usuario.create({ 
            nombre_completo, 
            correo, 
            password, 
            telefono, 
            rol: 'Cliente' 
        });
        res.json(nuevo);
    } catch (error) {
        res.status(400).json({ error: 'Error al crear cliente' });
    }
});

// 3. Actualizar Cliente
router.put('/:id', async (req, res) => {
    try {
        const cliente = await Usuario.findByPk(req.params.id);
        if (cliente && cliente.rol === 'Cliente') { 
            await cliente.update(req.body); 
            res.json(cliente); 
        } else { 
            res.status(404).json({ error: 'Cliente no encontrado' }); 
        }
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar' });
    }
});

// 4. Eliminar Cliente
router.delete('/:id', async (req, res) => {
    try {
        const resultado = await Usuario.destroy({ 
            where: { id: req.params.id, rol: 'Cliente' } 
        });
        if (resultado) {
            res.json({ mensaje: 'Cliente eliminado' });
        } else {
            res.status(404).json({ error: 'No se pudo eliminar' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar' });
    }
});

module.exports = router;