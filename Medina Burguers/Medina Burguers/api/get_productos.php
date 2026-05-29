<?php
error_reporting(0);
ini_set('display_errors', 0);
include 'config.php';
header('Content-Type: application/json');

$categoria = isset($_GET['categoria']) ? trim($_GET['categoria']) : '';

if (!empty($categoria)) {
    $sql  = "SELECT id_producto, nombre, descripcion, precio, stock, imagen, categoria
             FROM productos
             WHERE categoria = ?
             ORDER BY nombre ASC";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $categoria);
} else {
    $sql  = "SELECT id_producto, nombre, descripcion, precio, stock, imagen, categoria
             FROM productos
             ORDER BY categoria, nombre ASC";
    $stmt = $conn->prepare($sql);
}

$stmt->execute();
$result = $stmt->get_result();

$productos = [];
while ($row = $result->fetch_assoc()) {
    $productos[] = $row;
}

echo json_encode($productos);
exit;
?>
