document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Ahora los IDs coinciden con el HTML de arriba
    const correo = document.getElementById('usuario').value;
    const password = document.getElementById('pass').value;
    const mensajeDiv = document.getElementById('mensaje');

    mensajeDiv.textContent = "Cargando..."; // Feedback visual

    try {
        const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                nombre_usuario: correo, 
                password: password 
            })
        });

        const datos = await res.json();

        if (res.ok) {
            // Guardamos los datos en el navegador
            localStorage.setItem('userRole', datos.usuario.rol);
            localStorage.setItem('userName', datos.usuario.nombre);
            localStorage.setItem('userId', datos.usuario.id);

            // Redirigir
            window.location.href = 'menu.html';
        } else {
            mensajeDiv.textContent = datos.mensaje || "Error al iniciar sesión";
        }
    } catch (error) {
        console.error("Error en login:", error);
        mensajeDiv.textContent = "Error de conexión con el servidor";
    }
});