const express = require('express');
const sequelize = require('./config/db');

// Importar todos los modelos
const Usuario = require('./models/Usuario');
const Planta = require('./models/Planta');
const Proveedor = require('./models/Proveedor');
const Pedido = require('./models/Pedido');

// Definir Relaciones (Asociaciones)
Usuario.hasMany(Pedido, { foreignKey: 'UsuarioId' });
Pedido.belongsTo(Usuario, { as: 'Cliente', foreignKey: 'UsuarioId' });

Planta.hasMany(Pedido); // Una planta puede estar en muchos pedidos
Pedido.belongsTo(Planta); // Un pedido pertenece a una planta

const app = express();
app.use(express.json());


sequelize.sync({ force: false }) 
    .then(async () => {
        console.log('Base de datos sincronizada correctamente');

        // Buscamos si ya existe un Administrador
        const adminExistente = await Usuario.findOne({ where: { rol: 'Administrador' } });
        
        if (!adminExistente) {
            // USAMOS LOS CAMPOS NUEVOS: nombre_completo y correo
            await Usuario.create({
                nombre_completo: 'Administrador del Vivero',
                correo: 'admin', // Este será tu "Usuario" en el login
                password: '123',
                telefono: '000000',
                rol: 'Administrador'
            });
            console.log('✅ Usuario administrador creado: admin / 123');
        }
    })
    .catch(err => console.log('❌ Error al sincronizar:', err));

const PORT = process.env.PORT || 3000;



// Importar las rutas
const plantaRoutes = require('./routes/plantaRoutes');
const clienteRoutes = require('./routes/clienteRoutes');
const proveedorRoutes = require('./routes/proveedorRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');
const authRoutes = require('./routes/authRoutes');

// Usar las rutas
app.use(express.static('public'));

app.use('/api/plantas', plantaRoutes);
app.use('/api/clientes', clienteRoutes);
app.use('/api/proveedores', proveedorRoutes);
app.use('/api/pedidos', pedidoRoutes);
app.use('/api/auth', authRoutes);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});