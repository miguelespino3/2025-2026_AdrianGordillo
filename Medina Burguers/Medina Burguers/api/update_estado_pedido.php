<?php
error_reporting(0);
ini_set('display_errors', 0);
session_start();
include 'config.php';
header('Content-Type: application/json');

if (!isset($_SESSION['rol']) || ($_SESSION['rol'] !== 'empleado' && $_SESSION['rol'] !== 'admin')) {
    echo json_encode(["success" => false, "message" => "Sin permisos."]);
    exit;
}

$body    = json_decode(file_get_contents("php://input"), true);
$id      = intval($body['id_pedido'] ?? 0);
$estado  = $body['estado'] ?? '';
$estados_validos = ['pendiente', 'preparando', 'entregado', 'cancelado'];

if (!$id || !in_array($estado, $estados_validos)) {
    echo json_encode(["success" => false, "message" => "Datos no válidos."]);
    exit;
}

$stmt = $conn->prepare("UPDATE pedidos SET estado = ? WHERE id_pedido = ?");
$stmt->bind_param("si", $estado, $id);

if ($stmt->execute()) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false, "message" => $conn->error]);
}
exit;
?>
