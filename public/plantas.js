const tabla = document.getElementById('tablaPlantas');
const form = document.getElementById('plantaForm');

// 1. CARGAR PLANTAS AL INICIAR
async function cargarPlantas() {
    const res = await fetch('/api/plantas');
    const plantas = await res.json();
    
    tabla.innerHTML = '';
    plantas.forEach(p => {
        tabla.innerHTML += `
            <tr>
                <td>${p.nombre_comun}</td>
                <td>${p.nombre_cientifico}</td>
                <td>$${p.precio}</td>
                <td>${p.stock}</td>
                <td>
                    <button onclick="prepararEdicion(${p.id}, '${p.nombre_comun}', '${p.nombre_cientifico}', ${p.precio}, ${p.stock})">✏️</button>
                    <button onclick="eliminarPlanta(${p.id})" style="background:red; color:white;">🗑️</button>
                </td>
            </tr>
        `;
    });
}

// 2. GUARDAR O ACTUALIZAR
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('plantaId').value;
    const datos = {
        nombre_comun: document.getElementById('nombre_comun').value,
        nombre_cientifico: document.getElementById('nombre_cientifico').value,
        precio: document.getElementById('precio').value,
        stock: document.getElementById('stock').value
    };

    const metodo = id ? 'PUT' : 'POST';
    const url = id ? `/api/plantas/${id}` : '/api/plantas';

    await fetch(url, {
        method: metodo,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });

    form.reset();
    document.getElementById('plantaId').value = '';
    cargarPlantas();
});

// 3. ELIMINAR
async function eliminarPlanta(id) {
    if (confirm('¿Estás seguro de eliminar esta planta?')) {
        await fetch(`/api/plantas/${id}`, { method: 'DELETE' });
        cargarPlantas();
    }
}

// 4. PREPARAR EDICIÓN (Cargar datos al formulario)
function prepararEdicion(id, nombre, cientifico, precio, stock) {
    document.getElementById('plantaId').value = id;
    document.getElementById('nombre_comun').value = nombre;
    document.getElementById('nombre_cientifico').value = cientifico;
    document.getElementById('precio').value = precio;
    document.getElementById('stock').value = stock;
    document.getElementById('form-title').textContent = "Editando Planta";
    document.getElementById('btn-cancelar').style.display = "inline";
}

function resetForm() {
    form.reset();
    document.getElementById('plantaId').value = '';
    document.getElementById('form-title').textContent = "Agregar Nueva Planta";
    document.getElementById('btn-cancelar').style.display = "none";
}

cargarPlantas();