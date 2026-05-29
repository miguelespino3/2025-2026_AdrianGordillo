<?php
error_reporting(0);
ini_set('display_errors', 0);
session_start();
include 'config.php';
header('Content-Type: application/json');

if (!isset($_SESSION['rol']) || $_SESSION['rol'] !== 'admin') {
    echo json_encode(["error" => "Sin permisos."]);
    exit;
}

$sql    = "SELECT id_contacto, nombre, email, asunto, mensaje, fecha FROM contactos WHERE destino = 'admin' ORDER BY fecha DESC LIMIT 50";
$result = $conn->query($sql);
$data   = [];
while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode($data);
exit;
?>
