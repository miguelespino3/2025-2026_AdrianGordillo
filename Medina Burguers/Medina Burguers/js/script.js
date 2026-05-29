// =============================================
// MEDINA BURGERS - script.js
// =============================================

const rutas = {
  inicio: "vistas/PaginaInicial.html",
  carta: "vistas/Carta.html",
  pedido: "vistas/Pedido.html",
  nosotros: "vistas/Nosotros.html",
  contacto: "vistas/Contacto.html",
  login: "vistas/InicioSesion.html",
  registro: "vistas/Registrate.html",
  hamburguesas: "vistas/hamburguesas.html",
  combos: "vistas/combos.html",
  bebidas: "vistas/bebidas.html",
  postres: "vistas/postres.html",
  "panel-empleado": "vistas/PanelEmpleado.html",
  "panel-admin": "vistas/paneladmin.html",
};

let carrito = [];

// --- INTERFAZ USUARIO ---
function actualizarInterfazUsuario() {
  const authGuest =
    document.getElementById("auth-guest") ||
    document.getElementById("auth-guest-carta");
  const authUser =
    document.getElementById("auth-user") ||
    document.getElementById("auth-user-carta");
  const userNameSpan =
    document.getElementById("user-name") ||
    document.querySelector(".user-name");
  const linkAdmin = document.getElementById("link-admin");
  const linkEmpleado = document.getElementById("link-empleado");
  const linkBuzon = document.getElementById("link-buzon");
  const enlacesGenerales = document.querySelectorAll(".nav-general");
  const body = document.body;
  const estaLogueado =
    typeof USER_SESSION !== "undefined" && USER_SESSION.logeado;

  if (estaLogueado) {
    body.classList.add("user-logged");
    if (authGuest) authGuest.style.display = "none";
    if (authUser) authUser.style.display = "flex";
    if (userNameSpan) userNameSpan.textContent = "Hola, " + USER_SESSION.nombre;
    const esEmpleado = USER_SESSION.rol === "empleado";
    const esAdmin = USER_SESSION.rol === "admin";
    const esCliente = USER_SESSION.rol === "cliente";
    enlacesGenerales.forEach((el) => {
      el.style.display = esCliente ? "inline-block" : "none";
    });
    if (linkAdmin) linkAdmin.style.display = esAdmin ? "inline-block" : "none";
    if (linkEmpleado)
      linkEmpleado.style.display = esEmpleado ? "inline-block" : "none";
    if (linkBuzon)
      linkBuzon.style.display = esEmpleado ? "inline-block" : "none";
    const spanAdmin = document.getElementById("nombre-admin-chat");
    if (spanAdmin) spanAdmin.textContent = USER_SESSION.nombre;
  } else {
    body.classList.remove("user-logged");
    if (authGuest) authGuest.style.display = "flex";
    if (authUser) authUser.style.display = "none";
    enlacesGenerales.forEach((el) => {
      el.style.display = "inline-block";
    });
    if (linkAdmin) linkAdmin.style.display = "none";
    if (linkEmpleado) linkEmpleado.style.display = "none";
    if (linkBuzon) linkBuzon.style.display = "none";
  }
  if (window.location.hash === "#pedido") gestionarInterfazPedido();
}

// --- PANEL EMPLEADO ---
function mostrarSeccionEmp(seccion) {
  cambiarSeccionEmp(seccion, null);
}

function cambiarSeccionEmp(seccion, btn) {
  document
    .querySelectorAll(".emp-section")
    .forEach((s) => s.classList.remove("emp-visible"));
  document
    .querySelectorAll(".emp-nav-item")
    .forEach((b) => b.classList.remove("emp-activo"));
  const mapa = {
    agenda: "seccion-agenda",
    buzon: "seccion-buzon",
    historial: "seccion-historial-pedidos",
  };
  const idReal = mapa[seccion] || "seccion-" + seccion;
  const el = document.getElementById(idReal);
  if (el) el.classList.add("emp-visible");
  if (btn) btn.classList.add("emp-activo");
  if (seccion === "buzon") {
    if (typeof cargarConsultasContacto === "function")
      cargarConsultasContacto();
  }
}

// --- PANEL ADMIN ---
function cambiarPanelAdmin(panel, btn) {
  document
    .querySelectorAll(".pa-panel")
    .forEach((p) => p.classList.remove("pa-visible"));
  document
    .querySelectorAll(".pa-nav-btn")
    .forEach((b) => b.classList.remove("pa-activo"));
  const el = document.getElementById("pa-" + panel);
  if (el) el.classList.add("pa-visible");
  if (btn) btn.classList.add("pa-activo");
  if (panel === "buzon") cargarMensajesAdmin();
}

