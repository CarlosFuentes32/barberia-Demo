const tabla = document.querySelector("#tabla tbody");

let reservas = JSON.parse(localStorage.getItem("reservas")) || [];

function cargarTabla() {
  tabla.innerHTML = "";

  reservas.forEach((r, index) => {
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${r.nombre}</td>
      <td>${r.barbero}</td>
      <td>${r.fecha}</td>
      <td>${r.hora}</td>
      <td><button onclick="eliminar(${index})">Eliminar</button></td>
    `;

    tabla.appendChild(fila);
  });
}

function eliminar(index) {
  reservas.splice(index, 1);
  localStorage.setItem("reservas", JSON.stringify(reservas));
  cargarTabla();
}

cargarTabla();