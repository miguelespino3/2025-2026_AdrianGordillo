<?php
error_reporting(0);
ini_set('display_errors', 0);
session_start();
include 'config.php';
header('Content-Type: application/json');
 
if (!isset($_SESSION['rol']) || ($_SESSION['rol'] !== 'empleado' && $_SESSION['rol'] !== 'admin')) {
    echo json_encode(["success" => false, "message" => "Sin permisos."]);
    exit;
}
 
$sql = "SELECT 
    p.id_pedido,
    p.fecha_pedido,
    p.estado,
    p.tipo,
    p.direccion,
    u.nombre AS cliente,
    COALESCE(v.total, 
        (SELECT SUM(dp.cantidad * dp.precio_unitario) 
         FROM detalle_pedido dp WHERE dp.id_pedido = p.id_pedido), 
    0.00) AS total
FROM pedidos p
INNER JOIN clientes cl ON p.id_cliente = cl.id_cliente
INNER JOIN usuarios u  ON cl.id_usuario = u.id_usuario
LEFT JOIN  ventas   v  ON v.id_pedido   = p.id_pedido
WHERE p.estado IN ('pendiente', 'preparando')
ORDER BY p.fecha_pedido ASC
LIMIT 50";
 
$result = $conn->query($sql);
$data   = [];
while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}
 
echo json_encode(["success" => true, "data" => $data]);
exit;
?>