// --- TIPO PEDIDO ---
function seleccionarTipo(valor, elemento) {
  document
    .querySelectorAll(".tipo-opcion")
    .forEach((el) => el.classList.remove("seleccionado"));
  elemento.classList.add("seleccionado");
  document.getElementById("tipo-pedido").value = valor;
  const resTipo = document.getElementById("resumen-tipo");
  if (resTipo)
    resTipo.textContent = valor.charAt(0).toUpperCase() + valor.slice(1);
  const secDir = document.getElementById("seccion-direccion");
  if (secDir) secDir.style.display = valor === "domicilio" ? "block" : "none";
}

// --- CARGA DE VISTAS ---
async function fetchHTML(url, idContenedor) {
  const contenedor = document.getElementById(idContenedor);
  if (!contenedor) return;
  try {
    const respuesta = await fetch(url);
    if (!respuesta.ok) throw new Error("Error " + respuesta.status);
    const html = await respuesta.text();
    contenedor.innerHTML = html;
    actualizarContadorCarrito();
    if (idContenedor === "nav-placeholder") inicializarHamburguesa();
    actualizarInterfazUsuario();
  } catch (error) {
    console.error("Error en fetchHTML:", error);
  }
}

async function cargarVista(nombre) {
  const archivo = rutas[nombre] || rutas["inicio"];
  const paginasCarta = [
    "carta",
    "hamburguesas",
    "combos",
    "bebidas",
    "postres",
  ];
  const menuATraer = paginasCarta.includes(nombre)
    ? "nav-footer/nav-carta.html"
    : "nav-footer/nav.html";

  await fetchHTML(menuATraer, "nav-placeholder");
  await Promise.all([
    fetchHTML(archivo, "main-content"),
    fetchHTML("nav-footer/fot.html", "footer-placeholder"),
  ]);

  if (nombre === "panel-empleado") {
    setTimeout(() => {
      cargarDatosPerfilEmpleado();
      cargarPedidosPendientes();
      cargarConsultasContacto();
      cargarPerfilSidebar();
      cambiarSeccionEmp("agenda", document.querySelector(".emp-nav-item"));
      if (document.getElementById("form-estado-pedido"))
        inicializarFormularioEstadoPedido();
    }, 300);
  }

  if (nombre === "pedido") {
    setTimeout(() => {
      gestionarInterfazPedido();
      activarRestriccionesPedido();
      actualizarResumenProductosPedido();
    }, 200);
  }

  if (nombre === "panel-admin") {
    setTimeout(async () => {
      const contenedorAdmin = document.getElementById("panel-admin");
      if (contenedorAdmin) contenedorAdmin.style.display = "block";
      const spanAdmin = document.getElementById("nombre-admin-chat");
      if (
        spanAdmin &&
        typeof USER_SESSION !== "undefined" &&
        USER_SESSION.logeado
      ) {
        spanAdmin.textContent = USER_SESSION.nombre;
      }
      cambiarPanelAdmin("buzon", document.querySelector(".pa-nav-btn"));
      try {
        const r1 = await fetch("api/get_mensajes_admin.php");
        const msgs = await r1.json();
        const sm = document.getElementById("stat-mensajes");
        if (sm) sm.textContent = Array.isArray(msgs) ? msgs.length : 0;
      } catch (e) {}
      try {
        const r2 = await fetch("api/get_productos.php");
        const prods = await r2.json();
        const sp = document.getElementById("stat-productos");
        if (sp) sp.textContent = Array.isArray(prods) ? prods.length : 0;
      } catch (e) {}
    }, 300);
  }

  if (paginasCarta.includes(nombre))
    await cargarProductosCarta(nombre === "carta" ? "" : nombre);
  if (nombre === "carta") setTimeout(() => cargarMasVendidos(), 100);

  window.location.hash = nombre;
  window.scrollTo(0, 0);
}

// --- PERFIL EMPLEADO ---
async function cargarPerfilSidebar() {
  try {
    const res = await fetch("api/get_perfil_empleado.php");
    const emp = await res.json();
    if (emp.success) {
      const n = document.getElementById("emp-nombre-sidebar");
      const e = document.getElementById("emp-email-sidebar");
      const p = document.getElementById("emp-puesto-sidebar");
      if (n) n.textContent = emp.nombre_usuario || "Empleado";
      if (e) e.textContent = emp.email || "";
      if (p) p.textContent = emp.puesto || "Empleado";
    }
  } catch (err) {
    console.error("Error perfil sidebar:", err);
  }
}

