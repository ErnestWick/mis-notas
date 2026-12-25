# 6.2 Eventos del usuario y formularios

Los eventos permiten reaccionar a clics, pulsaciones de teclas y envíos de formularios mediante `addEventListener()`.

## Escuchar clics y prevenir recarga en formularios

```javascript
const formulario = document.querySelector("#form-tarea");
const inputTarea = document.querySelector("#input-tarea");
const lista = document.querySelector("#lista-tareas");

formulario.addEventListener("submit", (evento) => {
  // Evita que el navegador recargue la página por defecto
  evento.preventDefault();

  const texto = inputTarea.value.trim();
  if (!texto) return;

  const li = document.createElement("li");
  li.textContent = texto;
  lista.appendChild(li);

  inputTarea.value = "";
  inputTarea.focus();
});
```

## Delegación de eventos (Eficiente para listas dinámicas)

```javascript
lista.addEventListener("click", (evento) => {
  if (evento.target.tagName === "LI") {
    evento.target.classList.toggle("completada");
  }
});
```

## Reto práctico
Agrega un botón `"Limpiar lista"` junto al formulario anterior que vacíe el contenido de `#lista-tareas` (`lista.innerHTML = ""`) al hacer clic.
