const tabla = document.getElementById('tablaClientes');
const form = document.getElementById('clienteForm');

// 1. CARGAR CLIENTES
async function cargarClientes() {
    const res = await fetch('/api/clientes');
    const clientes = await res.json();
    
    tabla.innerHTML = '';
    clientes.forEach(c => {
        tabla.innerHTML += `
            <tr>
                <td>${c.nombre_completo}</td>
                <td>${c.correo}</td>
                <td>${c.telefono}</td>
                <td><code style="background:#eee; padding:2px 5px;">${c.password}</code></td>
                <td>
                    <button onclick="prepararEdicion(${c.id}, '${c.nombre_completo}', '${c.correo}', '${c.telefono}', '${c.password}')">✏️</button>
                    <button onclick="eliminarCliente(${c.id})" style="background:red; color:white;">🗑️</button>
                </td>
            </tr>
        `;
    });
}

// 2. GUARDAR O ACTUALIZAR
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('clienteId').value;
    
    // CAPTURAMOS TAMBIÉN EL PASSWORD
    const datos = {
        nombre_completo: document.getElementById('nombre_completo').value,
        correo: document.getElementById('correo').value,
        telefono: document.getElementById('telefono').value,
        password: document.getElementById('password').value // <--- ¡Faltaba esto!
    };

    const metodo = id ? 'PUT' : 'POST';
    const url = id ? `/api/clientes/${id}` : '/api/clientes';

    const res = await fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });

    if (res.ok) {
        resetForm();
        cargarClientes();
    } else {
        alert("Error al guardar el cliente. Revisa que el correo no esté duplicado.");
    }
});

// 3. ELIMINAR
async function eliminarCliente(id) {
    if (confirm('¿Deseas eliminar este cliente?')) {
        await fetch(`/api/clientes/${id}`, { method: 'DELETE' });
        cargarClientes();
    }
}

// 4. PREPARAR EDICIÓN
function prepararEdicion(id, nombre, correo, tel, pass) {
    document.getElementById('clienteId').value = id;
    document.getElementById('nombre_completo').value = nombre;
    document.getElementById('correo').value = correo;
    document.getElementById('telefono').value = tel;
    document.getElementById('password').value = pass; // <--- Cargamos el pass
    document.getElementById('form-title').textContent = "Editando Cliente";
    document.getElementById('btn-cancelar').style.display = "inline";
}

function resetForm() {
    form.reset();
    document.getElementById('clienteId').value = '';
    document.getElementById('form-title').textContent = "Registrar Nuevo Cliente";
    document.getElementById('btn-cancelar').style.display = "none";
}

cargarClientes();