async function cargarDatosPerfilEmpleado() {
  const contenedor = document.getElementById("info-empleado");
  if (!contenedor) return;
  try {
    const respuesta = await fetch("api/get_perfil_empleado.php");
    const emp = await respuesta.json();
    if (emp.success) {
      contenedor.innerHTML = `
        <div style="display:flex; gap:30px; align-items:center; flex-wrap:wrap;">
          <div style="width:100px; height:100px; background:#e63000; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:3rem;">👨‍🍳</div>
          <div>
            <h2 style="color:#e63000; margin:0;">${emp.nombre_usuario}</h2>
            <p style="font-weight:bold; color:#555; margin:5px 0;">${emp.puesto || "Empleado"}</p>
          </div>
        </div>`;
    }
  } catch (error) {
    console.error("Error perfil empleado:", error);
  }
}

// --- CARTA / PRODUCTOS ---
async function cargarProductosCarta(categoria) {
  const contenedor = document.getElementById("productos-grid");
  if (!contenedor) return;
  try {
    const respuesta = await fetch(
      "api/get_productos.php?categoria=" + categoria,
    );
    const productos = await respuesta.json();
    contenedor.innerHTML =
      productos.length === 0
        ? "<p>No hay productos en esta categoria.</p>"
        : "";
    productos.forEach((p) => {
      const tieneStock = parseInt(p.stock) > 0;
      contenedor.innerHTML += `
        <div class="card" style="${!tieneStock ? "opacity:0.7;" : ""}">
          <img src="${p.imagen}" alt="${p.nombre}" onerror="this.src='img/placeholder.jpg'">
          <div class="card-info">
            <h3>${p.nombre}</h3>
            <span class="price">${p.precio}€</span>
            ${
              tieneStock
                ? `<button class="btn-add" onclick="aniadirAlCarrito(${p.id_producto}, '${p.nombre.replace(/'/g, "\\'")}', ${p.precio})">Añadir al carrito</button>`
                : `<button class="btn-add" disabled>Agotado</button>`
            }
          </div>
        </div>`;
    });
  } catch (error) {
    console.error("Error productos:", error);
  }
}

async function cargarMasVendidos() {
  const contenedor = document.getElementById("productos-top");
  if (!contenedor) return;
  try {
    const respuesta = await fetch("api/get_productos.php");
    const todos = await respuesta.json();
    const categorias = ["hamburguesas", "combos", "bebidas", "postres"];
    const seleccionados = [];
    categorias.forEach((cat) => {
      const p = todos.find((p) => p.categoria.toLowerCase() === cat);
      if (p) seleccionados.push(p);
    });
    contenedor.innerHTML = "";
    seleccionados.forEach((p) => {
      contenedor.innerHTML += `
        <div class="product">
          <span class="badge" style="text-transform:capitalize;">${p.categoria}</span>
          <img src="${p.imagen}" alt="${p.nombre}" onerror="this.src='img/placeholder.jpg'">
          <h4>${p.nombre}</h4>
          <p>⭐⭐⭐⭐⭐ (${Math.floor(Math.random() * 50) + 20})</p>
          <strong style="color:#e63000;">${p.precio} €</strong>
          <button class="btn-add" onclick="aniadirAlCarrito(${p.id_producto}, '${p.nombre.replace(/'/g, "\\'")}', ${p.precio})" style="margin-top:10px;">Añadir</button>
        </div>`;
    });
  } catch (error) {
    console.error("Error cargando destacados:", error);
  }
}

// --- CARRITO ---
function aniadirAlCarrito(id_recibido, nombre, precio) {
  const estaLogueado =
    typeof USER_SESSION !== "undefined" && USER_SESSION.logeado;
  if (!estaLogueado) {
    alert("Debes iniciar sesion para anadir productos al carrito.");
    cargarVista("login");
    return;
  }
  carrito.push({
    id_producto: parseInt(id_recibido),
    nombre,
    precio: parseFloat(precio),
  });
  actualizarContadorCarrito();
  renderizarCarrito();
  abrirCarrito();
}

function actualizarContadorCarrito() {
  const contador = document.getElementById("cart-count");
  if (contador) contador.textContent = "(" + carrito.length + ")";
}

function abrirCarrito() {
  const sidebar = document.getElementById("carrito-sidebar");
  const overlay = document.getElementById("cart-overlay");
  if (sidebar && overlay) {
    sidebar.classList.add("active");
    overlay.classList.add("active");
    renderizarCarrito();
  }
}

function cerrarCarrito() {
  const sidebar = document.getElementById("carrito-sidebar");
  const overlay = document.getElementById("cart-overlay");
  if (sidebar && overlay) {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
  }
}

function renderizarCarrito() {
  const contenedor = document.getElementById("carrito-items");
  const totalTxt = document.getElementById("cart-total");
  if (!contenedor || !totalTxt) return;
  contenedor.innerHTML = "";
  let total = 0;
  if (carrito.length === 0) {
    contenedor.innerHTML =
      "<p style='color:#888; text-align:center; padding:20px;'>Tu carrito esta vacio</p>";
    totalTxt.innerText = "Total: 0.00€";
    return;
  }
  carrito.forEach((p, index) => {
    total += p.precio;
    contenedor.innerHTML += `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; padding:10px; background:#fafafa; border-radius:8px; border-left:3px solid #e63000;">
        <span style="font-weight:bold; color:#1a1a1a;">${p.nombre}</span>
        <span style="color:#e63000; font-weight:bold;">${p.precio.toFixed(2)}€</span>
        <button onclick="eliminarDelCarrito(${index})" style="background:none; border:none; color:#e63000; cursor:pointer; font-size:1.2rem;">x</button>
      </div>`;
  });
  totalTxt.innerText = "Total: " + total.toFixed(2) + "€";
}

function eliminarDelCarrito(index) {
  carrito.splice(index, 1);
  actualizarContadorCarrito();
  renderizarCarrito();
}

// NUEVO: El carrito lleva al formulario de pedido
async function finalizarCompra() {
  if (carrito.length === 0) {
    alert("Anade productos desde la Carta primero.");
    cargarVista("carta");
    return;
  }
  cerrarCarrito();
  await cargarVista("pedido");
  setTimeout(() => actualizarResumenProductosPedido(), 400);
}

// NUEVO: Muestra los productos del carrito en el resumen del pedido
function actualizarResumenProductosPedido() {
  const contenedor = document.getElementById("resumen-productos-pedido");
  const totalEl = document.getElementById("resumen-total-pedido");
  if (!contenedor) return;
  if (carrito.length === 0) {
    contenedor.innerHTML =
      '<p class="ps-vacio">No tienes productos.<br/>Ve a la <a href="#" class="nav-link" data-vista="carta">Carta</a> y anade lo que quieras.</p>';
    if (totalEl) totalEl.textContent = "0.00€";
    return;
  }
  let html = "";
  let total = 0;
  carrito.forEach((p, index) => {
    total += p.precio;
    html += `
      <div class="ps-producto">
        <span class="pp-nombre">${p.nombre}</span>
        <span class="pp-precio">${p.precio.toFixed(2)}€</span>
        <button class="pp-quitar" onclick="quitarDelResumen(${index})">✕</button>
      </div>`;
  });
  contenedor.innerHTML = html;
  if (totalEl) totalEl.textContent = total.toFixed(2) + "€";
}

// NUEVO: Quitar producto desde el resumen del pedido
function quitarDelResumen(index) {
  carrito.splice(index, 1);
  actualizarContadorCarrito();
  actualizarResumenProductosPedido();
}

// --- PEDIDOS PANEL EMPLEADO ---
async function cargarPedidosPendientes() {
  const lista = document.getElementById("lista-pedidos-emp");
  if (!lista) return;
  try {
    const res = await fetch("api/get_pedidos_empleado.php", {
      credentials: "include",
    });
    const json = await res.json();
    if (json.success) renderizarPedidosPanel(json.data);
    else lista.innerHTML = "<p style='color:#e63000;'>" + json.message + "</p>";
  } catch (e) {
    console.error("Error pedidos emp:", e);
  }
}

function renderizarPedidosPanel(datos) {
  const lista = document.getElementById("lista-pedidos-emp");
  if (!lista) return;
  if (datos.length === 0) {
    lista.innerHTML =
      "<p style='color:#555; text-align:center; padding:40px;'>No hay pedidos pendientes</p>";
    return;
  }
  let html = "";
  datos.forEach((p) => {
    const fecha = new Date(p.fecha_pedido);
    const dia = fecha.getDate();
    const mes = fecha
      .toLocaleString("es-ES", { month: "short" })
      .replace(".", "");
    html += `
      <div class="emp-pedido-card" id="pedido-${p.id_pedido}">
        <div class="epc-num">#${p.id_pedido}</div>
        <div class="epc-info">
          <h4>Pedido del ${dia} ${mes}</h4>
          <p>${p.cliente} · ${p.tipo || "domicilio"}</p>
        </div>
        <div class="epc-total">${p.total || "0.00"}€</div>
        <div class="epc-actions">
          <button class="epc-btn edit"   onclick="prepararPedido(${p.id_pedido})">📝</button>
          <button class="epc-btn ok"     onclick="cambiarEstadoPedido(${p.id_pedido}, 'entregado')">✓</button>
          <button class="epc-btn cancel" onclick="cambiarEstadoPedido(${p.id_pedido}, 'cancelado')">✕</button>
        </div>
      </div>`;
  });
  lista.innerHTML = html;
}

// --- PEDIDO CLIENTE ---
async function guardarPedidoBD() {
  if (carrito.length === 0) {
    alert("No tienes productos. Ve a la Carta y anade algo.");
    cargarVista("carta");
    return;
  }
  const tipo = document.getElementById("tipo-pedido")?.value;
  const dir = document.getElementById("direccion-pedido")?.value;
  const fecha = document.getElementById("fecha-pedido")?.value;
  const hora = document.getElementById("hora-pedido")?.value;
  const notas = document.getElementById("notas-pedido")?.value;
  if (!tipo || !fecha || !hora) {
    alert("Por favor, rellena los campos obligatorios.");
    return;
  }
  const datos = new FormData();
  datos.append("tipo", tipo);
  datos.append("direccion", dir);
  datos.append("fecha", fecha);
  datos.append("hora", hora);
  datos.append("notas", notas);
  datos.append("carrito", JSON.stringify(carrito));
  datos.append(
    "total",
    carrito.reduce((acc, p) => acc + p.precio, 0),
  );
  try {
    const respuesta = await fetch("api/guardar_pedido_form.php", {
      method: "POST",
      body: datos,
      credentials: "include",
    });
    const resultado = await respuesta.json();
    if (resultado.success) {
      alert("Pedido confirmado! Lo tendras en 30 min");
      carrito = [];
      actualizarContadorCarrito();
      cargarVista("inicio");
    } else alert("Error: " + resultado.message);
  } catch (e) {
    console.error("Error pedido:", e);
  }
}

// --- BUSQUEDA ---
function ejecutarBusqueda() {
  const input = document.getElementById("input-busqueda");
  if (!input) return;
  const busqueda = input.value.toLowerCase().trim();
  const mapa = {
    burger: "hamburguesas",
    hamburguesa: "hamburguesas",
    carne: "hamburguesas",
    combo: "combos",
    patatas: "combos",
    bebida: "bebidas",
    refresco: "bebidas",
    batido: "bebidas",
    agua: "bebidas",
    postre: "postres",
    helado: "postres",
    tarta: "postres",
  };
  for (let clave in mapa) {
    if (busqueda.includes(clave)) {
      cargarVista(mapa[clave]);
      return;
    }
  }
  alert(
    "No encontramos esa categoria. Prueba: hamburguesas, combos, bebidas o postres.",
  );
}

function gestionarInterfazPedido() {
  const estaLogueado =
    typeof USER_SESSION !== "undefined" && USER_SESSION.logeado;
  const btn = document.getElementById("btn-confirmar-pedido");
  const botones = document.getElementById("contenedor-botones-sesion");
  const aviso = document.getElementById("aviso-logueado");
  if (botones) botones.style.display = estaLogueado ? "none" : "block";
  if (aviso) aviso.style.display = estaLogueado ? "block" : "none";
  if (btn) {
    btn.disabled = !estaLogueado;
    btn.style.opacity = estaLogueado ? "1" : "0.5";
  }
}

function activarRestriccionesPedido() {
  const inputFecha = document.getElementById("fecha-pedido");
  const selectorHora = document.getElementById("hora-pedido");
  if (!inputFecha || !selectorHora) return;
  inputFecha.min = new Date().toISOString().split("T")[0];
  inputFecha.addEventListener("change", function () {
    generarHorariosPedido(new Date(this.value).getUTCDay());
  });
}

function generarHorariosPedido(dia) {
  const selectorHora = document.getElementById("hora-pedido");
  selectorHora.innerHTML =
    '<option value="" disabled selected>Selecciona hora</option>';
  let fin = dia === 0 ? 21.5 : dia >= 5 ? 24 : 22.5;
  for (let h = 13; h < fin; h += 0.5) {
    let texto =
      (Math.floor(h) % 24).toString().padStart(2, "0") +
      ":" +
      (h % 1 === 0 ? "00" : "30");
    let opcion = document.createElement("option");
    opcion.value = texto;
    opcion.textContent = texto;
    selectorHora.appendChild(opcion);
  }
}

// --- MODALES ---
function abrirModalTelefono() {
  const m = document.getElementById("modal-telefono");
  if (m) m.style.display = "flex";
}
function cerrarModalTelefono() {
  const m = document.getElementById("modal-telefono");
  if (m) m.style.display = "none";
}

function inicializarHamburguesa() {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".menu");
  if (toggle && menu) toggle.onclick = () => menu.classList.toggle("active");
}

// --- ESTADO PEDIDO EMPLEADO ---
function prepararPedido(idPedido) {
  const input = document.getElementById("prep-id-pedido");
  const divForm = document.getElementById("formulario-preparacion");
  if (input && divForm) {
    input.value = idPedido;
    divForm.style.display = "block";
    document.getElementById("prep-estado").focus();
  }
}

function cancelarPreparacion() {
  document.getElementById("formulario-preparacion").style.display = "none";
  document.getElementById("form-estado-pedido").reset();
}

function cambiarEstadoPedido(idPedido, nuevoEstado) {
  fetch("api/update_estado_pedido.php", {
    method: "POST",
    body: JSON.stringify({ id_pedido: idPedido, estado: nuevoEstado }),
    headers: { "Content-Type": "application/json" },
  })
    .then((res) => res.json())
    .then((json) => {
      if (json.success) {
        alert("Pedido actualizado");
        cargarPedidosPendientes();
      }
    })
    .catch((err) => console.error("Error estado pedido:", err));
}

function inicializarFormularioEstadoPedido() {
  const form = document.getElementById("form-estado-pedido");
  if (!form) return;
  form.onsubmit = async (e) => {
    e.preventDefault();
    const id = document.getElementById("prep-id-pedido").value;
    if (!id) {
      alert("Error: No se detecto el ID.");
      return;
    }
    const datos = {
      id_pedido: parseInt(id),
      estado: document.getElementById("prep-estado").value,
      notas: document.getElementById("prep-notas").value,
    };
    try {
      const res = await fetch("api/update_estado_pedido.php", {
        method: "POST",
        body: JSON.stringify(datos),
        headers: { "Content-Type": "application/json" },
      });
      const json = await res.json();
      if (json.success) {
        alert("Estado actualizado");
        form.reset();
        document.getElementById("formulario-preparacion").style.display =
          "none";
        cargarPedidosPendientes();
      } else alert("Error: " + (json.message || "No se pudo actualizar"));
    } catch (err) {
      console.error("Error critico:", err);
    }
  };
}

async function buscarHistorialPedidos() {
  const q = document.getElementById("busqueda-pedido-historial").value;
  const contenedor = document.getElementById("resultados-historial-pedidos");
  if (q.length < 2) return alert("Escribe al menos 2 letras");
  try {
    const res = await fetch(
      "api/buscar_pedidos.php?query=" + encodeURIComponent(q),
    );
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) {
      contenedor.innerHTML =
        "<p style='color:#888;'>No se encontraron pedidos.</p>";
      return;
    }
    let html = '<div style="display:flex; flex-direction:column; gap:10px;">';
    data.forEach((p) => {
      html += `<div style="padding:15px; background:#1a1a1a; border-radius:8px; border-left:4px solid #e63000;">
        <strong style="color:white;">#${p.id_pedido}</strong> — <span style="color:#ccc;">${p.cliente}</span>
        <span style="color:#888; font-size:0.85rem;"> (${p.fecha_pedido})</span>
        <span style="float:right; color:#ffcc00; font-weight:bold;">${p.total}€</span>
        <div style="margin-top:5px; color:#666; font-size:0.85rem;">${p.tipo || "domicilio"} · Estado: <strong style="color:#e63000;">${p.estado}</strong></div>
      </div>`;
    });
    html += "</div>";
    contenedor.innerHTML = html;
  } catch (e) {
    console.error("Error historial:", e);
    contenedor.innerHTML = "<p style='color:red;'>Error al conectar.</p>";
  }
}

// --- BUZON CONTACTO ---
async function cargarConsultasContacto() {
  const contenedor = document.getElementById("lista-consultas");
  if (!contenedor) return;
  try {
    const res = await fetch("api/get_contactos.php");
    const consultas = await res.json();
    if (consultas.length === 0) {
      contenedor.innerHTML =
        "<p style='text-align:center; padding:20px; opacity:0.5;'>No hay mensajes.</p>";
      return;
    }
    let html = "";
    consultas.forEach((c) => {
      const fechaC = new Date(c.fecha).toLocaleDateString("es-ES", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      });
      html += `
        <div class="emp-msg-card">
          <div class="emp-msg-head"><h4>${c.asunto}</h4><small>${fechaC}</small></div>
          <div class="emp-msg-body">${c.mensaje}</div>
          <div class="emp-msg-foot">
            <span class="emp-msg-from"><strong>${c.nombre}</strong> · ${c.email}</span>
            <div class="emp-msg-actions">
              <a href="mailto:${c.email}?subject=RE: ${c.asunto}" class="emp-reply">Responder</a>
              <button onclick="eliminarMensaje(${c.id_contacto})" class="emp-delete">Borrar</button>
            </div>
          </div>
        </div>`;
    });
    contenedor.innerHTML = html;
  } catch (e) {
    console.error(e);
  }
}

// --- PANEL ADMIN: MENSAJES ---
async function cargarMensajesAdmin() {
  const contenedor = document.getElementById("lista-mensajes-admin");
  if (!contenedor) return;
  try {
    const respuesta = await fetch("api/get_mensajes_admin.php");
    const mensajes = await respuesta.json();
    if (mensajes.error) {
      contenedor.innerHTML =
        "<p style='color:red'>Error: " + mensajes.error + "</p>";
      return;
    }
    if (mensajes.length === 0) {
      contenedor.innerHTML =
        "<p style='color:#888;'>No hay mensajes nuevos.</p>";
      return;
    }
    let tabla = `<table class="tabla-admin" style="width:100%;"><thead><tr>
      <th>Fecha</th><th>Cliente</th><th>Asunto</th><th>Mensaje</th><th>Acciones</th>
    </tr></thead><tbody>`;
    mensajes.forEach((m) => {
      tabla += `<tr style="border-bottom:1px solid #333;">
        <td style="padding:10px; color:#888;">${m.fecha}</td>
        <td><strong style="color:white;">${m.nombre}</strong><br><small style="color:#666;">${m.email}</small></td>
        <td style="color:#ccc;">${m.asunto}</td>
        <td style="color:#888;">${m.mensaje}</td>
        <td><button onclick="eliminarMensajeAdmin(${m.id_contacto})" style="background:#e63000; color:white; border:none; padding:5px 10px; border-radius:5px; cursor:pointer;">Eliminar</button></td>
      </tr>`;
    });
    tabla += "</tbody></table>";
    contenedor.innerHTML = tabla;
  } catch (e) {
    console.error("Error mensajes:", e);
  }
}

async function eliminarMensajeAdmin(id) {
  if (!confirm("Eliminar este mensaje?")) return;
  try {
    const res = await fetch("api/eliminar_contacto.php?id=" + id);
    const resultado = await res.json();
    if (resultado.success) {
      alert("Mensaje eliminado.");
      cargarMensajesAdmin();
    } else alert("Error: " + (resultado.error || "No se pudo eliminar."));
  } catch (error) {
    console.error("Error:", error);
  }
}

async function eliminarMensaje(id) {
  if (!confirm("Eliminar este mensaje?")) return;
  try {
    const respuesta = await fetch("api/borrar_mensaje.php?id=" + id);
    const resultado = await respuesta.json();
    if (resultado.exito) {
      alert("Mensaje borrado.");
      if (typeof cargarConsultasContacto === "function")
        cargarConsultasContacto();
      if (typeof cargarMensajesAdmin === "function") cargarMensajesAdmin();
    } else alert("Error al eliminar: " + resultado.error);
  } catch (error) {
    console.error("Error borrando:", error);
  }
}

function mostrarSubSeccion(id) {
  document
    .querySelectorAll(".sub-seccion-contenido")
    .forEach((sec) => (sec.style.display = "none"));
  document
    .querySelectorAll(".tab-btn")
    .forEach((btn) => btn.classList.remove("active"));
  const sec = document.getElementById("sub-" + id);
  if (sec) sec.style.display = "block";
}

// --- ALTA EMPLEADO ---
function submitEmpleado() {
  const f = document.getElementById("form-admin-empleado");
  if (!f) return;
  const datos = new FormData(f);
  if (
    !datos.get("nombre") ||
    !datos.get("usuario") ||
    !datos.get("password") ||
    !datos.get("puesto")
  ) {
    alert("Rellena todos los campos obligatorios.");
    return;
  }
  fetch("api/guardar_empleado.php", { method: "POST", body: datos })
    .then((r) => r.json())
    .then((j) => {
      if (j.success) {
        alert("Empleado dado de alta.");
        f.reset();
      } else alert("Error: " + j.message);
    })
    .catch(() => alert("Error de conexion."));
}

// --- LISTENERS ---
document.addEventListener("click", (e) => {
  const link = e.target.closest(".nav-link");
  if (link) {
    const vista = link.getAttribute("data-vista");
    if (vista) {
      e.preventDefault();
      cargarVista(vista);
    }
  }
  if (e.target.closest(".cart-icon")) abrirCarrito();
  if (e.target.id === "close-cart" || e.target.id === "cart-overlay")
    cerrarCarrito();
  if (e.target.id === "btn-confirmar-pedido") guardarPedidoBD();
});

document.addEventListener("submit", async (e) => {
  // LOGIN
  if (
    e.target.id === "form-login" ||
    (e.target.classList.contains("login-form") &&
      !e.target.closest("#vista-registro"))
  ) {
    e.preventDefault();
    const usuario = e.target.elements["usuario"]
      ? e.target.elements["usuario"].value
      : "";
    const password = e.target.elements["password"]
      ? e.target.elements["password"].value
      : "";
    if (!usuario || !password) {
      alert("Rellena usuario y contrasena.");
      return;
    }
    const datos = new FormData();
    datos.append("usuario", usuario);
    datos.append("password", password);
    try {
      const res = await fetch("api/login.php", {
        method: "POST",
        body: datos,
        credentials: "include",
      });
      const json = await res.json();
      if (json.success) {
        window.location.href = "index.php";
      } else alert("Error: " + json.message);
    } catch (err) {
      console.error("Error login:", err);
      alert("Error de conexion.");
    }
    return;
  }

  // REGISTRO
  if (
    e.target.classList.contains("login-form") &&
    e.target.closest("#vista-registro")
  ) {
    e.preventDefault();
    const datos = new FormData(e.target);
    try {
      const res = await fetch("api/Registro.php", {
        method: "POST",
        body: datos,
        credentials: "include",
      });
      const json = await res.json();
      if (json.success) {
        window.location.href = "index.php";
      } else alert("Error: " + json.message);
    } catch (err) {
      console.error("Error registro:", err);
      alert("Error de conexion.");
    }
    return;
  }

  // CONTACTO
  if (e.target.id === "form-contacto") {
    e.preventDefault();
    const datos = {
      nombre: document.getElementById("c-nombre").value,
      email: document.getElementById("c-email").value,
      asunto: document.getElementById("c-asunto").value,
      mensaje: document.getElementById("c-mensaje").value,
      destino: document.getElementById("c-destino").value,
    };
    try {
      const respuesta = await fetch("api/guardar_contacto.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });
      const resultado = await respuesta.json();
      if (resultado.exito) {
        const ok = document.getElementById("mensaje-exito");
        if (ok) {
          ok.style.display = "block";
          ok.innerHTML = "Mensaje enviado! Te respondemos pronto.";
          e.target.reset();
          setTimeout(() => {
            ok.style.display = "none";
          }, 5000);
        }
      }
    } catch (error) {
      console.error("Error contacto:", error);
    }
  }

  // ADMIN: NUEVO PRODUCTO
  if (e.target.id === "form-admin-productos") {
    e.preventDefault();
    const f = e.target;
    const datos = new FormData();
    datos.append("nombre", f.nombre.value);
    datos.append("descripcion", f.descripcion.value);
    datos.append("precio", f.precio.value);
    datos.append("categoria", f.categoria.value);
    datos.append("imagen", f.imagen.value || "img/placeholder.jpg");
    try {
      const res = await fetch("api/guardar_producto.php", {
        method: "POST",
        body: datos,
      });
      const resultado = await res.json();
      if (resultado.success) {
        alert("Producto anadido a la carta!");
        f.reset();
      } else alert("Error: " + resultado.message);
    } catch (error) {
      console.error("Fallo:", error);
    }
  }

  // ADMIN: NUEVO EMPLEADO
  if (e.target.id === "form-admin-empleado") {
    e.preventDefault();
    submitEmpleado();
  }
});

document.addEventListener("input", (e) => {
  if (e.target.id === "fecha-pedido") {
    const r = document.getElementById("resumen-fecha");
    if (r) r.textContent = e.target.value;
  }
  if (e.target.id === "hora-pedido") {
    const r = document.getElementById("resumen-hora");
    if (r) r.textContent = e.target.value;
  }
  if (e.target.id === "tipo-pedido") {
    const r = document.getElementById("resumen-tipo");
    if (r) r.textContent = e.target.value;
  }
});

document.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && document.activeElement.id === "input-busqueda")
    ejecutarBusqueda();
});

// --- INICIALIZACION ---
window.addEventListener("DOMContentLoaded", () => {
  const hash = window.location.hash.replace("#", "") || "inicio";
  cargarVista(hash);
});
function seleccionarDestino(valor, el) {
  document
    .querySelectorAll(".con-dest-opcion")
    .forEach((o) => o.classList.remove("seleccionado"));
  el.classList.add("seleccionado");
  document.getElementById("c-destino").value = valor;
}

// --- EXPORTACIONES GLOBALES ---
window.abrirModalTelefono = abrirModalTelefono;
window.cerrarModalTelefono = cerrarModalTelefono;
window.aniadirAlCarrito = aniadirAlCarrito;
window.añadirAlCarrito = aniadirAlCarrito;
window.eliminarDelCarrito = eliminarDelCarrito;
window.finalizarCompra = finalizarCompra;
window.actualizarResumenProductosPedido = actualizarResumenProductosPedido;
window.quitarDelResumen = quitarDelResumen;
window.cambiarEstadoPedido = cambiarEstadoPedido;
window.prepararPedido = prepararPedido;
window.cancelarPreparacion = cancelarPreparacion;
window.mostrarSeccionEmp = mostrarSeccionEmp;
window.cambiarSeccionEmp = cambiarSeccionEmp;
window.cargarPerfilSidebar = cargarPerfilSidebar;
window.seleccionarTipo = seleccionarTipo;
window.cambiarPanelAdmin = cambiarPanelAdmin;
window.buscarHistorialPedidos = buscarHistorialPedidos;
window.mostrarSubSeccion = mostrarSubSeccion;
window.eliminarMensajeAdmin = eliminarMensajeAdmin;
window.ejecutarBusqueda = ejecutarBusqueda;
window.submitEmpleado = submitEmpleado;
window.seleccionarDestino = seleccionarDestino;
