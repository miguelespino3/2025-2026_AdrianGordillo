<?php
error_reporting(0);
ini_set('display_errors', 0);
session_start();
include 'config.php';
header('Content-Type: application/json');

if (!isset($_SESSION['rol']) || ($_SESSION['rol'] !== 'empleado' && $_SESSION['rol'] !== 'admin')) {
    echo json_encode([]);
    exit;
}

// Los empleados ven solo mensajes dirigidos a "empleado"
$destino = $_SESSION['rol'] === 'empleado' ? 'empleado' : null;

if ($destino) {
    $sql  = "SELECT id_contacto, nombre, email, asunto, mensaje, fecha FROM contactos WHERE destino = ? ORDER BY fecha DESC LIMIT 30";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $destino);
} else {
    $sql  = "SELECT id_contacto, nombre, email, asunto, mensaje, fecha FROM contactos WHERE destino = 'admin' ORDER BY fecha DESC LIMIT 30";
    $stmt = $conn->prepare($sql);
}

$stmt->execute();
$result  = $stmt->get_result();
$data    = [];
while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode($data);
exit;
?>
