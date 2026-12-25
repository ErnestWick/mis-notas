# 5.3 Async / Await en la práctica

`async` y `await` permiten escribir código asíncrono basado en Promesas con una lectura secuencial mucho más limpia que encadenar `.then()`.

## Sintaxis con `try / catch`

```javascript
function obtenerUsuarioDB(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) reject(new Error("ID de usuario inválido"));
      else resolve({ id, nombre: "Ernesto", rol: "Admin" });
    }, 500);
  });
}

async function mostrarPerfil(id) {
  try {
    console.log("Consultando base de datos...");
    const usuario = await obtenerUsuarioDB(id);
    console.log(`Usuario: ${usuario.nombre} | Rol: ${usuario.rol}`);
  } catch (error) {
    console.error("No se pudo cargar el perfil:", error.message);
  }
}

mostrarPerfil(1);
```

::: warning `await` requiere `async`
Solo puedes usar `await` dentro de funciones marcadas con `async` (o en el nivel superior de un módulo ES).
:::

## Reto práctico
Reescribe el consumo de `verificarConexion` de la lección anterior utilizando una función `async` con `await` y `try / catch`.
