# Manual de Usuario — Medina Burguers

**Fecha:** Mayo 2026

---

## Índice

1. [Acceso a la aplicación](#1-acceso-a-la-aplicación)
2. [Manual del Cliente](#2-manual-del-cliente)
   - 2.1 [Registro e inicio de sesión](#21-registro-e-inicio-de-sesión)
   - 2.2 [Explorar la carta](#22-explorar-la-carta)
   - 2.3 [Añadir productos al carrito](#23-añadir-productos-al-carrito)
   - 2.4 [Realizar un pedido](#24-realizar-un-pedido)
   - 2.5 [Contactar con el local](#25-contactar-con-el-local)
3. [Manual del Empleado / Jefe](#3-manual-del-empleado--jefe)
   - 3.1 [Acceso al panel](#31-acceso-al-panel)
   - 3.2 [Gestión de pedidos](#32-gestión-de-pedidos)
   - 3.3 [Buzón de mensajes](#33-buzón-de-mensajes)
   - 3.4 [Historial de pedidos](#34-historial-de-pedidos)
4. [Manual del Administrador](#4-manual-del-administrador)
   - 4.1 [Acceso al panel de control](#41-acceso-al-panel-de-control)
   - 4.2 [Gestión del buzón](#42-gestión-del-buzón)
   - 4.3 [Gestión de la carta](#43-gestión-de-la-carta)
   - 4.4 [Alta de empleados](#44-alta-de-empleados)

---

## 1. Acceso a la aplicación

Abre el navegador y accede a la dirección del local:

```
http://localhost/Medina Burguers/
```

La página de inicio muestra la oferta del día, los productos destacados y los botones principales para acceder a la carta o realizar un pedido.

---

## 2. Manual del Cliente

### 2.1 Registro e inicio de sesión

**Para crear una cuenta nueva:**

1. Haz clic en **Registrarse** en la barra de navegación superior.
2. Rellena los campos: nombre de usuario, correo electrónico, teléfono (opcional) y contraseña.
3. Confirma la contraseña y pulsa **Crear cuenta**.
4. Serás redirigido automáticamente a la página de inicio con tu sesión activa.

**Para iniciar sesión:**

1. Haz clic en **Iniciar sesión** en la barra de navegación.
2. Introduce tu nombre de usuario y contraseña.
3. Pulsa **Entrar**.
4. Una vez dentro, verás **Hola, [tu nombre]** en la parte superior derecha.

> **Nota:** Necesitas tener sesión iniciada para añadir productos al carrito y realizar pedidos.
> ![Inicio sesion ](img/entrada.png)

## ![Sesion](img/cliente.png)

### 2.2 Explorar la carta

Desde la barra de navegación, haz clic en **Carta** para acceder a la tienda online.

Encontrarás cuatro categorías:

| Categoría       | Descripción                       |
| --------------- | --------------------------------- |
| 🍔 Hamburguesas | Nuestras hamburguesas artesanales |
| 🍟 Combos       | Hamburguesa + patatas + bebida    |
| 🥤 Bebidas      | Refrescos, batidos y cervezas     |
| 🍰 Postres      | Brownie, helado y tarta           |

Haz clic en cualquier categoría para ver todos los productos con su imagen, nombre, descripción y precio.

También puedes usar el **buscador** en la página de Carta escribiendo palabras como "burger", "combo", "bebida" o "postre" y pulsando Enter.

---

### 2.3 Añadir productos al carrito

Dentro de cualquier categoría de la carta:

1. Localiza el producto que deseas.
2. Pulsa el botón **Añadir al carrito** (rojo) bajo el producto.
3. Se abrirá automáticamente el **carrito lateral** desde la derecha.
4. Puedes seguir añadiendo más productos — el carrito se actualizará.
5. Para **eliminar** un producto del carrito, pulsa la **✕** junto a él.
6. En la parte superior derecha del navegador verás el contador del carrito con el número de productos.

> **Si no has iniciado sesión**, al intentar añadir un producto te pedirá que te identifiques primero.

## ![carta](img/carta2.png)

### 2.4 Realizar un pedido

Una vez tengas los productos en el carrito:

1. Pulsa el botón **Confirmar Pedido** en la parte inferior del carrito lateral.
2. Serás llevado a la página de **Pedido**, donde verás:
   - Todos los productos seleccionados con su precio.
   - El **total** del pedido.
3. Rellena el formulario:
   - **Tipo de pedido:** Selecciona A domicilio, Recogida en local o En mesa.
   - **Dirección:** Solo para pedidos a domicilio.
   - **Fecha:** Selecciona el día (no se puede pedir para fechas pasadas).
   - **Hora:** Se cargarán automáticamente las horas disponibles según el día.
   - **Notas:** Si tienes alguna indicación especial (sin cebolla, alergias, etc.).
4. Pulsa **Confirmar Pedido →**.
5. Recibirás un mensaje de confirmación y serás redirigido al inicio.

> **Horarios de pedidos:**
>
> - Lunes a Jueves: 13:00 – 22:30
> - Viernes y Sábado: 13:00 – 00:00
> - Domingo: 13:00 – 21:30

## ![Pedido](img/pedir.png)

### 2.5 Contactar con el local

Desde el menú, accede a **Contacto**:

1. Introduce tu nombre y email.
2. Selecciona el destinatario:
   - **Manager/Jefe** — Para consultas sobre pedidos, reservas o catering.
   - **Administración** — Para facturas, quejas o sugerencias.
3. Escribe el asunto y el mensaje.
4. Pulsa **Enviar Mensaje →**.
5. Aparecerá una confirmación verde cuando el mensaje se haya enviado correctamente.

También puedes contactar directamente por **WhatsApp** o llamar por teléfono desde los datos de la parte derecha de la página.

## ![Contacto](img/contacto.png)

## 3. Manual del Empleado / Jefe

### 3.1 Acceso al panel

1. Inicia sesión con tus credenciales de empleado.
2. Verás **Hola, [tu nombre]** y los botones **🍳 Mi Panel** y **📥 Buzón** en la navegación.
3. Haz clic en **Mi Panel** para acceder a tu panel de trabajo.

El panel tiene tres secciones accesibles desde el sidebar izquierdo:

- **📋 Pedidos** — Pedidos pendientes del día.
- **📥 Buzón** — Mensajes de clientes dirigidos al local.
- **📜 Historial** — Búsqueda de pedidos pasados.

## ![jefe](img/jefe.png)

### 3.2 Gestión de pedidos

La sección **Pedidos** muestra todos los pedidos en estado **pendiente** o **preparando**.

Para cada pedido puedes ver:

- Número de pedido (#ID).
- Cliente que lo ha hecho.
- Tipo de pedido (domicilio / recogida / mesa).
- Total del pedido.

**Acciones disponibles:**

| Botón       | Acción                                                          |
| ----------- | --------------------------------------------------------------- |
| 📝 (editar) | Abre el formulario para actualizar el estado con notas internas |
| ✓ (verde)   | Marca el pedido directamente como **Entregado**                 |
| ✕ (rojo)    | Marca el pedido como **Cancelado**                              |

**Para actualizar el estado con notas:**

1. Pulsa el botón 📝 del pedido correspondiente.
2. Selecciona el nuevo estado: Preparando, Entregado o Cancelado.
3. Añade notas internas si es necesario.
4. Pulsa **Guardar Estado**.
5. El pedido desaparecerá de la lista si pasa a Entregado o Cancelado.
   ![pedidos](img/jefepedidos.png)

---

### 3.3 Buzón de mensajes

En la sección **Buzón** verás los mensajes enviados por clientes dirigidos al personal del local.

Para cada mensaje puedes:

- **Responder** — Abre tu cliente de correo con el email del cliente ya rellenado.
- **Borrar** — Elimina el mensaje del sistema.
  ![jefe](img/paneljefe.png)

---

### 3.4 Historial de pedidos

En la sección **Historial**:

1. Escribe el nombre de un cliente o el número de pedido en el campo de búsqueda.
2. Pulsa **Buscar**.
3. Verás todos los pedidos que coincidan con la búsqueda, con su estado, fecha y total.

> Útil para consultar pedidos anteriores si un cliente llama con alguna incidencia.

## ![historial](img/historialjefe.png)

## 4. Manual del Administrador

### 4.1 Acceso al panel de control

1. Inicia sesión con las credenciales de administrador.
2. Verás **Hola, admin** y el botón **🛡️ Panel Control** en la navegación.
3. Haz clic en **Panel Control** para acceder.

El panel muestra en la parte superior el número total de mensajes y productos activos.

Tiene tres secciones:

- **📥 Buzón** — Mensajes de administración.
- **🍔 Gestión Carta** — Añadir nuevos productos.
- **👨‍🍳 Personal** — Dar de alta empleados.
  ![admin](img/admin.png)

---

### 4.2 Gestión del buzón

En la sección **Buzón** verás todos los mensajes enviados por clientes a "Administración".

Para cada mensaje se muestra: fecha, nombre del cliente, email, asunto y mensaje completo.

Puedes **eliminar** cualquier mensaje haciendo clic en el botón rojo **Eliminar**.
![buzon](img/buzonadmin.png)

---

### 4.3 Gestión de la carta

En la sección **Gestión Carta** puedes añadir nuevos productos al menú del restaurante.

Rellena el formulario:

| Campo               | Descripción                                     |
| ------------------- | ----------------------------------------------- |
| Nombre del producto | Ej: "Smash Burger"                              |
| Descripción         | Ingredientes o descripción corta                |
| Precio (€)          | Precio con decimales, ej: 9.90                  |
| Categoría           | Hamburguesas / Combos / Bebidas / Postres       |
| Stock inicial       | Cantidad disponible (por defecto 100)           |
| Ruta imagen         | Ruta relativa de la imagen, ej: `img/smash.jpg` |

Pulsa **+ Añadir a la Carta** y el producto aparecerá inmediatamente en la web.

> **Nota:** Debes subir la imagen al servidor en la carpeta `/img/` antes de añadir el producto.

## ![altacarta](img/adminaltacarta.png)

### 4.4 Alta de empleados

En la sección **Personal** puedes registrar nuevos empleados o jefes.

Rellena el formulario:

| Campo           | Descripción                             |
| --------------- | --------------------------------------- |
| Nombre completo | Nombre real del empleado                |
| Usuario (login) | Nombre con el que iniciará sesión       |
| Contraseña      | Contraseña de acceso                    |
| Teléfono        | Teléfono de contacto (opcional)         |
| Email           | Correo del empleado (opcional)          |
| Puesto          | Ej: Cocinero, Jefe de cocina, Encargado |
| Salario mensual | Salario en euros (opcional)             |

Pulsa **Dar de Alta →** y el empleado podrá acceder inmediatamente con sus credenciales.

> El nuevo empleado tendrá acceso al **Panel de Empleado** con gestión de pedidos, buzón e historial.

## ![altaempleado](img/adminaltapersonal.png)

MEDINA BURGUERS — Manual de Usuario v1.0 — Mayo 2026\_
