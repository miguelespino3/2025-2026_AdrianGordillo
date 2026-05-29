![Logo](img/logo.png)

---

|                           |                                                                |
| ------------------------- | -------------------------------------------------------------- |
| **Título del proyecto**   | Medina Burguers — Aplicación Web de Gestión y Pedidos Online   |
| **Ciclo Formativo**       | Desarrollo de Aplicaciones Web (DAW)                           |
| **Centro educativo**      | ![logosuarez](img/suarez.jpg)                                  |
| **Autor/a**               | Adrian Gordillo                                                |
| **Tutor/a**               | Jose Andres Paredes                                            |
| **Fecha de presentación** | Mayo / 2026                                                    |
| **Repositorio**           | https://github.com/suarezfigueroa/2025-2026_AdrianGordillo.git |

---

## Índice

1. [Introducción](#3-introducción)
2. [Objetivos del proyecto](#4-objetivos-del-proyecto)
3. [Justificación del proyecto](#5-justificación-del-proyecto)
   - 5.1 [Análisis de mercado](#51-análisis-de-mercado)
   - 5.2 [Vinculación con el Ciclo Formativo](#52-vinculación-con-el-ciclo-formativo)
4. [Recursos utilizados](#6-recursos-utilizados)
   - 6.1 [Entornos de desarrollo](#61-entornos-de-desarrollo)
   - 6.2 [Lenguajes de programación](#62-lenguajes-de-programación)
   - 6.3 [Utilidades y recursos](#63-utilidades-y-recursos)
5. [Tecnologías de desarrollo](#7-tecnologías-de-desarrollo)
6. [Diseño del proyecto](#8-diseño-del-proyecto)
   - 8.1 [Diseño de la base de datos](#81-diseño-de-la-base-de-datos)
   - 8.2 [Carga de datos inicial](#82-carga-de-datos-inicial)
   - 8.3 [Diseño de la interfaz de usuario](#83-diseño-de-la-interfaz-de-usuario)
   - 8.4 [Roles de la aplicación](#84-roles-de-la-aplicación)
   - 8.5 [Usuarios de prueba](#85-usuarios-de-prueba)
7. [Lógica y codificación](#9-lógica-y-codificación)
   - 9.1 [Principales procesos](#91-principales-procesos)
   - 9.2 [Aspectos relevantes de la implementación](#92-aspectos-relevantes-de-la-implementación)
8. [Despliegue Web](#10-despliegue-web)
9. [Manual de usuario](#11-manual-de-usuario)
10. [Conclusiones y aspectos a mejorar](#12-conclusiones-y-aspectos-a-mejorar)
11. [Bibliografía](#13-bibliografía)
12. [Anexos](#anexos)

---

## 3. Introducción

**Medina Burguers** es una aplicación web completa desarrollada para gestionar el negocio de una hamburguesería artesanal. La aplicación permite a los clientes consultar la carta, añadir productos al carrito y realizar pedidos online, mientras que el personal del establecimiento puede gestionar dichos pedidos en tiempo real desde su propio panel de control.

El proyecto nace de la necesidad real de digitalizar un pequeño negocio de restauración, proporcionando una herramienta moderna, funcional y fácil de usar tanto para clientes como para el equipo de trabajo. La digitalización de este tipo de negocios se ha convertido en una necesidad desde la pandemia de 2020, que aceleró drásticamente la adopción de los pedidos online en el sector de la hostelería.

La aplicación está desarrollada como una **SPA (Single Page Application)**, lo que significa que toda la navegación ocurre dentro de una única página sin recargas, ofreciendo una experiencia de usuario fluida y rápida similar a la de una aplicación móvil nativa. El usuario navega entre secciones de forma instantánea, sin esperar a que el servidor sirva una nueva página HTML completa en cada clic.

La paleta de colores elegida — rojo (`#e63000`), amarillo (`#ffcc00`) y negro (`#1a1a1a`) — refleja la identidad visual de una hamburguesería moderna y dinámica, diferenciándose de otras aplicaciones del sector que suelen usar colores más corporativos y fríos.

El proyecto ha sido desarrollado íntegramente por un único alumno como proyecto final de ciclo, abarcando todas las capas de la aplicación: diseño de la base de datos, backend en PHP, frontend en JavaScript puro y diseño CSS personalizado.

---

## 4. Objetivos del proyecto

El proyecto tiene los siguientes objetivos principales:

- Desarrollar una aplicación web completa con frontend y backend propios, sin depender de frameworks externos.
- Permitir a los clientes registrados consultar la carta de productos organizada por categorías (hamburguesas, combos, bebidas y postres).
- Implementar un sistema de carrito de la compra persistente durante la sesión que conecte directamente con el formulario de pedido.
- Crear un sistema de gestión de pedidos en tiempo real para el personal del local, con posibilidad de actualizar el estado de cada pedido.
- Implementar un sistema de autenticación seguro con tres roles diferenciados: cliente, empleado y administrador, cada uno con su propia interfaz adaptada.
- Ofrecer al administrador herramientas para gestionar la carta de productos, dar de alta nuevos empleados y gestionar los mensajes de los clientes.
- Garantizar la seguridad de los datos mediante contraseñas cifradas con bcrypt, consultas preparadas contra inyección SQL y control de permisos en cada endpoint de la API.
- Diseñar una interfaz moderna, responsiva y con identidad visual propia, adaptada a dispositivos móviles, tablets y escritorio.
- Implementar un formulario de contacto con selector de destinatario (manager/jefe o administración) para una gestión eficiente de las consultas entrantes.
- Documentar el proyecto de forma completa siguiendo el esquema de documentación del ciclo formativo.

---

## 5. Justificación del proyecto

### 5.1 Análisis de mercado

La transformación digital de la hostelería es una tendencia imparable. Plataformas como **Glovo**, **Just Eat** o **Uber Eats** dominan el sector de los pedidos a domicilio, pero cobran comisiones de entre el 20% y el 35% a los negocios por cada pedido. Para una hamburguesería artesanal de barrio, estas comisiones representan un coste insostenible que puede llevarse por delante el margen de beneficio de cada venta.

La solución propuesta es una **plataforma de pedidos propia**, sin intermediarios, que permite al negocio mantener el 100% del margen de cada venta. Además, al tener control total sobre la plataforma, el negocio puede:

- Actualizar la carta en cualquier momento desde el panel de administración, sin depender de ningún tercero.
- Gestionar su propio equipo de empleados, con alta y baja desde el panel de control.
- Comunicarse directamente con los clientes a través del formulario de contacto integrado.
- Conocer mejor a sus clientes al tener acceso directo a los datos de pedidos.

**Comparativa con herramientas del mercado:**

| Herramienta         | Tipo                  | Coste             | Personalización |
| ------------------- | --------------------- | ----------------- | --------------- |
| Glovo/Just Eat      | Marketplace           | 20-35% por pedido | Ninguna         |
| TakeAway Manager    | SaaS                  | ~50€/mes          | Limitada        |
| Orda                | SaaS                  | ~30€/mes          | Media           |
| **Medina Burguers** | **Desarrollo propio** | **0€**            | **Total**       |

**Medina Burguers** es una solución 100% a medida, sin costes recurrentes, adaptable en cualquier momento y con plena propiedad del negocio sobre su plataforma y sus datos.

### 5.2 Vinculación con el Ciclo Formativo

Este proyecto integra los conocimientos adquiridos a lo largo del ciclo de DAW:

| Módulo                             | Aplicación en el proyecto                                     |
| ---------------------------------- | ------------------------------------------------------------- |
| Desarrollo Web en Entorno Cliente  | JavaScript puro, SPA, DOM, Fetch API, eventos                 |
| Desarrollo Web en Entorno Servidor | PHP, sesiones, API REST, conexión con MySQL                   |
| Bases de Datos                     | Diseño E/R, modelo relacional, consultas SQL, claves foráneas |
| Diseño de Interfaces Web           | CSS3, diseño responsivo, UX/UI, paleta de colores             |
| Implantación de Aplicaciones Web   | Configuración XAMPP, estructura de carpetas, seguridad        |

En el módulo de **Desarrollo Web en Entorno Cliente** se aplica el patrón SPA, el manejo de eventos del DOM, las peticiones asíncronas con `fetch` y `async/await`, y la gestión del estado de la aplicación a través de variables globales en JavaScript.

En el módulo de **Desarrollo Web en Entorno Servidor** se desarrolla una API REST completa en PHP, con gestión de sesiones, autenticación con contraseñas cifradas, validación de permisos por rol y protección contra las vulnerabilidades más comunes (XSS, inyección SQL).

En el módulo de **Bases de Datos** se diseña un esquema relacional completo con 10 tablas, relaciones entre ellas mediante claves foráneas, y se implementa la carga de datos inicial con un script SQL.

---

## 6. Recursos utilizados

### 6.1 Entornos de desarrollo

- **Visual Studio Code** — Editor de código principal. Se utilizaron extensiones como PHP Intelephense, ESLint y Live Server para agilizar el desarrollo.
- **XAMPP 8.2** — Entorno de servidor local que incluye Apache 2.4, MariaDB 10.4 y PHP 8.2. Permite ejecutar la aplicación en local sin necesidad de un servidor externo.
- **phpMyAdmin** — Interfaz web para la gestión visual de la base de datos: creación de tablas, inserción de datos y ejecución de consultas SQL.
- **Google Chrome DevTools** — Herramienta de depuración integrada en el navegador. Se utilizaron las pestañas de Consola, Red y Elementos para depurar JavaScript, CSS y peticiones HTTP.

### 6.2 Lenguajes de programación

| Lenguaje              | Uso                                                                |
| --------------------- | ------------------------------------------------------------------ |
| **PHP 8.2**           | Backend: API REST, sesiones, acceso a base de datos, autenticación |
| **JavaScript (ES6+)** | Frontend: SPA, peticiones fetch, manipulación del DOM, carrito     |
| **HTML5**             | Estructura de todas las vistas de la aplicación                    |
| **CSS3**              | Estilos, diseño responsivo, animaciones, variables CSS             |
| **SQL (MariaDB)**     | Definición y manipulación de la base de datos                      |

**PHP** se utiliza exclusivamente en el lado del servidor. No genera HTML directamente (salvo `index.php`), sino que actúa como API devolviendo respuestas en formato JSON que el JavaScript del frontend consume.

**JavaScript** gestiona toda la lógica de la interfaz: navegación entre vistas, carrito, formularios, peticiones a la API y adaptación de la interfaz según el rol del usuario. Se usa JavaScript moderno (ES6+) con `async/await`, `arrow functions`, `template literals` y desestructuración.

**CSS3** incluye el uso de Custom Properties (variables CSS), CSS Grid, Flexbox, animaciones con `@keyframes` y Media Queries para el diseño responsivo. No se usa ningún framework CSS como Bootstrap o Tailwind.

### 6.3 Utilidades y recursos

- **Font Awesome 6.5** — Librería de iconos vectoriales cargada desde CDN. URL: https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css
- **Google Maps Embed API** — Mapa de ubicación del restaurante en la página de contacto, embebido mediante iframe (uso gratuito sin API key para mapas estáticos).
- **Imágenes de productos** — Fotografías de hamburguesas y productos obtenidas de bancos de imágenes libres de derechos (Unsplash, Pexels).
- **WhatsApp API (wa.me)** — Enlace directo a WhatsApp para pedidos urgentes desde la página de contacto.

---

## 7. Tecnologías de desarrollo

### SPA (Single Page Application)

La arquitectura elegida es una SPA desarrollada sin frameworks, usando JavaScript puro. Toda la aplicación se carga en `index.php` y las vistas se intercambian dinámicamente mediante `fetch` y manipulación del DOM. Esto elimina las recargas de página y ofrece una navegación fluida.

El sistema de enrutamiento es simple y propio: un objeto `rutas` en JavaScript mapea nombres de vistas a rutas de archivos HTML. Al navegar, se hace `fetch` del HTML correspondiente y se inyecta en el contenedor principal mediante `innerHTML`.

```javascript
const rutas = {
  inicio: "vistas/PaginaInicial.html",
  carta: "vistas/Carta.html",
  pedido: "vistas/Pedido.html",
  "panel-admin": "vistas/paneladmin.html",
  // ...
};
```

**Alternativas consideradas:** React, Vue.js, Angular. Se descartaron para demostrar el dominio del JavaScript puro sin abstracción de frameworks, y para evitar dependencias externas que compliquen el despliegue.

### API REST con PHP

El backend expone una serie de endpoints PHP en la carpeta `/api` que devuelven JSON. El frontend consume estos endpoints mediante `fetch`. Esta arquitectura desacopla completamente el frontend del backend, permitiendo en el futuro reemplazar cualquiera de los dos sin afectar al otro.

Cada endpoint sigue el mismo patrón:

```php
<?php
session_start();
include 'config.php';
header('Content-Type: application/json');
// Validación de permisos
// Lógica de negocio
// Respuesta JSON
echo json_encode([...]);
exit;
?>
```

### MariaDB (MySQL)

Sistema gestor de base de datos relacional usado a través de la extensión `mysqli` de PHP con consultas preparadas (`prepare` + `bind_param`) para prevenir inyección SQL. Se eligió MariaDB por su integración nativa con XAMPP y su compatibilidad total con MySQL estándar.

### Sesiones PHP

El control de autenticación se gestiona mediante `$_SESSION` de PHP. Al cargar `index.php`, el servidor inyecta los datos de sesión como objeto JavaScript, permitiendo que el frontend adapte la interfaz según el rol del usuario sin peticiones adicionales al servidor en cada navegación.

### CSS3 personalizado

Todo el diseño está construido con CSS puro, sin frameworks como Bootstrap. Se utilizan:

- **CSS Custom Properties** para la paleta de colores y espaciados reutilizables.
- **CSS Grid** para layouts de dos y tres columnas en paneles y grids de productos.
- **Flexbox** para la alineación de elementos dentro de componentes.
- **@keyframes** para la animación del ticker de noticias en la página "Nosotros" y el bounce del icono de burger en la pantalla de login.
- **Media Queries** para el diseño responsivo en móviles (< 768px) y tablets (< 1024px).

---

## 8. Diseño del proyecto

### 8.1 Diseño de la base de datos

#### Diagrama Entidad-Relación

```
USUARIOS (1) ─────────────────────────────────────────────────┐
    │                                                          │
    ├──< CLIENTES (1) ────< PEDIDOS (1) ────< DETALLE_PEDIDO >──── PRODUCTOS >── PROVEEDORES
    │                           │
    │                        VENTAS (1) ────< PAGOS
    │
    └──< EMPLEADOS

CONTACTOS  (mensajes del formulario web, independiente)


```

![entidad-relacion](img/entidad-relacion.png)

#### Descripción de entidades

**USUARIOS** — Entidad central del sistema. Contiene todos los usuarios independientemente de su rol. El campo `rol` discrimina entre `cliente`, `empleado` y `admin`.

**CLIENTES** — Extensión de USUARIOS para los usuarios con rol cliente. Almacena datos adicionales como teléfono y dirección.

**EMPLEADOS** — Extensión de USUARIOS para el personal. Almacena puesto y salario.

**PRODUCTOS** — Catálogo completo de la carta. Cada producto tiene nombre, descripción, precio, stock, categoría y ruta de imagen.

**PEDIDOS** — Registro de cada pedido realizado. Incluye el tipo (domicilio/recogida/mesa), estado, fecha, dirección y notas especiales.

**DETALLE_PEDIDO** — Líneas de cada pedido. Relaciona cada pedido con sus productos y almacena la cantidad y precio en el momento de la compra.

**VENTAS** — Resumen económico de cada pedido con el total calculado.

**CONTACTOS** — Mensajes del formulario de contacto web, con campo `destino` para dirigirlos al empleado o al admin.

#### Modelo Relacional

```
usuarios    (id_usuario PK, nombre, email, password, rol, fecha_registro)
clientes    (id_cliente PK, id_usuario FK→usuarios, telefono, direccion)
empleados   (id_empleado PK, id_usuario FK→usuarios, puesto, salario)
proveedores (id_proveedor PK, nombre, telefono, email)
productos   (id_producto PK, id_proveedor FK→proveedores, nombre, descripcion,
             precio, stock, categoria, imagen)
pedidos     (id_pedido PK, id_cliente FK→clientes, fecha_pedido, estado,
             tipo, direccion, notas)
detalle_pedido (id_detalle PK, id_pedido FK→pedidos, id_producto FK→productos,
                cantidad, precio_unitario)
ventas      (id_venta PK, id_pedido FK→pedidos, total, fecha_venta)
pagos       (id_pago PK, id_venta FK→ventas, metodo, monto, fecha_pago)
contactos   (id_contacto PK, nombre, email, asunto, mensaje, destino, fecha)
```

**Restricciones de integridad referencial:**

- `clientes.id_usuario` → `usuarios.id_usuario` ON DELETE CASCADE
- `empleados.id_usuario` → `usuarios.id_usuario` ON DELETE CASCADE
- `productos.id_proveedor` → `proveedores.id_proveedor` ON DELETE SET NULL
- `pedidos.id_cliente` → `clientes.id_cliente` ON DELETE CASCADE
- `detalle_pedido.id_pedido` → `pedidos.id_pedido` ON DELETE CASCADE
- `detalle_pedido.id_producto` → `productos.id_producto` ON DELETE CASCADE
- `ventas.id_pedido` → `pedidos.id_pedido` ON DELETE CASCADE
- `pagos.id_venta` → `ventas.id_venta` ON DELETE CASCADE

### 8.2 Carga de datos inicial

Ver [Anexo I — Script SQL](#anexo-i--script-sql-de-creación-e-inserción-de-datos).

El script `medina.sql` incluido en la raíz del proyecto crea toda la estructura y carga los datos de ejemplo necesarios para probar la aplicación.
![BBDD](img/bbdd.png)

### 8.3 Diseño de la interfaz de usuario

La aplicación está dividida en las siguientes vistas, todas cargadas dinámicamente sin recarga de página:

| Vista                | Descripción                                                                                    |
| -------------------- | ---------------------------------------------------------------------------------------------- |
| `PaginaInicial.html` | Hero con CTA, sección de features, carta destacada y sección "sobre nosotros" con estadísticas |
| `Carta.html`         | Categorías de productos con imagen representativa y enlace a cada sección                      |
| `hamburguesas.html`  | Grid de productos de la categoría hamburguesas con botón de añadir al carrito                  |
| `combos.html`        | Grid de combos disponibles                                                                     |
| `bebidas.html`       | Grid de bebidas: refrescos, batidos y cervezas                                                 |
| `postres.html`       | Grid de postres: brownie, helado y tarta                                                       |
| `Pedido.html`        | Formulario de pedido con resumen lateral del carrito, selector de tipo y campos de fecha/hora  |
| `Nosotros.html`      | Ticker animado, hero con estadísticas, proceso en 4 pasos, valores y CTA                       |
| `Contacto.html`      | Formulario con selector visual de destinatario, datos de contacto y mapa de Google Maps        |
| `InicioSesion.html`  | Tarjeta de login centrada con animación del icono                                              |
| `Registrate.html`    | Formulario de registro con grid de dos columnas                                                |
| `paneladmin.html`    | Panel de administración con tres secciones: buzón, gestión de carta y alta de personal         |
| `PanelEmpleado.html` | Panel del empleado con sidebar lateral: pedidos pendientes, buzón e historial                  |

**Componentes reutilizables cargados dinámicamente:**

- `nav.html` — Navegación principal con menú adaptado al rol del usuario.
- `nav-carta.html` — Navegación específica de la sección de carta con contador del carrito.
- `fot.html` — Footer con links de exploración, horarios, teléfono de urgencias y formulario de newsletter.

**Carrito lateral (Sidebar):**
Componente deslizante desde la derecha con overlay de fondo. Accesible desde cualquier página de la carta pulsando el icono del carrito. Muestra los productos añadidos con sus precios y el total. Al pulsar "Confirmar Pedido" cierra el carrito y redirige al formulario de pedido con los productos ya cargados en el resumen.

**Diseño responsivo:**
Mediante CSS Grid y Media Queries la aplicación se adapta a tres breakpoints:

- Escritorio: layout completo de múltiples columnas.
- Tablet (< 1024px): columnas reducidas.
- Móvil (< 768px): layout de una columna, menú hamburguesa desplegable.

### 8.4 Roles de la aplicación

| Rol                 | Descripción                                   | Acceso                                                                                    |
| ------------------- | --------------------------------------------- | ----------------------------------------------------------------------------------------- |
| **Cliente**         | Usuario registrado que puede realizar pedidos | Menú completo (Inicio, Carta, Pedir, Nosotros, Contacto), carrito y formulario de pedido  |
| **Empleado / Jefe** | Personal del negocio                          | Panel con pedidos pendientes, buzón de mensajes dirigidos al local e historial de pedidos |
| **Admin**           | Administrador del sistema                     | Panel de control completo: buzón de administración, gestión de carta y alta de empleados  |

**Comportamiento de la navegación según rol:**

- El **cliente** ve el menú de navegación completo y puede acceder a todas las páginas públicas. Una vez logueado, el botón "Iniciar sesión" es reemplazado por "Hola, [nombre]".
- El **empleado** ve únicamente su panel de trabajo. Los enlaces del menú principal quedan ocultos para evitar distracciones.
- El **admin** ve únicamente su panel de control. Accede con el botón "🛡️ Panel Control" en la barra de navegación.

### 8.5 Usuarios de prueba

| Usuario  | Contraseña | Rol                       | Email                    |
| -------- | ---------- | ------------------------- | ------------------------ |
| `admin`  | `lucia`    | Administrador             | admin@medinaburguers.com |
| `jefe`   | `lucia`    | Empleado / Jefe de cocina | jefe@medinaburguers.com  |
| `adrian` | `lucia`    | Cliente                   | adriangordillo@gmail.com |
| `lucia`  | `lucia`    | Cliente                   | lucia@gmail.com          |

---

## 9. Lógica y codificación

### 9.1 Principales procesos

#### Flujo de pedido completo

```
1.  Cliente navega a la Carta desde el menú de navegación
2.  Selecciona una categoría (hamburguesas, combos, bebidas, postres)
3.  Pulsa "Añadir al carrito" en el producto deseado
4.  Se abre el sidebar lateral con el producto y el total actualizado
5.  El cliente puede seguir añadiendo más productos
6.  Pulsa "Confirmar Pedido" en el sidebar
7.  El sidebar se cierra y se carga la vista Pedido
8.  El cliente ve sus productos seleccionados con el total en el sidebar de resumen
9.  Selecciona el tipo: domicilio, recogida en local o en mesa
10. Si elige domicilio, introduce la dirección de entrega
11. Selecciona la fecha (no se pueden elegir fechas pasadas)
12. Selecciona la hora de entre las disponibles según el día
13. Opcionalmente añade notas especiales (sin cebolla, alérgenos, etc.)
14. Pulsa "Confirmar Pedido →"
15. Se llama a api/guardar_pedido_form.php via fetch
16. El pedido se guarda en la BD con estado "pendiente"
17. El cliente recibe confirmación y es redirigido al inicio
18. El jefe/empleado ve el nuevo pedido en su panel en tiempo real
19. El empleado actualiza el estado a "preparando" cuando empieza a elaborarlo
20. Cuando está listo, marca el pedido como "entregado"
```

#### Flujo de autenticación

```
1. Usuario rellena nombre de usuario y contraseña en el formulario de login
2. JavaScript intercepta el evento submit (sin recarga de página)
3. Se hace fetch POST a api/login.php con los datos del formulario
4. PHP busca el usuario en la BD por nombre o email
5. Verifica la contraseña con password_verify() contra el hash bcrypt almacenado
6. Si es correcto, crea la sesión PHP: $_SESSION['id_usuario'], ['nombre'], ['rol']
7. Devuelve JSON: {"success": true, "rol": "cliente", "nombre": "adrian"}
8. JavaScript redirige a index.php (window.location.href = "index.php")
9. index.php inyecta USER_SESSION con los datos de sesión
10. El frontend adapta la interfaz según el rol: menús, botones y paneles visibles
```

#### Alta de empleado por el admin

```
1. Admin accede a Panel Control → sección Personal
2. Rellena el formulario: nombre completo, usuario, contraseña, teléfono, email, puesto, salario
3. Pulsa "Dar de Alta →"
4. JavaScript llama a api/guardar_empleado.php via fetch con los datos del formulario
5. PHP hace password_hash() de la contraseña con bcrypt
6. Inserta en tabla usuarios con rol='empleado'
7. Inserta en tabla empleados con el id_usuario recién creado, puesto y salario
8. Devuelve {"success": true}
9. El nuevo empleado puede acceder inmediatamente con sus credenciales
```

#### Flujo de contacto

```
1. El usuario rellena el formulario de contacto
2. Selecciona el destinatario: Manager/Jefe o Administración
3. Introduce nombre, email, asunto y mensaje
4. Pulsa "Enviar Mensaje →"
5. JavaScript hace fetch POST a api/guardar_contacto.php con JSON
6. PHP inserta el mensaje en la tabla contactos con el campo destino correspondiente
7. El empleado ve los mensajes con destino="empleado" en su buzón
8. El admin ve los mensajes con destino="admin" en su panel de control
```

### 9.2 Aspectos relevantes de la implementación

#### Estructura de carpetas

```
Medina Burguers/
├── index.php                  ← Entrada única. Inyecta sesión PHP en JS
├── medina.sql                 ← Script SQL completo de la BD
├── css/
│   └── estilo.css             ← Todos los estilos de la aplicación (~900 líneas)
├── js/
│   └── script.js              ← Toda la lógica JavaScript SPA (~700 líneas)
├── api/                       ← Backend PHP (endpoints REST)
│   ├── config.php             ← Conexión a la BD con mysqli
│   ├── login.php              ← Autenticación de usuarios
│   ├── logout.php             ← Cierre de sesión
│   ├── Registro.php           ← Registro de nuevos clientes
│   ├── get_productos.php      ← Obtener productos (con filtro por categoría)
│   ├── guardar_producto.php   ← Añadir nuevo producto (solo admin)
│   ├── guardar_pedido_form.php← Guardar pedido completo con carrito
│   ├── guardar_pedido.php     ← Guardar pedido desde carrito directo
│   ├── get_pedidos_empleado.php ← Pedidos pendientes para el empleado
│   ├── update_estado_pedido.php ← Cambiar estado de un pedido
│   ├── buscar_pedidos.php     ← Búsqueda de pedidos para el historial
│   ├── get_perfil_empleado.php← Datos del perfil del empleado logueado
│   ├── guardar_empleado.php   ← Alta de nuevo empleado (solo admin)
│   ├── guardar_contacto.php   ← Guardar mensaje del formulario de contacto
│   ├── get_contactos.php      ← Mensajes del buzón del empleado
│   ├── get_mensajes_admin.php ← Mensajes del buzón del admin
│   ├── borrar_mensaje.php     ← Eliminar mensaje del buzón
│   └── eliminar_contacto.php  ← Alias de borrar_mensaje.php
├── vistas/                    ← Fragmentos HTML cargados dinámicamente
│   ├── PaginaInicial.html
│   ├── Carta.html
│   ├── hamburguesas.html
│   ├── combos.html
│   ├── bebidas.html
│   ├── postres.html
│   ├── Pedido.html
│   ├── Nosotros.html
│   ├── Contacto.html
│   ├── InicioSesion.html
│   ├── Registrate.html
│   ├── paneladmin.html
│   └── PanelEmpleado.html
├── nav-footer/                ← Componentes de cabecera y pie reutilizables
│   ├── nav.html               ← Navegación principal
│   ├── nav-carta.html         ← Navegación de la sección carta
│   └── fot.html               ← Footer
└── img/                       ← Imágenes de productos y recursos gráficos
```

#### Validación de datos

La validación se realiza en dos niveles para garantizar la integridad de los datos:

**Frontend (JavaScript):**

- Campos obligatorios vacíos antes de enviar formularios.
- Fecha mínima del pedido establecida como hoy (`inputFecha.min = new Date().toISOString().split("T")[0]`).
- Horas disponibles generadas dinámicamente según el día de la semana seleccionado.
- Verificación de que el carrito tiene productos antes de permitir confirmar un pedido.

**Backend (PHP):**

- Comprobación de campos obligatorios vacíos en cada endpoint.
- Verificación de que el `id_cliente` existe antes de crear un pedido.
- Validación del tipo de pedido contra valores permitidos.
- Sanitización de datos de entrada con `trim()` y `htmlspecialchars()`.

#### Control de acceso

Cada endpoint PHP verifica la sesión activa y el rol antes de ejecutar cualquier acción:

```php
// Ejemplo en get_pedidos_empleado.php
if (!isset($_SESSION['rol']) || ($_SESSION['rol'] !== 'empleado' && $_SESSION['rol'] !== 'admin')) {
    echo json_encode(["success" => false, "message" => "Sin permisos."]);
    exit;
}
```

Los tres niveles de control son:

1. **Sin sesión:** Cualquier endpoint que requiera autenticación devuelve error si no hay sesión activa.
2. **Por rol:** Los endpoints del empleado rechazan peticiones de clientes, y los del admin rechazan peticiones de empleados.
3. **Frontend:** La interfaz oculta botones y secciones que el rol actual no puede usar, aunque la validación real siempre está en el backend.

#### Inyección de sesión PHP en JavaScript

`index.php` inyecta los datos de sesión como objeto JavaScript al cargar la página:

```php
<?php
session_start();
$nombre  = $_SESSION['nombre']     ?? 'null';
$rol     = $_SESSION['rol']        ?? 'null';
$id      = $_SESSION['id_usuario'] ?? 'null';
$logeado = isset($_SESSION['id_usuario']) ? 'true' : 'false';
?>
<script>
const USER_SESSION = {
    logeado: <?= $logeado ?>,
    nombre:  "<?= htmlspecialchars($nombre) ?>",
    rol:     "<?= htmlspecialchars($rol) ?>",
    id:      <?= $id ?>
};
</script>
```

Esto permite que el frontend adapte la interfaz (menús, botones, paneles) según el rol sin peticiones adicionales al servidor en cada navegación.

#### Seguridad de contraseñas

Las contraseñas nunca se almacenan en texto plano. Se usa `password_hash()` con `PASSWORD_BCRYPT` al registrar o crear un usuario:

```php
$hash = password_hash($password, PASSWORD_BCRYPT);
```

Y `password_verify()` al autenticar:

```php
if ($user && password_verify($password, $user['password'])) {
    // Autenticación correcta
}
```

El algoritmo bcrypt incluye automáticamente un "salt" aleatorio y es resistente a ataques de fuerza bruta por su coste computacional configurable.

---

## 10. Despliegue Web

### Requisitos hardware

- Servidor con mínimo 1 GB de RAM.
- Al menos 10 GB de almacenamiento en disco.
- Conexión a Internet con IP fija o nombre de dominio configurado.

### Requisitos software

- **Sistema Operativo:** Linux (Ubuntu/Debian recomendado) o Windows Server.
- **Servidor Web:** Apache 2.4+ o Nginx.
- **PHP:** versión 8.0 o superior con extensión `mysqli` habilitada.
- **Base de datos:** MySQL 5.7+ o MariaDB 10.4+.

### Servidores utilizados

En desarrollo local se utiliza **XAMPP 8.2** (Apache + MariaDB + PHP 8.2) sobre Windows. Para un despliegue en producción, un **hosting compartido** con soporte PHP+MySQL como Hostinger, SiteGround o Ionos sería suficiente para el volumen de tráfico esperado en un negocio local.

### Pasos de instalación

```bash
# 1. Copiar la carpeta del proyecto en htdocs (XAMPP) o /var/www/html (Linux)
# 2. Abrir phpMyAdmin (http://localhost/phpmyadmin)
# 3. Crear una base de datos nueva llamada "medina"
# 4. Seleccionar la BD "medina" e ir a la pestaña Importar
# 5. Subir el archivo medina.sql y ejecutar
# 6. Acceder a http://localhost/Medina Burguers/
```

### Configuración de la base de datos

Si el servidor usa credenciales diferentes a las por defecto, editar `api/config.php`:

```php
$host     = "localhost";   // Dirección del servidor MySQL
$dbname   = "medina";      // Nombre de la base de datos
$username = "root";        // Usuario de MySQL
$password = "";            // Contraseña de MySQL
```

### Seguridad

- **Contraseñas:** Cifradas con bcrypt mediante `password_hash()`.
- **Inyección SQL:** Prevenida con consultas preparadas (`prepare` + `bind_param`) en todos los endpoints.
- **XSS:** Prevenido con `htmlspecialchars()` al inyectar datos de sesión en HTML.
- **Control de acceso:** Verificación de rol en cada endpoint de la API.
- **Sesiones:** Gestionadas por PHP con ID de sesión aleatorio almacenado en cookie httpOnly.

---

## 11. Manual de usuario

Ver documento adjunto: [manual_usuario.md](manual_usuario.md)

El manual está estructurado en tres secciones independientes según el rol:

- **Manual del Cliente** — Registro, inicio de sesión, exploración de la carta, uso del carrito, realización de pedidos y contacto.
- **Manual del Empleado/Jefe** — Acceso al panel, gestión de pedidos pendientes, actualización de estados, buzón de mensajes e historial.
- **Manual del Administrador** — Panel de control, gestión del buzón de administración, añadir productos a la carta y dar de alta nuevos empleados.

---

## 12. Conclusiones y aspectos a mejorar

### Conclusiones

El desarrollo de **Medina Burguers** ha supuesto un reto importante al integrar por primera vez todos los conocimientos del ciclo en una aplicación real y completa. La arquitectura SPA sin frameworks ha resultado especialmente enriquecedora, ya que ha obligado a entender en profundidad cómo funciona el DOM, las peticiones asíncronas y la gestión del estado en el frontend sin el apoyo de ninguna librería de terceros.

El mayor reto técnico ha sido la gestión de las sesiones entre PHP y JavaScript en una arquitectura SPA. Al navegar entre vistas sin recargar la página, el frontend necesita conocer en todo momento si hay un usuario logueado y cuál es su rol. El problema se resolvió de forma elegante inyectando los datos de sesión directamente en el HTML generado por PHP al cargar la única página de la aplicación.

Otro aspecto importante aprendido ha sido la **integridad de la base de datos**: varios errores durante el desarrollo se debieron a problemas con el `AUTO_INCREMENT` de las tablas al insertar datos manualmente con IDs no válidos. Esto puso de manifiesto la importancia de un diseño cuidadoso del esquema desde el principio y de no saltarse los mecanismos de integridad referencial.

La experiencia de desarrollar la misma arquitectura que usa el proyecto veterinario de referencia y adaptarla a un contexto completamente diferente (hamburguesería) también ha ayudado a consolidar los patrones de diseño y a entender cómo reutilizar código de forma estructurada.

### Aspectos a mejorar

- **Pagos online:** Integrar una pasarela de pago como Stripe o PayPal para pedidos a domicilio, añadiendo el flujo de pago antes de confirmar el pedido.
- **Notificaciones en tiempo real:** Usar WebSockets o Server-Sent Events (SSE) para notificar al empleado de nuevos pedidos sin necesidad de recargar el panel manualmente.
- **PWA (Progressive Web App):** Añadir un `manifest.json` y un Service Worker para que los clientes puedan instalar la aplicación en su móvil como si fuera una app nativa.
- **Panel de estadísticas para el admin:** Añadir gráficas de ventas por día, semana y mes, productos más pedidos y franjas horarias de mayor demanda.
- **Sistema de valoraciones:** Permitir a los clientes valorar sus pedidos con un sistema de estrellas una vez que el empleado marca el pedido como entregado.
- **Historial de pedidos del cliente:** Crear una sección en el perfil del cliente donde pueda ver todos sus pedidos anteriores con su estado y detalle.
- **Gestión de stock:** Actualmente el stock se decrementa manualmente. Se podría automatizar el descuento de stock al confirmar un pedido.
- **Recuperación de contraseña:** Implementar el flujo de "olvidé mi contraseña" con envío de email mediante PHPMailer.

---

## 13. Bibliografía

- **MDN Web Docs — JavaScript** — Referencia completa del lenguaje. https://developer.mozilla.org/es/docs/Web/JavaScript
- **MDN Web Docs — Fetch API** — Documentación de la API de peticiones HTTP asíncronas. https://developer.mozilla.org/es/docs/Web/API/Fetch_API
- **PHP Manual oficial** — Documentación de todas las funciones de PHP incluyendo `password_hash`, `mysqli`, sesiones. https://www.php.net/manual/es/
- **W3Schools — CSS3** — Tutoriales y referencia de CSS Grid, Flexbox y animaciones. https://www.w3schools.com/css/
- **MySQL 8.0 Reference Manual** — Referencia de SQL, tipos de datos y restricciones. https://dev.mysql.com/doc/refman/8.0/en/
- **OWASP Top 10** — Guía de las vulnerabilidades web más comunes y cómo prevenirlas. https://owasp.org/
- **Font Awesome** — Librería de iconos vectoriales. https://fontawesome.com/
- **Arquitecturas SPA — Artículo de referencia** — https://developer.mozilla.org/es/docs/Glossary/SPA
- **bcrypt — Wikipedia** — Explicación del algoritmo de hashing de contraseñas. https://es.wikipedia.org/wiki/Bcrypt

---

## Anexos

### Anexo I — Script SQL de creación e inserción de datos

El script completo de la base de datos se encuentra en el fichero `medina.sql` incluido en la raíz del proyecto. Incluye:

- Sentencias `CREATE TABLE` para las 10 tablas del sistema con sus claves primarias, foráneas, índices y restricciones de integridad referencial.
- `AUTO_INCREMENT` correctamente configurado en todas las tablas para garantizar IDs únicos y secuenciales.
- Sentencias `INSERT INTO` con los datos de ejemplo necesarios: usuarios de prueba, empleados y la carta completa de productos.

**Tablas creadas:** `usuarios`, `clientes`, `empleados`, `proveedores`, `productos`, `pedidos`, `detalle_pedido`, `ventas`, `pagos`, `contactos`.

**Productos insertados en la carta:**

| Categoría    | Productos                                                                                              |
| ------------ | ------------------------------------------------------------------------------------------------------ |
| Hamburguesas | Clásica Medina, Picante Inferno, Triple Cheese, Veggie Power, Burger Negra, Burger Rosa, Burger Típica |
| Combos       | Combo Clásico, Combo Inferno, Combo Veggie, Combo Medina                                               |
| Bebidas      | Coca-Cola, Agua Mineral, Batido de Vainilla, Cerveza Artesana                                          |
| Postres      | Brownie Casero, Helado Medina, Tarta de Queso                                                          |

**Usuarios iniciales creados:**

```sql
INSERT INTO usuarios (nombre, email, password, rol) VALUES
('admin', 'admin@medinaburguers.com', '[hash_bcrypt]', 'admin'),
('jefe',  'jefe@medinaburguers.com',  '[hash_bcrypt]', 'empleado'),
('adrian','adriangordillo@gmail.com', '[hash_bcrypt]', 'cliente'),
('lucia', 'lucia@gmail.com',          '[hash_bcrypt]', 'cliente');
```

### Anexo II — Endpoints de la API

| Método | Endpoint                       | Descripción                                 | Rol requerido  |
| ------ | ------------------------------ | ------------------------------------------- | -------------- |
| POST   | `api/login.php`                | Autenticación de usuario                    | Público        |
| GET    | `api/logout.php`               | Cierre de sesión                            | Autenticado    |
| POST   | `api/Registro.php`             | Registro de nuevo cliente                   | Público        |
| GET    | `api/get_productos.php`        | Listado de productos (filtro por categoría) | Público        |
| POST   | `api/guardar_producto.php`     | Añadir producto a la carta                  | Admin          |
| POST   | `api/guardar_pedido_form.php`  | Guardar pedido con formulario               | Cliente        |
| GET    | `api/get_pedidos_empleado.php` | Pedidos pendientes                          | Empleado/Admin |
| POST   | `api/update_estado_pedido.php` | Actualizar estado de pedido                 | Empleado/Admin |
| GET    | `api/buscar_pedidos.php`       | Buscar pedidos por cliente/ID               | Empleado/Admin |
| GET    | `api/get_perfil_empleado.php`  | Datos del perfil del empleado               | Empleado/Admin |
| POST   | `api/guardar_empleado.php`     | Alta de nuevo empleado                      | Admin          |
| POST   | `api/guardar_contacto.php`     | Guardar mensaje de contacto                 | Público        |
| GET    | `api/get_contactos.php`        | Mensajes del buzón del empleado             | Empleado/Admin |
| GET    | `api/get_mensajes_admin.php`   | Mensajes del buzón del admin                | Admin          |
| GET    | `api/borrar_mensaje.php?id=X`  | Eliminar mensaje del buzón                  | Empleado/Admin |
