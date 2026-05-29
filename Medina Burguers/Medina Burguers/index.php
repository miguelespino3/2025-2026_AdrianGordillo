<?php
session_start();
$nombre = $_SESSION['nombre'] ?? 'null';
$rol    = $_SESSION['rol']    ?? 'null';
$id     = $_SESSION['id_usuario'] ?? 'null';
$logeado = isset($_SESSION['id_usuario']) ? 'true' : 'false';
?>
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Medina Burgers 🍔</title>
  <link rel="stylesheet" href="css/estilo.css" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
</head>
<body>

  <!-- SESIÓN INYECTADA DESDE PHP -->
  <script>
    const USER_SESSION = {
      logeado: <?= $logeado ?>,
      nombre:  "<?= htmlspecialchars($nombre) ?>",
      rol:     "<?= htmlspecialchars($rol) ?>",
      id:      <?= $id ?>
    };
  </script>

  <!-- NAVEGACIÓN -->
  <div id="nav-placeholder"></div>

  <!-- CONTENIDO PRINCIPAL -->
  <div id="main-content"></div>

  <!-- FOOTER -->
  <div id="footer-placeholder"></div>

  <!-- CARRITO LATERAL -->
  <div id="cart-overlay" class="overlay"></div>
  <div id="carrito-sidebar" class="sidebar-cart">
    <div class="sidebar-header">
      <h3>🛒 Tu Pedido</h3>
      <span id="close-cart" style="cursor:pointer; font-size:1.5rem;">✕</span>
    </div>
    <div class="sidebar-content" id="carrito-items">
      <p>Tu carrito está vacío</p>
    </div>
    <div class="sidebar-footer">
      <p id="cart-total" style="font-weight:bold; font-size:1.1rem; margin-bottom:10px;">Total: 0.00€</p>
      <button onclick="finalizarCompra()" style="width:100%; background:#e63000; color:white; border:none; padding:14px; border-radius:8px; font-weight:bold; font-size:1rem; cursor:pointer;">
        Confirmar Pedido
      </button>
    </div>
  </div>

  <script src="js/script.js"></script>
</body>
</html>
