<?php
error_reporting(0);
ini_set('display_errors', 0);
session_start();
include 'config.php';
header('Content-Type: application/json');

$nombre   = trim($_POST['nombre']   ?? '');
$usuario  = trim($_POST['usuario']  ?? '');
$password =      $_POST['password'] ?? '';
$email    = trim($_POST['email']    ?? '');
$telefono = trim($_POST['telefono'] ?? '');
$puesto   = trim($_POST['puesto']   ?? '');
$salario  = floatval($_POST['salario'] ?? 0);

if (empty($nombre) || empty($usuario) || empty($password) || empty($puesto)) {
    echo json_encode(["success" => false, "message" => "Rellena todos los campos."]);
    exit;
}

$hash = password_hash($password, PASSWORD_BCRYPT);
$rol  = 'empleado';

$ins = $conn->prepare("INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)");
$ins->bind_param("ssss", $nombre, $email, $hash, $rol);
if (!$ins->execute()) {
    echo json_encode(["success" => false, "message" => "Error: " . $conn->error]);
    exit;
}
$id_usuario = $conn->insert_id;

$emp = $conn->prepare("INSERT INTO empleados (id_usuario, puesto, salario) VALUES (?, ?, ?)");
$emp->bind_param("isd", $id_usuario, $puesto, $salario);
if ($emp->execute()) {
    echo json_encode(["success" => true, "message" => "Empleado dado de alta."]);
} else {
    echo json_encode(["success" => false, "message" => "Error: " . $conn->error]);
}
exit;
?>