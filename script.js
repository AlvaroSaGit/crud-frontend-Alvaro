// importamos las funciones que hacen el trabajo desde la carpeta helper
import { obtenerTareas } from './helper/get.js';
import { guardarTarea } from './helper/post.js';
import { editarTarea } from './helper/put.js';
import { borrarTarea } from './helper/delete.js';

// seleccionamos los elementos del html que vamos a usar
const tareaForm = document.getElementById('tareaForm');
const tareaInput = document.getElementById('tareaInput');
const listarTareas = document.getElementById('listarTareas');

// funcion para que aparezcan las tareas en la pantalla
function lista() {
    // limpiamos el html de la lista para que no se repitan las tareas al volver a dibujarlas
    listarTareas.innerHTML = '';
    // obtenemos el arreglo de tareas
    const tareas = obtenerTareas();

    // recorremos cada tarea para crear su elemento visual
    tareas.forEach((tarea, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${tarea.nombre}</span>
            <button class="btn-edit" data-id="${index}">Editar</button>
            <button class="btn-delete" data-id="${index}">Eliminar</button>
        `;
        // agregamos el elemento nuevo a la lista principal en el html
        listarTareas.appendChild(li);
    });
}

// evento para guardar cuando se envia el formulario
tareaForm.addEventListener('submit', (e) => {
    // evitamos que la pagina se recargue al dar enter o click en guardar
    e.preventDefault();
    
    // verificamos que el texto no este vacio (quitando espacios en blanco)
    if (tareaInput.value.trim()) {
        // guardamos la tarea, limpiamos la caja de texto y actualizamos la vista
        guardarTarea(tareaInput.value.trim());
        tareaInput.value = '';
        lista();
    }
});

// evento que escucha los clics dentro de la lista para editar o eliminar
listarTareas.addEventListener('click', (e) => {
    // obtenemos la posicion (index) del boton que fue clickeado
    const index = e.target.dataset.id;
    
    // si el elemento clickeado tiene la clase btn-edit, es el boton de editar
    if (e.target.classList.contains('btn-edit')) {
        const nuevo = prompt("Nuevo nombre:");
        if (nuevo) {
            editarTarea(index, nuevo);
            lista(); // actualizamos la vista
        }
    }

    // si el elemento clickeado tiene la clase btn-delete, es el boton de borrar
    if (e.target.classList.contains('btn-delete')) {
        if (confirm("¿Eliminar?")) {
            borrarTarea(index);
            lista(); // actualizamos la vista
        }
    }
});

// llamamos a la funcion por primera vez para mostrar las tareas al cargar la pagina
lista();
