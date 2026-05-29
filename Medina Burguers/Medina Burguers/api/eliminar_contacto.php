<?php
error_reporting(0);
ini_set('display_errors', 0);
session_start();
include 'config.php';
header('Content-Type: application/json');

if (!isset($_SESSION['rol']) || ($_SESSION['rol'] !== 'admin' && $_SESSION['rol'] !== 'empleado')) {
    echo json_encode(["exito" => false, "error" => "Sin permisos."]);
    exit;
}

$id = isset($_GET['id']) ? intval($_GET['id']) : 0;

if ($id > 0) {
    $stmt = $conn->prepare("DELETE FROM contactos WHERE id_contacto = ?");
    $stmt->bind_param("i", $id);
    if ($stmt->execute()) {
        echo json_encode(["exito" => $stmt->affected_rows > 0]);
    } else {
        echo json_encode(["exito" => false, "error" => $conn->error]);
    }
} else {
    echo json_encode(["exito" => false, "error" => "ID no válido."]);
}
exit;
?>
