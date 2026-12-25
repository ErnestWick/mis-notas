# 3.3 Desestructuración y operadores Spread / Rest (`...`)

Estas características de ES6 permiten extraer datos de objetos y arreglos de forma limpia y combinar estructuras sin mutar las originales.

## Desestructuración de Objetos y Arrays

```javascript
const config = { host: "localhost", puerto: 5173 };
const { host: servidor, puerto, protocolo = "http" } = config;

console.log(`${protocolo}://${servidor}:${puerto}`); // "http://localhost:5173"

const coordenadas = [20.55, -103.44, 1560];
const [latitud, longitud] = coordenadas;
console.log(`Lat: ${latitud}, Lon: ${longitud}`); // "Lat: 20.55, Lon: -103.44"
```

## Operador *Spread* (`...` para expandir y clonar)

```javascript
const basico = ["ls", "cd", "pwd"];
const intermedio = ["grep", "find", "awk"];
const todosLosComandos = [...basico, ...intermedio, "sed"];

const usuarioBase = { nombre: "Ernesto", rol: "user", activo: true };
const usuarioAdmin = { ...usuarioBase, rol: "admin" };

console.log(usuarioBase.rol);  // "user"
console.log(usuarioAdmin.rol); // "admin"
```

## Operador *Rest* (`...` para agrupar el resto)

```javascript
function registrarEvento(tipo, ...etiquetas) {
  console.log(`Evento [${tipo}] -> Etiquetas:`, etiquetas);
}

registrarEvento("DEPLOY", "vitepress", "github-pages", "v1.0");

const { password, ...datosPublicos } = {
  id: 101,
  username: "ernestwick",
  password: "secreto_no_mostrar"
};
console.log(datosPublicos); // { id: 101, username: 'ernestwick' }
```

## Reto práctico
Tienes dos objetos: `const defaults = { tema: "oscuro", idioma: "es", notificaciones: true };` y `const preferenciasUsuario = { tema: "claro" };`. Combínalos usando *spread* en un objeto `configFinal` donde prevalezcan las preferencias del usuario, y luego desestructura `tema` e `idioma`.
