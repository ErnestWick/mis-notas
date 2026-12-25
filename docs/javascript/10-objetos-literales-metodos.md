# 3.2 Objetos literales, propiedades y métodos

Los objetos agrupan datos relacionados mediante pares **clave: valor** (*propiedades*) y acciones (*métodos*).

## Creación, acceso y modificación

```javascript
const servidor = {
  nombre: "prod-ubuntu-01",
  ip: "192.168.1.50",
  puerto: 8080,
  activo: true,
  reiniciar() {
    console.log(`Reiniciando ${this.nombre} (${this.ip})...`);
  }
};

console.log(servidor.nombre); // "prod-ubuntu-01"
const campo = "ip";
console.log(servidor[campo]); // "192.168.1.50"

servidor.region = "us-east";
servidor.puerto = 443;
delete servidor.activo;

servidor.reiniciar();
```

## Encadenamiento opcional (`?.`) y utilidades de `Object`

```javascript
const usuario = {
  nombre: "Ernesto",
  perfil: { github: "ErnestWick" }
};

console.log(usuario.perfil?.github);      // "ErnestWick"
console.log(usuario.configuracion?.tema); // undefined (sin lanzar TypeError)

console.log(Object.keys(usuario));    // ["nombre", "perfil"]
console.log(Object.values(usuario));  // ["Ernesto", { github: "ErnestWick" }]
console.log(Object.entries(usuario)); // [["nombre", "Ernesto"], ["perfil", {...}]]
```

## Ejemplo práctico: Resumen dinámico de gastos por categoría

```javascript
const gastos = {
  hosting: 120,
  dominio: 250,
  cafe: 180
};

let total = 0;
for (const [categoria, monto] of Object.entries(gastos)) {
  console.log(`- ${categoria.toUpperCase()}: $${monto}`);
  total += monto;
}
console.log(`Total gastado: $${total}`);

// Salida esperada:
// - HOSTING: \$120
// - DOMINIO: \$250
// - CAFE: \$180
// Total gastado: \$550
```

## Reto práctico
Crea un objeto `carrito` con una propiedad `productos` (un array de objetos `{ nombre, precio }`) y un método `calcularTotal()` que use `this.productos.reduce(...)` para devolver la suma total.
