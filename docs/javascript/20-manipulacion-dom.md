# 6.1 Selección y manipulación del DOM

En el navegador, el **DOM** (*Document Object Model*) representa el HTML como un árbol de objetos manipulable con JavaScript.

## Seleccionar elementos

```javascript
// Seleccionar el primer elemento que coincida con un selector CSS
const titulo = document.querySelector("#titulo-principal");
const boton = document.querySelector(".btn-primario");

// Seleccionar todos los elementos que coincidan (devuelve un NodeList)
const tarjetas = document.querySelectorAll(".card");
tarjetas.forEach((card) => console.log(card.textContent));
```

## Modificar contenido, estilos y clases

```javascript
// Cambiar texto de forma segura (evita inyección HTML)
titulo.textContent = "Panel de Control Activo";

// Manipular clases CSS
boton.classList.add("activo");
boton.classList.remove("deshabilitado");
boton.classList.toggle("oculto");

// Crear e insertar un nuevo elemento en el DOM
const lista = document.querySelector("#lista-tareas");
const nuevoItem = document.createElement("li");
nuevoItem.textContent = "Revisar despliegue en GitHub Pages";
lista.appendChild(nuevoItem);
```

## Reto práctico
Crea un archivo `index.html` local con un `<h1>` y un `<ul id="lista">`. Agrega desde una etiqueta `<script>` tres elementos `<li>` dinámicamente usando `document.createElement()`.
