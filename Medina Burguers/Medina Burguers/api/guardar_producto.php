<?php
error_reporting(0);
ini_set('display_errors', 0);
session_start();
include 'config.php';
header('Content-Type: application/json');

if (!isset($_SESSION['rol']) || $_SESSION['rol'] !== 'admin') {
    echo json_encode(["success" => false, "message" => "Sin permisos."]);
    exit;
}

$nombre      = trim($_POST['nombre']      ?? '');
$descripcion = trim($_POST['descripcion'] ?? '');
$precio      = floatval($_POST['precio']  ?? 0);
$categoria   = trim($_POST['categoria']   ?? '');
$imagen      = trim($_POST['imagen']      ?? 'img/placeholder.jpg');
$stock       = 100; // stock por defecto

if (empty($nombre) || empty($categoria) || $precio <= 0) {
    echo json_encode(["success" => false, "message" => "Faltan datos obligatorios."]);
    exit;
}

$stmt = $conn->prepare("INSERT INTO productos (nombre, descripcion, precio, categoria, imagen, stock) VALUES (?, ?, ?, ?, ?, ?)");
$stmt->bind_param("ssdssi", $nombre, $descripcion, $precio, $categoria, $imagen, $stock);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Producto añadido correctamente."]);
} else {
    echo json_encode(["success" => false, "message" => $conn->error]);
}
exit;
?>
