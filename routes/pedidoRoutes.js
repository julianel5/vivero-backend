const express = require('express');
const router = express.Router();
const Pedido = require('../models/Pedido');
const Usuario = require('../models/Usuario');
const Planta = require('../models/Planta');

// 1. Obtener todos los pedidos
router.get('/', async (req, res) => {
    try {
        const pedidos = await Pedido.findAll({
            include: [
                { model: Usuario, as: 'Cliente' }, 
                { model: Planta }
            ]
        });
        res.json(pedidos);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener pedidos' });
    }
});

// 2. Crear pedido y RESTAR STOCK
router.post('/', async (req, res) => {
    try {
        // Cambiamos ClienteId por UsuarioId para que coincida con el modelo
        const { ClienteId, PlantumId, cantidad, total } = req.body;

        // A. Buscar la planta para ver si hay stock
        const planta = await Planta.findByPk(PlantumId);
        if (!planta) return res.status(404).json({ error: 'Planta no encontrada' });

        if (planta.stock < cantidad) {
            return res.status(400).json({ error: 'Stock insuficiente' });
        }

        // B. Crear el pedido (Usando el campo UsuarioId que espera Sequelize)
        const nuevoPedido = await Pedido.create({
            UsuarioId: ClienteId, // <--- Mapeamos ClienteId a UsuarioId
            PlantumId,
            cantidad,
            total
        });

        // C. RESTAR EL STOCK
        await planta.update({ stock: planta.stock - cantidad });

        res.json(nuevoPedido);
    } catch (error) {
        console.error(error);
        res.status(400).json({ error: 'Error al crear pedido' });
    }
});

// 3. Eliminar pedido (Opcional: podrías devolver el stock aquí si quisieras)
router.delete('/:id', async (req, res) => {
    try {
        await Pedido.destroy({ where: { id: req.params.id } });
        res.json({ mensaje: 'Pedido eliminado' });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar pedido' });
    }
});

module.exports = router;