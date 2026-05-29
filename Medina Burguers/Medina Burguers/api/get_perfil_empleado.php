<?php
session_start();
include 'config.php';
header('Content-Type: application/json');

if (!isset($_SESSION['id_usuario'])) {
    echo json_encode(["success" => false, "message" => "Sin sesion."]);
    exit;
}

$id_usuario = $_SESSION['id_usuario'];

$sql = "SELECT u.nombre AS nombre_usuario, u.email, e.puesto, e.salario FROM usuarios u LEFT JOIN empleados e ON u.id_usuario = e.id_usuario WHERE u.id_usuario = ?";

$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id_usuario);
$stmt->execute();
$result = $stmt->get_result();
$emp = $result->fetch_assoc();

if ($emp) {
    echo json_encode(["success" => true, "nombre_usuario" => $emp["nombre_usuario"], "email" => $emp["email"], "puesto" => $emp["puesto"], "salario" => $emp["salario"]]);
} else {
    echo json_encode(["success" => false, "message" => "No encontrado."]);
}
exit;
?>