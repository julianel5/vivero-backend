const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');

// 1. REGISTRO
router.post('/register', async (req, res) => {
    const { nombre_completo, correo, password, telefono } = req.body;

    try {
        const usuarioExiste = await Usuario.findOne({ where: { correo } });
        if (usuarioExiste) {
            return res.status(400).json({ mensaje: 'Este correo ya está registrado' });
        }

        await Usuario.create({
            nombre_completo,
            correo,
            password,
            telefono,
            rol: 'Cliente'
        });

        res.status(201).json({ mensaje: 'Usuario creado con éxito' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al registrar' });
    }
});

// 2. LOGIN
router.post('/login', async (req, res) => {
    const { nombre_usuario, password } = req.body;

    try {
        // Buscamos por correo (que es el nombre_usuario)
        const usuario = await Usuario.findOne({ where: { correo: nombre_usuario } });

        if (!usuario || usuario.password !== password) {
            return res.status(401).json({ mensaje: 'Credenciales inválidas' });
        }

        res.json({
            mensaje: 'Login exitoso',
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre_completo,
                rol: usuario.rol
            }
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// 3. OBTENER TODOS LOS USUARIOS (Para el Admin)
router.get('/usuarios', async (req, res) => {
    try {
        const usuarios = await Usuario.findAll({
            attributes: ['id', 'nombre_completo', 'correo', 'rol', 'createdAt']
        });
        res.json(usuarios);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener usuarios' });
    }
});

module.exports = router;