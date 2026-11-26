function registrarPrestamo() {
  // Obtener los valores del formulario
  const nombre = document.getElementById("nombre").value;
  const titulo = document.getElementById("titulo").value;
  const fechaPrestamo = document.getElementById("fecha_prestamo").value;
  const fechaDevolucion = document.getElementById("fecha_devolucion").value;

  const data = {
    nombre: nombre,
    titulo: titulo,
    fecha_prestamo: fechaPrestamo,
    fecha_devolucion: fechaDevolucion
  };

  fetch('/api/registrar_prestamo', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  })
  .then(response => response.json())
  .then(result => {
    // Mostrar un mensaje de éxito o error al usuario
    const mensajeDiv = document.getElementById("mensaje");
    if (result.success) {
      mensajeDiv.textContent = "Préstamo registrado exitosamente.";
    } else {
      mensajeDiv.textContent = "Error al registrar el préstamo.";
    }
  })
  .catch(error => {
    console.error('Error:', error);
  });
}