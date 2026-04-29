import { obtenerTareas } from './get.js';

export function guardarTarea(nombre) {
    // obtiene la lista de tareas que ya existen
    const tareas = obtenerTareas();
    // crea una nueva tarea con el nombre recibido
    const nuevaTarea = { nombre };
    // agrega esta nueva tarea al final de la lista
    tareas.push(nuevaTarea);
    // guarda la lista actualizada en el almacenamiento local convirtiendola a texto
    localStorage.setItem('tareas_crud', JSON.stringify(tareas));
}