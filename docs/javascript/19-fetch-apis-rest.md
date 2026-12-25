# 5.4 Peticiones HTTP con `fetch` y APIs REST

La API nativa `fetch()` permite hacer peticiones HTTP (`GET`, `POST`, `PUT`, `DELETE`) tanto en el navegador como en Node.js moderno (v18+).

## Petición `GET` y validación de `response.ok`

```javascript
async function obtenerPost(id) {
  try {
    const respuesta = await fetch(`https://typicode.com{id}`);

    // fetch NO lanza error en códigos 404 o 500; debes verificar respuesta.ok
    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const datos = await respuesta.json();
    console.log("Título:", datos.title);
  } catch (error) {
    console.error("Fallo en la petición:", error.message);
  }
}

obtenerPost(1);
```

## Petición `POST` enviando JSON

```javascript
async function crearTareaApi(nuevaTarea) {
  const respuesta = await fetch("https://typicode.com", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nuevaTarea)
  });

  const creada = await respuesta.json();
  console.log("Tarea creada con ID:", creada.id);
}

crearTareaApi({ title: "Completar curso JS", completed: true, userId: 1 });
```

## Reto práctico
Haz una petición `GET` a `https://typicode.com` y muestra en consola únicamente el `name` y `email` de los primeros 3 usuarios usando `.slice(0, 3)` y `.forEach()`.
