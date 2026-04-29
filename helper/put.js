import { obtenerTareas } from './get.js';

export function editarTarea(index, nuevoNombre) {
    // obtiene la lista de tareas existentes
    const tareas = obtenerTareas();
    // cambia el nombre de la tarea que esta en la posicion indicada por el index
    tareas[index].nombre = nuevoNombre;
    // guarda los cambios en el almacenamiento local convirtiendo la lista a texto
    localStorage.setItem('tareas_crud', JSON.stringify(tareas));
}