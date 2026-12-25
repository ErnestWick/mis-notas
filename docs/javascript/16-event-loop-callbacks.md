# 5.1 El Event Loop y callbacks

JavaScript es de **un solo hilo** (*single-threaded*), pero maneja tareas lentas (temporizadores, lectura de archivos, peticiones de red) de forma **asíncrona** sin bloquear la ejecución principal.

## Temporizadores (`setTimeout` y `setInterval`)

```javascript
console.log("1. Inicio del script");

setTimeout(() => {
  console.log("2. Tarea asíncrona completada (tras 1 segundo)");
}, 1000);

console.log("3. Fin del flujo síncrono");

// Salida esperada:
// 1. Inicio del script
// 3. Fin del flujo síncrono
// 2. Tarea asíncrona completada (tras 1 segundo)
```

## Reto práctico
Usa `setInterval` para crear una cuenta regresiva del `5` al `1` cada segundo, y detén el intervalo con `clearInterval(id)` al llegar a `0` mostrando `"¡Despegue!"`.
