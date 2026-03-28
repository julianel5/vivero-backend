const tabla = document.getElementById('tablaProveedores');
const form = document.getElementById('proveedorForm');

// 1. CARGAR PROVEEDORES
async function cargarProveedores() {
    const res = await fetch('/api/proveedores');
    const datos = await res.json();
    
    tabla.innerHTML = '';
    datos.forEach(p => {
        tabla.innerHTML += `
            <tr>
                <td>${p.nombre_empresa}</td>
                <td>${p.contacto_nombre || 'N/A'}</td>
                <td>${p.telefono_prov}</td>
                <td>
                    <button onclick="prepararEdicion(${p.id}, '${p.nombre_empresa}', '${p.contacto_nombre}', '${p.telefono_prov}')">✏️</button>
                    <button onclick="eliminarProveedor(${p.id})" style="background:red; color:white;">🗑️</button>
                </td>
            </tr>
        `;
    });
}

// 2. GUARDAR O ACTUALIZAR
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('proveedorId').value;
    const datos = {
        nombre_empresa: document.getElementById('nombre_empresa').value,
        contacto_nombre: document.getElementById('contacto_nombre').value,
        telefono_prov: document.getElementById('telefono_prov').value
    };

    const metodo = id ? 'PUT' : 'POST';
    const url = id ? `/api/proveedores/${id}` : '/api/proveedores';

    await fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });

    resetForm();
    cargarProveedores();
});

// 3. ELIMINAR
async function eliminarProveedor(id) {
    if (confirm('¿Eliminar este proveedor?')) {
        await fetch(`/api/proveedores/${id}`, { method: 'DELETE' });
        cargarProveedores();
    }
}

// 4. PREPARAR EDICIÓN
function prepararEdicion(id, empresa, contacto, tel) {
    document.getElementById('proveedorId').value = id;
    document.getElementById('nombre_empresa').value = empresa;
    document.getElementById('contacto_nombre').value = contacto;
    document.getElementById('telefono_prov').value = tel;
    document.getElementById('form-title').textContent = "Editando Proveedor";
    document.getElementById('btn-cancelar').style.display = "inline";
}

function resetForm() {
    form.reset();
    document.getElementById('proveedorId').value = '';
    document.getElementById('form-title').textContent = "Registrar Nuevo Proveedor";
    document.getElementById('btn-cancelar').style.display = "none";
}

cargarProveedores();