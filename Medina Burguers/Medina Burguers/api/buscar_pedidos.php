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

$q = isset($_GET['query']) ? $_GET['query'] : '';
if (strlen($q) < 1) { echo json_encode([]); exit; }

$sql = "SELECT p.id_pedido, p.fecha_pedido, p.estado, p.tipo,
               u.nombre AS cliente,
               COALESCE(v.total, 0.00) AS total
        FROM pedidos p
        INNER JOIN clientes cl ON p.id_cliente = cl.id_cliente
        INNER JOIN usuarios u  ON cl.id_usuario = u.id_usuario
        LEFT JOIN  ventas   v  ON v.id_pedido = p.id_pedido
        WHERE u.nombre LIKE ? OR p.id_pedido LIKE ?
        ORDER BY p.fecha_pedido DESC
        LIMIT 20";

$search = "%$q%";
$stmt   = $conn->prepare($sql);
$stmt->bind_param("ss", $search, $search);
$stmt->execute();
$result = $stmt->get_result();
$data   = [];
while ($row = $result->fetch_assoc()) { $data[] = $row; }
echo json_encode($data);
exit;
?>