const express = require('express');
const router = express.Router();
const Planta = require('../models/Planta');

// 1. OBTENER TODAS LAS PLANTAS (Read)
router.get('/', async (req, res) => {
    try {
        const plantas = await Planta.findAll();
        res.json(plantas);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener plantas', error });
    }
});

// 2. CREAR UNA NUEVA PLANTA (Create)
router.post('/', async (req, res) => {
    try {
        const nuevaPlanta = await Planta.create(req.body);
        res.status(201).json(nuevaPlanta);
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al crear planta', error });
    }
});

// 3. ACTUALIZAR UNA PLANTA (Update)
router.put('/:id', async (req, res) => {
    try {
        const planta = await Planta.findByPk(req.params.id);
        if (planta) {
            await planta.update(req.body);
            res.json(planta);
        } else {
            res.status(404).json({ mensaje: 'Planta no encontrada' });
        }
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al actualizar', error });
    }
});

// 4. ELIMINAR UNA PLANTA (Delete)
router.delete('/:id', async (req, res) => {
    try {
        const filasBorradas = await Planta.destroy({ where: { id: req.params.id } });
        if (filasBorradas > 0) {
            res.json({ mensaje: 'Planta eliminada correctamente' });
        } else {
            res.status(404).json({ mensaje: 'Planta no encontrada' });
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar', error });
    }
});

module.exports = router;