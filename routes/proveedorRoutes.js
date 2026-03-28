const express = require('express');
const router = express.Router();
const Proveedor = require('../models/Proveedor');

router.get('/', async (req, res) => {
    const proveedores = await Proveedor.findAll();
    res.json(proveedores);
});

router.post('/', async (req, res) => {
    const nuevo = await Proveedor.create(req.body);
    res.json(nuevo);
});

router.put('/:id', async (req, res) => {
    const prov = await Proveedor.findByPk(req.params.id);
    if (prov) { await prov.update(req.body); res.json(prov); }
    else { res.status(404).send('No encontrado'); }
});

router.delete('/:id', async (req, res) => {
    await Proveedor.destroy({ where: { id: req.params.id } });
    res.json({ mensaje: 'Proveedor eliminado' });
});

module.exports = router;