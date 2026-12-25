# 6.3 Almacenamiento local (`localStorage` / `sessionStorage`)

Permite guardar datos en el navegador del usuario sin necesidad de servidor:
* **`localStorage`**: Persiste incluso al cerrar el navegador.
* **`sessionStorage`**: Se borra al cerrar la pestaña.

## Guardar, leer y eliminar objetos con JSON

```javascript
const preferencias = { tema: "oscuro", fuente: 16 };

// Guardar (solo almacena strings, por eso usamos JSON.stringify)
localStorage.setItem("config_usuario", JSON.stringify(preferencias));

// Leer y reconstruir el objeto
const guardado = localStorage.getItem("config_usuario");
const configRecuperada = guardado ? JSON.parse(guardado) : { tema: "claro" };
console.log("Tema activo:", configRecuperada.tema);

// Eliminar una clave específica o limpiar todo
localStorage.removeItem("config_usuario");
// localStorage.clear();
```

## Reto práctico
Crea un pequeño script de navegador que guarde un contador de visitas en `localStorage` y lo incremente cada vez que se recargue la página.
