import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/mis-notas/',
  title: "Mis Notas",
  description: "Guías y cursos técnicos paso a paso",
  themeConfig: {
    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Comandos Linux', link: '/linux/01-navegacion' },
      { text: 'Admin. Linux', link: '/administracion-linux/01-primeros-pasos' },
      { text: 'Git y GitHub', link: '/git/01-introduccion-y-arquitectura' },
      { text: 'JavaScript', link: '/javascript/01-introduccion-entorno' },
      { text: 'SQL Server', link: '/sql/01-introduccion-arquitectura' }
    ],
    sidebar: {
      '/linux/': [
        {
          text: '1. Fundamentos de Terminal',
          items: [
            { text: '1.1 Navegación básica', link: '/linux/01-navegacion' },
            { text: '1.2 Comandos de archivos y directorios', link: '/linux/02-archivos-y-directorios' },
            { text: '1.3 Lectura y visualización', link: '/linux/03-lectura-y-visualizacion' },
            { text: '1.4 Comodines y productividad', link:'/linux/04-comodines-y-productividad'},
          ]
        },
        {
          text: '2. Gestión de Archivos y Directorios',
          items: [
            { text: '2.1 Jerarquia de carpetas', link: '/linux/05-jerarquia-de-carpetas' },
            { text: '2.2 El superusuario (sudo)', link: '/linux/06-superusuario-sudo' },
            { text: '2.3 Permisos de archivos y directorios', link: '/linux/07-permisos-chmod' },
            { text: '2.4 Propietarios y grupos (chown)', link: '/linux/08-propietarios-y-grupos' },
            { text: '2.5 Enlaces simbólicos y duros (ln)', link: '/linux/09-enlaces-ln' },
          ]
        },
        {
          text: '3. Búsqueda, Filtros y Flujo de Datos',
          items: [
            { text: '3.1 Búsqueda de archivos y comandos (find, which, whereis)', link: '/linux/10-busqueda-find-which-whereis' },
            { text: '3.2 Filtrado de texto dentro de archivos (grep)', link: '/linux/11-filtrado-texto-grep' },
            { text: '3.3 Redirección de entrada y salida (>, >>, 2>/dev/null)', link: '/linux/12-redireccion-entrada-salida' },
            { text: '3.4 Tuberías o pipes (|, wc, sort)', link: '/linux/13-tuberias-pipes-wc-sort' },
          ]
        },
        {
          text: '4. Edición de Texto y Gestión de Software',
          items: [
            { text: '4.1 Editores en terminal (nano y vim)', link: '/linux/14-editores-terminal-nano-vim' },
            { text: '4.2 Gestión de paquetes tradicional (apt)', link: '/linux/15-gestion-paquetes-apt' },
            { text: '4.3 Paquetes modernos y portables (snap, flatpak, .deb)', link: '/linux/16-paquetes-modernos-snap-flatpak' },
            { text: '4.4 Compresión y empaquetado (tar, gzip, zip)', link: '/linux/17-compresion-empaquetado-tar-zip' },
          ]
        },
        {
          text: '5. Monitoreo, Procesos y Almacenamiento',
          items: [
            { text: '5.1 Gestión de procesos (ps, top, htop, kill)', link: '/linux/18-gestion-procesos-ps-top-kill' },
            { text: '5.2 Espacio en disco y particiones (df, du, lsblk)', link: '/linux/19-espacio-disco-particiones' },
            { text: '5.3 Memoria RAM y hardware (free, lscpu, uname)', link: '/linux/20-memoria-ram-hardware' },
          ]
        },
        {
          text: '6. Redes y Automatización Básica (Bash)',
          items: [
            { text: '6.1 Diagnóstico de red y descargas (ip, ping, curl, wget)', link: '/linux/21-redes-descargas-ip-curl' },
            { text: '6.2 Conexión remota segura (ssh básico)', link: '/linux/22-conexion-remota-ssh' },
            { text: '6.3 Tu primer script en Bash', link: '/linux/23-primer-script-bash' },
            { text: '6.4 Tareas programadas (crontab)', link: '/linux/24-tareas-programadas-crontab' },
          ]
        }
      ],

      '/administracion-linux/': [
        {
          text: 'Administración y Mantenimiento Linux',
          items: [
            { text: '1. Primeros Pasos y Orientación', link: '/administracion-linux/01-primeros-pasos' },
            { text: '2. Instalación de Aplicaciones', link: '/administracion-linux/02-instalar-aplicaciones' },
            { text: '3. Espacio en Disco', link: '/administracion-linux/03-espacio-disco' },
            { text: '4. Limpieza y Mantenimiento', link: '/administracion-linux/04-limpieza-sistema' },
            { text: '5. Rendimiento y Procesos', link: '/administracion-linux/05-rendimiento-procesos' },
            { text: '6. Atajos y Productividad', link: '/administracion-linux/06-atajos-productividad' },
            { text: '7. Búsqueda de Archivos', link: '/administracion-linux/07-busqueda-archivos' },
            { text: '8. Redes y Respaldos', link: '/administracion-linux/08-redes-respaldos' },
        { text: '09. Personalización del entorno', link: '/administracion-linux/09-personalizacion-entorno' },
          ]
        }
      ],

      '/git/': [
        {
          text: '1. Fundamentos y Primeros Pasos',
          items: [
            { text: '1.1 Introducción a Git y arquitectura', link: '/git/01-introduccion-y-arquitectura' },
            { text: '1.2 Instalación y configuración inicial', link: '/git/02-instalacion-y-configuracion' },
            { text: '1.3 Iniciar y clonar repositorios', link: '/git/03-iniciar-y-clonar' },
            { text: '1.4 El ciclo diario de trabajo', link: '/git/04-ciclo-diario' },
          ]
        },
        {
          text: '2. Inspección, Historial y Control de Archivos',
          items: [
            { text: '2.1 Exploración del historial', link: '/git/05-exploracion-historial' },
            { text: '2.2 Comparación de diferencias (git diff)', link: '/git/06-comparacion-diferencias' },
            { text: '2.3 Ignorar archivos (.gitignore)', link: '/git/07-ignorar-archivos' },
            { text: '2.4 Mover y eliminar archivos', link: '/git/08-mover-y-eliminar' },
          ]
        },
        {
          text: '3. Deshacer Cambios y Corrección de Errores',
          items: [
            { text: '3.1 Descartar cambios locales (git restore)', link: '/git/09-descartar-cambios-restore' },
            { text: '3.2 Retroceder en el historial (git reset)', link: '/git/10-retroceder-historial-reset' },
            { text: '3.3 Revertir commits públicos (git revert)', link: '/git/11-revertir-commits-revert' },
            { text: '3.4 Corregir el último commit (--amend)', link: '/git/12-corregir-ultimo-commit-amend' },
          ]
        },
        {
          text: '4. Ramas (Branches) y Flujos de Integración',
          items: [
            { text: '4.1 Fundamentos y gestión de ramas', link: '/git/13-gestion-de-ramas' },
            { text: '4.2 Fusión de ramas (git merge)', link: '/git/14-fusion-de-ramas-merge' },
            { text: '4.3 Reorganización limpia (git rebase)', link: '/git/15-reorganizacion-rebase' },
            { text: '4.4 Guardado temporal (git stash)', link: '/git/16-guardado-temporal-stash' },
            { text: '4.5 Traer commits específicos (cherry-pick)', link: '/git/17-traer-commits-cherry-pick' },
          ]
        },
        {
          text: '5. Trabajo Remoto y Colaboración en GitHub',
          items: [
            { text: '5.1 Conexión remota y llaves SSH', link: '/git/18-conexion-remota-y-ssh' },
            { text: '5.2 Sincronización (push, fetch, pull)', link: '/git/19-sincronizacion-remota' },
            { text: '5.3 Colaboración (Forks y Pull Requests)', link: '/git/20-colaboracion-github' },
            { text: '5.4 Etiquetas y Releases (git tag)', link: '/git/21-etiquetas-y-releases' },
          ]
        },
        {
          text: '6. Estrategias de Trabajo en Equipo (Workflows)',
          items: [
            { text: '6.1 Modelos de ramificación', link: '/git/22-modelos-de-ramificacion' },
            { text: '6.2 Gestión de proyectos en GitHub', link: '/git/23-gestion-proyectos-github' },
          ]
        },
        {
          text: '7. Herramientas Avanzadas, Rescate y Automatización',
          items: [
            { text: '7.1 Rescate de emergencias (git reflog)', link: '/git/24-rescate-emergencias-reflog' },
            { text: '7.2 Auditoría y caza de bugs (blame/bisect)', link: '/git/25-auditoria-caza-bugs' },
            { text: '7.3 Submódulos y worktrees', link: '/git/26-submodulos-y-worktrees' },
            { text: '7.4 Automatización (Hooks y Actions)', link: '/git/27-automatizacion-hooks-actions' },
            { text: '7.5 Productividad, alias y lazygit', link: '/git/28-productividad-alias-lazygit' },
          ]
        },
        {
          text: '8. Práctica y Escenarios Reales',
          items: [
            { text: '8.1 Recetario de escenarios (De la A a la Z)', link: '/git/29-ejemplos-escenarios-reales' },
          ]
        },
      ],

      '/javascript/': [
        {
          text: '1. Fundamentos y Control de Flujo',
          items: [
            { text: '1.1 Introducción y entorno (Node.js)', link: '/javascript/01-introduccion-entorno' },
            { text: '1.2 Variables y tipos de datos', link: '/javascript/02-variables-tipos-datos' },
            { text: '1.3 Operadores y conversión de tipos', link: '/javascript/03-operadores-conversion' },
            { text: '1.4 Condicionales y lógica booleana', link: '/javascript/04-condicionales-logica' },
            { text: '1.5 Bucles e iteraciones', link: '/javascript/05-bucles-iteraciones' },
          ]
        },
        {
          text: '2. Funciones y Ámbito (Scope)',
          items: [
            { text: '2.1 Declaración de funciones, parámetros y retorno', link: '/javascript/06-funciones-parametros-retorno' },
            { text: '2.2 Expresiones de función y Arrow Functions', link: '/javascript/07-arrow-functions-callbacks' },
            { text: '2.3 Scope, hoisting y closures', link: '/javascript/08-scope-hoisting-closures' },
          ]
        },
        {
          text: '3. Estructuras de Datos y Métodos Modernos',
          items: [
            { text: '3.1 Arrays y métodos esenciales', link: '/javascript/09-arrays-metodos-esenciales' },
            { text: '3.2 Objetos literales, propiedades y métodos', link: '/javascript/10-objetos-literales-metodos' },
            { text: '3.3 Desestructuración y Spread / Rest (...)', link: '/javascript/11-desestructuracion-spread-rest' },
            { text: '3.4 Template Literals, Fechas y JSON', link: '/javascript/12-strings-fechas-json' },
          ]
        },
        {
          text: '4. POO, Módulos y Manejo de Errores',
          items: [
            { text: '4.1 Clases, constructores y herencia', link: '/javascript/13-clases-herencia' },
            { text: '4.2 Módulos ES (import / export)', link: '/javascript/14-modulos-es' },
            { text: '4.3 Manejo de errores (try / catch / finally)', link: '/javascript/15-manejo-errores' },
          ]
        },
        {
          text: '5. Asincronía y Consumo de APIs',
          items: [
            { text: '5.1 El Event Loop y callbacks', link: '/javascript/16-event-loop-callbacks' },
            { text: '5.2 Promesas (Promise, .then, .catch)', link: '/javascript/17-promesas' },
            { text: '5.3 Async / Await en la práctica', link: '/javascript/18-async-await' },
            { text: '5.4 Peticiones HTTP con fetch y APIs REST', link: '/javascript/19-fetch-apis-rest' },
          ]
        },
        {
          text: '6. JavaScript en el Navegador (DOM) y Práctica',
          items: [
            { text: '6.1 Selección y manipulación del DOM', link: '/javascript/20-manipulacion-dom' },
            { text: '6.2 Eventos del usuario y formularios', link: '/javascript/21-eventos-formularios' },
            { text: '6.3 Almacenamiento local (localStorage)', link: '/javascript/22-almacenamiento-local' },
            { text: '6.4 Recetario de proyectos y retos finales', link: '/javascript/23-recetario-proyectos' },
          ]
        }
      ],
      '/sql/': [
        {
          text: '1. Fundamentos y Entorno SQL Server',
          items: [
            { text: '1.1 Arquitectura de SQL Server y SSMS', link: '/sql/01-introduccion-arquitectura' },
            { text: '1.2 Tipos de datos en T-SQL', link: '/sql/02-tipos-datos-tsql' },
            { text: '1.3 Creación de bases y tablas (DDL)', link: '/sql/03-ddl-bases-tablas' },
          ]
        },
        {
          text: '2. Integridad y Modelado Profesional',
          items: [
            { text: '2.1 Primary Key, IDENTITY y UUID', link: '/sql/04-primary-key-identity' },
            { text: '2.2 Foreign Key e integridad referencial', link: '/sql/05-foreign-key-integridad' },
            { text: '2.3 Constraints y Normalización', link: '/sql/06-constraints-normalizacion' },
          ]
        },
        {
          text: '3. Consultas Básicas y DML',
          items: [
            { text: '3.1 INSERT, SELECT, WHERE y OUTPUT', link: '/sql/07-insert-select-where' },
            { text: '3.2 Operadores y manejo de NULL', link: '/sql/08-operadores-nulos' },
            { text: '3.3 Ordenamiento y Paginación', link: '/sql/09-ordenamiento-paginacion' },
            { text: '3.4 UPDATE, DELETE y MERGE', link: '/sql/10-update-delete-merge' },
          ]
        },
        {
          text: '4. Agregaciones y Reportes',
          items: [
            { text: '4.1 GROUP BY, HAVING y agregaciones', link: '/sql/11-agregaciones-group-by' },
            { text: '4.2 Lógica condicional (CASE, IIF)', link: '/sql/12-case-logica-condicional' },
            { text: '4.3 Funciones de texto, fechas y conversión', link: '/sql/13-funciones-texto-fechas' },
          ]
        },
        {
          text: '5. Uniones (JOINs) y Conjuntos',
          items: [
            { text: '5.1 INNER JOIN y LEFT JOIN', link: '/sql/14-inner-left-join' },
            { text: '5.2 FULL, CROSS y SELF JOIN', link: '/sql/15-full-cross-self-join' },
            { text: '5.3 UNION, INTERSECT, EXCEPT y APPLY', link: '/sql/16-operadores-conjuntos' },
          ]
        },
        {
          text: '6. Subconsultas y CTEs (Senior)',
          items: [
            { text: '6.1 Subconsultas y EXISTS', link: '/sql/17-subconsultas-exists' },
            { text: '6.2 Expresiones de Tabla Común (CTEs)', link: '/sql/18-ctes-with' },
            { text: '6.3 CTEs Recursivos (Árboles y Jerarquías)', link: '/sql/19-ctes-recursivos' },
          ]
        },
        {
          text: '7. Window Functions (Analítica)',
          items: [
            { text: '7.1 OVER, PARTITION BY y Ranking', link: '/sql/20-window-ranking' },
            { text: '7.2 LAG, LEAD y Acumulados móviles', link: '/sql/21-window-lag-lead-acumulados' },
          ]
        },
        {
          text: '8. Transacciones y Seguridad',
          items: [
            { text: '8.1 Transacciones ACID y TRY...CATCH', link: '/sql/22-transacciones-try-catch' },
            { text: '8.2 Aislamiento, Bloqueos y Deadlocks', link: '/sql/23-aislamiento-bloqueos' },
            { text: '8.3 Usuarios, Roles, Permisos y SQLi', link: '/sql/24-seguridad-permisos' },
          ]
        },
        {
          text: '9. Programación en T-SQL',
          items: [
            { text: '9.1 Vistas y Funciones (UDF)', link: '/sql/25-vistas-funciones' },
            { text: '9.2 Procedimientos Almacenados (SP)', link: '/sql/26-stored-procedures' },
            { text: '9.3 Triggers y Auditoría', link: '/sql/27-triggers-auditoria' },
          ]
        },
        {
          text: '10. Optimización y Arquitectura (Gurú)',
          items: [
            { text: '10.1 Índices Clustered, Non-Clustered e INCLUDE', link: '/sql/28-indices-clustered-nonclustered' },
            { text: '10.2 Planes de Ejecución y SARGability', link: '/sql/29-planes-ejecucion-tuning' },
            { text: '10.3 Respaldos, Mantenimiento y DBCC', link: '/sql/30-respaldos-mantenimiento-dba' },
          ]
        }
      ],
    }
  }
})
