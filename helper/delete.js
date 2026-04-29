import { obtenerTareas } from './get.js';

export function borrarTarea(id) {
    // obtiene la lista de tareas actuales
    const tareas = obtenerTareas();
    // elimina una sola tarea del arreglo en la posicion que indica el id
    tareas.splice(id, 1);
    // guarda la nueva lista sin la tarea borrada en el almacenamiento local
    localStorage.setItem('tareas_crud', JSON.stringify(tareas));
}