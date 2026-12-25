# 3.1 Arrays y métodos esenciales (`map`, `filter`, `find`, `reduce`, `some`/`every`)

Los arreglos (*arrays*) almacenan listas ordenadas de elementos. Los métodos modernos permiten transformarlos y consultarlos sin escribir bucles `for` manuales ni mutar el arreglo original.

## Dataset base para los ejemplos

```javascript
const tareas = [
  { id: 1, titulo: "Configurar VitePress", completada: true, minutos: 30 },
  { id: 2, titulo: "Subir bloque de Linux", completada: true, minutos: 45 },
  { id: 3, titulo: "Practicar closures", completada: false, minutos: 25 },
  { id: 4, titulo: "Desplegar en GitHub Pages", completada: false, minutos: 15 }
];
```

## Transformar y filtrar (`map`, `filter`, `find`)

* **`map()`**: Crea un **nuevo array** transformando cada elemento (misma longitud).
* **`filter()`**: Crea un **nuevo array** solo con los elementos que cumplan la condición.
* **`find()`**: Devuelve el **primer elemento** que cumpla la condición (o `undefined` si no existe).

```javascript
// Obtener solo los títulos (map)
const titulos = tareas.map(t => t.titulo);
console.log(titulos);
// ["Configurar VitePress", "Subir bloque de Linux", "Practicar closures", "Desplegar en GitHub Pages"]

// Obtener tareas pendientes (filter)
const pendientes = tareas.filter(t => !t.completada);
console.log("Pendientes:", pendientes.length); // 2

// Buscar una tarea por ID (find)
const tareaBuscada = tareas.find(t => t.id === 3);
console.log("Encontrada:", tareaBuscada.titulo); // "Practicar closures"
```

## Comprobar condiciones y acumular (`some`, `every`, `reduce`)

* **`some()`**: Devuelve `true` si **al menos uno** cumple la condición.
* **`every()`**: Devuelve `true` si **todos** cumplen la condición.
* **`reduce()`**: Reduce todo el array a un único valor (suma, objeto, conteo).

```javascript
const hayPendientes = tareas.some(t => !t.completada);   // true
const todasListas = tareas.every(t => t.completada);     // false

// Sumar el total de minutos de todas las tareas
const totalMinutos = tareas.reduce((acumulador, t) => acumulador + t.minutos, 0);
console.log(`Tiempo total estimado: ${totalMinutos} min`); // 115 min
```

## Ejemplo práctico: Encadenamiento de métodos (*Chaining*)

```javascript
// Calcular minutos totales solo de las tareas pendientes
const minutosPendientes = tareas
  .filter(t => !t.completada)
  .map(t => t.minutos)
  .reduce((acc, min) => acc + min, 0);

console.log(`Minutos restantes para terminar: ${minutosPendientes}`);

// Salida esperada:
// Minutos restantes para terminar: 40
```

## Reto práctico
Dado el arreglo `const precios = [150, 800, 45, 1200, 300];`, encadena `.filter()` y `.map()` para quedarte con los precios mayores o iguales a `200` y aplicarles un `10%` de descuento.
