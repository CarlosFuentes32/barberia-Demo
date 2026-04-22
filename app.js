// HERO DINÁMICO
const hero = document.querySelector(".hero");

const imagenes = [
  "https://images.unsplash.com/photo-1585747860715-2ba37e788b70",
  "https://images.unsplash.com/photo-1622286342621-4bd786c2447c",
  "https://images.unsplash.com/photo-1593702288058-3b3e82ca7d4f"
];

let index = 0;

const capa1 = document.createElement("div");
const capa2 = document.createElement("div");

capa1.className = "hero-bg";
capa2.className = "hero-bg";

capa2.style.opacity = "0";

hero.appendChild(capa1);
hero.appendChild(capa2);

capa1.style.backgroundImage = `url(${imagenes[0]})`;

function cambiarFondo() {
  index = (index + 1) % imagenes.length;
  capa2.style.backgroundImage = `url(${imagenes[index]})`;
  capa2.style.opacity = "1";

  setTimeout(() => {
    capa1.style.backgroundImage = capa2.style.backgroundImage;
    capa2.style.opacity = "0";
  }, 1500);
}

setInterval(cambiarFondo, 6000);


// HORAS DINÁMICAS
const selectHora = document.getElementById("hora");
const fechaInput = document.getElementById("fecha");
const barberoSelect = document.getElementById("barbero");

let reservas = JSON.parse(localStorage.getItem("reservas")) || [];

function generarHorasDisponibles() {
  selectHora.innerHTML = "<option value=''>Selecciona hora</option>";

  if (!fechaInput.value || !barberoSelect.value) return;

  let horas = [];

  for (let h = 10; h <= 20; h++) {
    horas.push(`${h}:00`, `${h}:30`);
  }

  const ocupadas = reservas.filter(r =>
    r.fecha === fechaInput.value &&
    r.barbero === barberoSelect.value
  );

  horas.forEach(hora => {
    const bloqueada = ocupadas.some(r => r.hora === hora);

    if (!bloqueada) {
      const option = document.createElement("option");
      option.value = hora;
      option.textContent = hora;
      selectHora.appendChild(option);
    }
  });
}

fechaInput.addEventListener("change", generarHorasDisponibles);
barberoSelect.addEventListener("change", generarHorasDisponibles);


// RESERVAS
const form = document.getElementById("form");
const lista = document.querySelector(".lista-reservas");

function mostrarReservas() {
  lista.innerHTML = "<h3>Reservas</h3>";
  reservas.forEach(r => {
    const item = document.createElement("p");
    item.textContent = `👤 ${r.nombre} | 💈 ${r.barbero} | 📅 ${r.fecha} | ⏰ ${r.hora}`;
    lista.appendChild(item);
  });
}

mostrarReservas();

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const nueva = {
    barbero: barberoSelect.value,
    nombre: form.querySelector("input[type=text]").value,
    telefono: "569" + document.getElementById("telefono").value,
    fecha: fechaInput.value,
    hora: selectHora.value
  };

  // VALIDAR DUPLICADOS
  const existe = reservas.some(r =>
    r.fecha === nueva.fecha &&
    r.hora === nueva.hora &&
    r.barbero === nueva.barbero
  );

  if (existe) {
    alert("Hora no disponible ❌");
    return;
  }

  // GUARDAR
  reservas.push(nueva);
  localStorage.setItem("reservas", JSON.stringify(reservas));

  generarHorasDisponibles();
  mostrarReservas();

  // 🔥 WHATSAPP (AQUÍ VA)
  const mensaje = `Hola ${nueva.nombre}, tu reserva está confirmada:
💈 Barbero: ${nueva.barbero}
📅 Fecha: ${nueva.fecha}
⏰ Hora: ${nueva.hora}`;

  const numero = nueva.telefono;

  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

  window.open(url, "_blank");

  form.reset();
});