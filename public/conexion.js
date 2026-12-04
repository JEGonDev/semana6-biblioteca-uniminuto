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
    const mensajeDiv = document.getElementById("mensaje");
    if (result.success) {
      mensajeDiv.textContent = "Préstamo registrado exitosamente.";
      document.getElementById("prestamoForm").reset();
      listarPrestamos(); // Actualiza la tabla con el nuevo registro
    } else {
      mensajeDiv.textContent = "Error al registrar el préstamo.";
    }
  })
  .catch(error => {
    console.error('Error:', error);
  });
}

function listarPrestamos() {
  fetch('/api/prestamos')
    .then(response => response.json())
    .then(result => {
      const tbody = document.getElementById("listaPrestamos");
      tbody.textContent = ""; // Limpia filas anteriores de forma segura

      if (!result.success || !result.data || result.data.length === 0) {
        const filaVacia = document.createElement("tr");
        const celdaVacia = document.createElement("td");
        celdaVacia.colSpan = 5;
        celdaVacia.textContent = "No hay préstamos registrados.";
        filaVacia.appendChild(celdaVacia);
        tbody.appendChild(filaVacia);
        return;
      }

      result.data.forEach(prestamo => {
        const fila = document.createElement("tr");

        const campos = [
          prestamo.id,
          prestamo.nombre,
          prestamo.titulo,
          prestamo.fecha_prestamo,
          prestamo.fecha_devolucion
        ];

        campos.forEach(valor => {
          const celda = document.createElement("td");
          celda.textContent = valor;
          fila.appendChild(celda);
        });

        tbody.appendChild(fila);
      });
    })
    .catch(error => {
      console.error('Error al listar préstamos:', error);
    });
}

// Carga los registros automáticamente al abrir la página
document.addEventListener("DOMContentLoaded", listarPrestamos);