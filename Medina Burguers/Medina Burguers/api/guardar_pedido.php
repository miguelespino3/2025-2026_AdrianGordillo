<?php
error_reporting(0);
ini_set('display_errors', 0);
session_start();
include 'config.php';
header('Content-Type: application/json');

if (!isset($_SESSION['id_usuario'])) {
    echo json_encode(["success" => false, "message" => "Debes iniciar sesión para realizar un pedido."]);
    exit;
}

$body  = json_decode(file_get_contents("php://input"), true);
$carrito = $body['carrito'] ?? [];
$total   = $body['total']   ?? 0;

if (empty($carrito)) {
    echo json_encode(["success" => false, "message" => "El carrito está vacío."]);
    exit;
}

// Buscar id_cliente
$id_usuario = $_SESSION['id_usuario'];
$res = $conn->prepare("SELECT id_cliente FROM clientes WHERE id_usuario = ?");
$res->bind_param("i", $id_usuario);
$res->execute();
$res->bind_result($id_cliente);
$res->fetch();
$res->close();

if (!$id_cliente) {
    echo json_encode(["success" => false, "message" => "No se encontró el cliente."]);
    exit;
}

// Insertar pedido
$ins = $conn->prepare("INSERT INTO pedidos (id_cliente) VALUES (?)");
$ins->bind_param("i", $id_cliente);
$ins->execute();
$id_pedido = $conn->insert_id;

// Insertar detalle_pedido
foreach ($carrito as $item) {
    $det = $conn->prepare("INSERT INTO detalle_pedido (id_pedido, id_producto, cantidad, precio_unitario) VALUES (?, ?, 1, ?)");
    $det->bind_param("iid", $id_pedido, $item['id_producto'], $item['precio']);
    $det->execute();
}

// Insertar venta
$ven = $conn->prepare("INSERT INTO ventas (id_pedido, total) VALUES (?, ?)");
$ven->bind_param("id", $id_pedido, $total);
$ven->execute();

echo json_encode(["success" => true, "message" => "Pedido realizado con éxito", "id_pedido" => $id_pedido]);
exit;
?>
