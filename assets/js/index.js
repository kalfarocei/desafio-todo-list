// ARRAY INICIAL
let tareas = [
  { id: 1, descripcion: "Estudiar JS", completado: false },
  { id: 2, descripcion: "Hacer ejercicio", completado: false },
  { id: 3, descripcion: "Leer", completado: true }
];

// CONTADOR DE ID
let idContador = 4;

// ELEMENTOS
const input = document.getElementById("inputTarea");
const btn = document.getElementById("btnAgregar");
const lista = document.getElementById("listaTareas");
const totalSpan = document.getElementById("total");
const realizadasSpan = document.getElementById("realizadas");

// AGREGAR
btn.addEventListener("click", () => {
  const texto = input.value;

  if (texto === "") return;

  const nuevaTarea = {
    id: idContador,
    descripcion: texto,
    completado: false
  };

  idContador++; // siguiente id

  tareas.push(nuevaTarea); 

  input.value = "";

  render();
});

// BORRAR
function borrar(id) {
  const index = tareas.findIndex(t => t.id === id);
  tareas.splice(index, 1); // 🔥 splice
  render();
}

// CHECKBOX
function toggle(id) {
  const tarea = tareas.find(t => t.id === id);
  tarea.completado = !tarea.completado;
  render();
}

// RENDER
function render() {
  let html = "";

  for (let tarea of tareas) {
    html += `
      <li>
        <span>${tarea.id}</span>

        <span class="${tarea.completado ? 'completada' : ''}">
          ${tarea.descripcion}
        </span>

        <input type="checkbox"
          ${tarea.completado ? "checked" : ""}
          onclick="toggle(${tarea.id})"
        >

        <button onclick="borrar(${tarea.id})">❌</button>
      </li>
    `;
  }

  lista.innerHTML = html;

  // TOTAL
  totalSpan.textContent = tareas.length;

  // REALIZADAS
  let realizadas = tareas.filter(t => t.completado === true);
  realizadasSpan.textContent = realizadas.length;
}

// INICIAL
render();