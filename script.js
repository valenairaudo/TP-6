class Tarea {
  constructor(titulo, descripcion) {
    this.titulo = titulo;
    this.descripcion = descripcion;
    this.completada = false;
  }

  marcarCompleta() {
    this.completada = !this.completada;
  }
  getNombre(){
    return this.titulo
  }
  getInfo() {
    let estado = this.completada ? "Completada" : "Pendiente";
    return this.descripcion + "\nEstado: " + estado;
  }
  getCompletada(){
    return this.completada
  }
}

let lista_tareas = [];

function guardar(){
  var titulo = document.getElementById("titulo").value
  var descripcion = document.getElementById("descripcion").value

  var tarea = new Tarea(titulo, descripcion)
  lista_tareas.push(tarea)
  mostrarTarea()
}

function mostrarTarea(){
  document.getElementById("listaTareas").innerHTML = ""
  for (var i = 0; i < lista_tareas.length; i++){
    var tarea = lista_tareas[i]
    document.getElementById("listaTareas").innerHTML += tarea.getNombre() + " - Descripcion: " + tarea.getInfo() + 
    "<button onclick='cambiarCondicion(" + i + ")'>Cambiar Condicion</button> <br>"
  }
}

function cambiarCondicion(indice){
  lista_tareas[indice].marcarCompleta()
  mostrarTarea()
}


