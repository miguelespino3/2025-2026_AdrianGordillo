<?php
session_start();
include 'config.php';

header('Content-Type: application/json');

$usuario  = $_POST['usuario']  ?? '';
$password = $_POST['password'] ?? '';

if (empty($usuario) || empty($password)) {
    echo json_encode(["success" => false, "message" => "Rellena todos los campos."]);
    exit;
}

$sql  = "SELECT u.id_usuario, u.nombre, u.email, u.password, u.rol,
                e.id_empleado, e.puesto
         FROM usuarios u
         LEFT JOIN empleados e ON u.id_usuario = e.id_usuario
         WHERE u.nombre = ? OR u.email = ?
         LIMIT 1";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ss", $usuario, $usuario);
$stmt->execute();
$result = $stmt->get_result();
$user   = $result->fetch_assoc();

if ($user && password_verify($password, $user['password'])) {
    $_SESSION['id_usuario']  = $user['id_usuario'];
    $_SESSION['nombre']      = $user['nombre'];
    $_SESSION['email']       = $user['email'];
    $_SESSION['rol']         = $user['rol'];
    if ($user['id_empleado']) {
        $_SESSION['id_empleado'] = $user['id_empleado'];
    }
    echo json_encode(["success" => true, "rol" => $user['rol'], "nombre" => $user['nombre']]);
} else {
    echo json_encode(["success" => false, "message" => "Usuario o contrasena incorrectos."]);
}
exit;
?>