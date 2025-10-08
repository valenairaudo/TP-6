// Clase Tarea
class Tarea {
  constructor(titulo, descripcion) {
    this.titulo = titulo;
    this.descripcion = descripcion;
    this.completada = false;
  }

  marcarCompleta() {
    this.completada = true;
  }

  getInfo() {
    let estado = this.completada ? "Completada" : "Pendiente";
    return "Título: " + this.titulo + "\nDescripción: " + this.descripcion + "\nEstado: " + estado;
  }
}

// --- Variables principales ---
let tareas = [];
let form = document.getElementById("formTarea");
let lista = document.getElementById("listaTareas");

// --- Cuando se envía el formulario ---
form.addEventListener("submit", function(evento) {
  evento.preventDefault();

  let titulo = document.getElementById("titulo").value;
  let descripcion = document.getElementById("descripcion").value;

  if (titulo !== "" && descripcion !== "") {
    let nuevaTarea = new Tarea(titulo, descripcion);
    tareas.push(nuevaTarea);
    mostrarTareas();
    form.reset();
  }
});

// --- Mostrar tareas en pantalla ---
function mostrarTareas() {
  lista.innerHTML = "";

  for (let i = 0; i < tareas.length; i++) {
    let tarea = tareas[i];
    let li = document.createElement("li");
    li.className = "tarea";
    if (tarea.completada) {
      li.classList.add("completada");
    }

    li.innerHTML = `
      <strong>${tarea.titulo}</strong>
      <div class="botones">
        <button onclick="completar(${i})">Completar</button>
        <button onclick="verInfo(${i})">Ver Info</button>
      </div>
    `;

    lista.appendChild(li);
  }
}

// --- Completar una tarea ---
function completar(i) {
  tareas[i].marcarCompleta();
  mostrarTareas();
}

// --- Ver información de una tarea ---
function verInfo(i) {
  alert(tareas[i].getInfo());
}
