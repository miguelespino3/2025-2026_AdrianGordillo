<?php
error_reporting(0);
ini_set('display_errors', 0);
include 'config.php';
header('Content-Type: application/json');

$body    = json_decode(file_get_contents("php://input"), true);
$nombre  = trim($body['nombre']  ?? '');
$email   = trim($body['email']   ?? '');
$asunto  = trim($body['asunto']  ?? '');
$mensaje = trim($body['mensaje'] ?? '');
$destino = trim($body['destino'] ?? 'admin');

if (empty($nombre) || empty($email) || empty($mensaje)) {
    echo json_encode(["exito" => false, "error" => "Faltan campos."]);
    exit;
}

$stmt = $conn->prepare("INSERT INTO contactos (nombre, email, asunto, mensaje, destino) VALUES (?, ?, ?, ?, ?)");
$stmt->bind_param("sssss", $nombre, $email, $asunto, $mensaje, $destino);

if ($stmt->execute()) {
    echo json_encode(["exito" => true]);
} else {
    echo json_encode(["exito" => false, "error" => $conn->error]);
}
exit;
?>
