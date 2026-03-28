const tabla = document.getElementById('tablaPedidos');
const form = document.getElementById('pedidoForm');
const selectCliente = document.getElementById('selectCliente');
const selectPlanta = document.getElementById('selectPlanta');

// 1. LLENAR LOS SELECTS (Corregido para Autoselección)
async function cargarSelects() {
    const role = localStorage.getItem('userRole');
    const userId = localStorage.getItem('userId');
    const userName = localStorage.getItem('userName');

    if (role === 'Administrador') {
        const resClientes = await fetch('/api/clientes');
        const clientes = await resClientes.json();
        selectCliente.innerHTML = '<option value="">-- Seleccione Cliente --</option>';
        clientes.forEach(c => {
            selectCliente.innerHTML += `<option value="${c.id}">${c.nombre_completo}</option>`;
        });
        // Asegurarnos que sea visible para el Admin
        selectCliente.style.display = 'block';
    } else {
        // SI ES CLIENTE:
        // 1. Asignamos el ID al valor del select
        selectCliente.innerHTML = `<option value="${userId}" selected>${userName}</option>`;
        
        // 2. Ocultamos SOLO el select y su etiqueta, sin tocar el padre
        selectCliente.style.display = 'none';
        const etiqueta = document.querySelector(`label[for="${selectCliente.id}"]`);
        if (etiqueta) etiqueta.style.display = 'none';

        // 3. Feedback visual en el título
        const header = document.querySelector('.form-section h2') || document.querySelector('h2');
        if (header) header.textContent = `Crear Pedido para: ${userName}`;
    }

    // CARGAR PLANTAS (Esto es lo que había desaparecido)
    const resPlantas = await fetch('/api/plantas');
    const plantas = await resPlantas.json();
    
    // Aseguramos que el select de plantas sea visible
    selectPlanta.style.display = 'block'; 
    selectPlanta.innerHTML = '<option value="">-- Seleccione Planta --</option>';
    
    plantas.forEach(p => {
        selectPlanta.innerHTML += `<option value="${p.id}" data-precio="${p.precio}">${p.nombre_comun} ($${p.precio})</option>`;
    });
}

// 2. CARGAR LA TABLA DE PEDIDOS
async function cargarPedidos() {
    const res = await fetch('/api/pedidos');
    const pedidos = await res.json();
    
    const role = localStorage.getItem('userRole');
    const userId = localStorage.getItem('userId'); // Usamos el ID numérico
    
    tabla.innerHTML = '';
    
    // FILTRADO SEGURO:
    // Si es Admin, ve todos. 
    // Si es Cliente, comparamos su ID con el UsuarioId del pedido.
    const pedidosFiltrados = role === 'Administrador' 
        ? pedidos 
        : pedidos.filter(p => String(p.UsuarioId) === String(userId));

    pedidosFiltrados.forEach(ped => {
        tabla.innerHTML += `
            <tr>
                <td>${ped.id}</td>
                <td>${ped.Cliente ? ped.Cliente.nombre_completo : 'N/A'}</td>
                <td>${ped.Plantum ? ped.Plantum.nombre_comun : 'N/A'}</td>
                <td>${ped.cantidad}</td>
                <td>$${ped.total}</td>
                <td>
                    ${role === 'Administrador' 
                        ? `<button onclick="eliminarPedido(${ped.id})" style="background:red; color:white;">🗑️</button>` 
                        : '<span style="color:green;">✔ Procesado</span>'}
                </td>
            </tr>
        `;
    });
}

// 3. GUARDAR PEDIDO
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const datos = {
        ClienteId: selectCliente.value,
        PlantumId: selectPlanta.value,
        cantidad: document.getElementById('cantidad').value,
        total: document.getElementById('total').value
    };

    const res = await fetch('/api/pedidos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });

    if (res.ok) {
        form.reset();
        cargarPedidos();
        alert("Pedido registrado y stock actualizado ✅");
    } else {
        const errorData = await res.json();
        alert("Error: " + (errorData.error || "No se pudo realizar el pedido"));
    }
});

// 4. ELIMINAR
async function eliminarPedido(id) {
    if (confirm('¿Cancelar este pedido?')) {
        await fetch(`/api/pedidos/${id}`, { method: 'DELETE' });
        cargarPedidos();
    }
}



function actualizarTotal() {
    const plantaSeleccionada = selectPlanta.options[selectPlanta.selectedIndex];
    
    // Obtenemos el precio desde el atributo data-precio
    const precio = plantaSeleccionada ? parseFloat(plantaSeleccionada.getAttribute('data-precio')) : 0;
    const cant = document.getElementById('cantidad').value;
    
    if (precio && cant) {
        const resultado = (precio * cant).toFixed(2);
        document.getElementById('total').value = resultado;
    } else {
        document.getElementById('total').value = 0;
    }
}

// Asegúrate de tener estos listeners al final o después de definir la función
selectPlanta.addEventListener('change', actualizarTotal);
document.getElementById('cantidad').addEventListener('input', actualizarTotal);


// Inicializar
cargarSelects();
cargarPedidos();