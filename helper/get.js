export function obtenerTareas() {
    // obtiene las tareas del almacenamiento local y las convierte de texto a objeto de javascript
    // si no encuentra nada, devuelve un arreglo vacio por defecto
    const tareas = JSON.parse(localStorage.getItem('tareas_crud')) || [];
    return tareas;
}