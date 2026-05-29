<?php
session_start();
include 'config.php';

header('Content-Type: application/json');

$nombre   = trim($_POST['name']             ?? '');
$email    = trim($_POST['email']            ?? '');
$password =      $_POST['password']         ?? '';
$confirm  =      $_POST['confirm-password'] ?? '';
$telefono = trim($_POST['telefono']         ?? '');

if (empty($nombre) || empty($email) || empty($password)) {
    echo json_encode(["success" => false, "message" => "Rellena todos los campos obligatorios."]);
    exit;
}

if ($password !== $confirm) {
    echo json_encode(["success" => false, "message" => "Las contrasenas no coinciden."]);
    exit;
}

$check = $conn->prepare("SELECT id_usuario FROM usuarios WHERE email = ?");
$check->bind_param("s", $email);
$check->execute();
$check->store_result();
if ($check->num_rows > 0) {
    echo json_encode(["success" => false, "message" => "Ese email ya esta registrado."]);
    exit;
}

$hash = password_hash($password, PASSWORD_BCRYPT);
$rol  = 'cliente';

$stmt = $conn->prepare("INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)");
$stmt->bind_param("ssss", $nombre, $email, $hash, $rol);

if ($stmt->execute()) {
    $id_usuario = $conn->insert_id;

    $ins = $conn->prepare("INSERT INTO clientes (id_usuario, telefono) VALUES (?, ?)");
    $ins->bind_param("is", $id_usuario, $telefono);
    $ins->execute();

    $_SESSION['id_usuario'] = $id_usuario;
    $_SESSION['nombre']     = $nombre;
    $_SESSION['email']      = $email;
    $_SESSION['rol']        = $rol;

    echo json_encode(["success" => true, "nombre" => $nombre, "rol" => $rol]);
} else {
    echo json_encode(["success" => false, "message" => "Error al registrar: " . $conn->error]);
}
exit;
?>
