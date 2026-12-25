# 5.2 Promesas (`Promise`, `.then`, `.catch`)

Una **Promesa** representa el resultado futuro de una operación asíncrona. Puede estar en tres estados: **pendiente** (*pending*), **resuelta** (*fulfilled*) o **rechazada** (*rejected*).

## Crear y consumir una Promesa

```javascript
function verificarConexion(servidorOnline) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (servidorOnline) {
        resolve("Conexión establecida con éxito");
      } else {
        reject(new Error("Tiempo de espera agotado (Timeout)"));
      }
    }, 800);
  });
}

verificarConexion(true)
  .then((mensaje) => console.log("OK:", mensaje))
  .catch((err) => console.error("FALLO:", err.message))
  .finally(() => console.log("Verificación terminada."));
```

## `Promise.all()` (Ejecutar varias promesas en paralelo)

```javascript
const p1 = Promise.resolve("Usuarios cargados");
const p2 = Promise.resolve("Posts cargados");

Promise.all([p1, p2]).then((resultados) => {
  console.log(resultados); // [ 'Usuarios cargados', 'Posts cargados' ]
});
```

## Reto práctico
Crea una función `esperar(ms)` que devuelva una `Promise` que se resuelva tras `ms` milisegundos usando `setTimeout`.
