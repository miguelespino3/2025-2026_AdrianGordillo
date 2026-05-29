<?php
error_reporting(0);
ini_set('display_errors', 0);
session_start();
include 'config.php';
header('Content-Type: application/json');

if (!isset($_SESSION['id_usuario'])) {
    echo json_encode(["success" => false, "message" => "Debes iniciar sesion."]);
    exit;
}

$id_usuario = $_SESSION['id_usuario'];
$tipo       = $_POST['tipo']      ?? 'domicilio';
$direccion  = $_POST['direccion'] ?? '';
$fecha      = $_POST['fecha']     ?? '';
$hora       = $_POST['hora']      ?? '';
$notas      = $_POST['notas']     ?? '';
$total      = floatval($_POST['total'] ?? 0);

// Buscar id_cliente
$res = $conn->prepare("SELECT id_cliente FROM clientes WHERE id_usuario = ?");
$res->bind_param("i", $id_usuario);
$res->execute();
$res->bind_result($id_cliente);
$res->fetch();
$res->close();

if (!$id_cliente) {
    // Si no tiene cliente, crearlo automaticamente
    $ins = $conn->prepare("INSERT INTO clientes (id_usuario) VALUES (?)");
    $ins->bind_param("i", $id_usuario);
    $ins->execute();
    $id_cliente = $conn->insert_id;
}

// Insertar pedido
$stmt = $conn->prepare("INSERT INTO pedidos (id_cliente, estado, tipo, direccion, notas) VALUES (?, 'pendiente', ?, ?, ?)");
$stmt->bind_param("isss", $id_cliente, $tipo, $direccion, $notas);
$stmt->execute();
$id_pedido = $conn->insert_id;

// Insertar venta
$ven = $conn->prepare("INSERT INTO ventas (id_pedido, total) VALUES (?, ?)");
$ven->bind_param("id", $id_pedido, $total);
$ven->execute();

echo json_encode(["success" => true, "message" => "Pedido confirmado", "id_pedido" => $id_pedido]);
exit;
?>