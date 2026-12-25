# 4.1 Clases, constructores y herencia (`class`, `extends`)

Las clases ofrecen una sintaxis clara para crear plantillas de objetos con propiedades y métodos compartidos.

## Clases y herencia

```javascript
class Usuario {
  constructor(nombre, email) {
    this.nombre = nombre;
    this.email = email;
    this.activo = true;
  }

  presentarse() {
    return `${this.nombre} (${this.email})`;
  }
}

class Administrador extends Usuario {
  constructor(nombre, email, permisos = ["leer", "escribir"]) {
    super(nombre, email); // Llama al constructor de Usuario
    this.permisos = permisos;
  }

  mostrarPermisos() {
    return `${this.nombre} tiene permisos: ${this.permisos.join(", ")}`;
  }
}

const admin = new Administrador("Ernesto", "ernesto@ejemplo.com", ["leer", "escribir", "borrar"]);
console.log(admin.presentarse());
console.log(admin.mostrarPermisos());

// Salida esperada:
// Ernesto (ernesto@ejemplo.com)
// Ernesto tiene permisos: leer, escribir, borrar
```

## Reto práctico
Crea una clase `Tarea` con `titulo` y `completada` (por defecto `false`) y un método `completar()` que cambie `completada` a `true`. Instancia dos tareas y muestra su estado.
