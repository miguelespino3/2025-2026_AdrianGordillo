-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 29-05-2026 a las 19:46:01
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `medina`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `clientes`
--

CREATE TABLE `clientes` (
  `id_cliente` int(11) NOT NULL,
  `id_usuario` int(11) NOT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `direccion` varchar(150) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `clientes`
--

INSERT INTO `clientes` (`id_cliente`, `id_usuario`, `telefono`, `direccion`) VALUES
(1, 1, NULL, NULL),
(2, 4, NULL, NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `contactos`
--

CREATE TABLE `contactos` (
  `id_contacto` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `asunto` varchar(200) DEFAULT NULL,
  `mensaje` text NOT NULL,
  `destino` enum('empleado','admin') NOT NULL DEFAULT 'admin',
  `fecha` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `contactos`
--

INSERT INTO `contactos` (`id_contacto`, `nombre`, `email`, `asunto`, `mensaje`, `destino`, `fecha`) VALUES
(2, 'Cristina', 'cristina@gmail.com', 'Producto', 'Existe la opcion de ser vegetariano', 'empleado', '2026-05-29 06:45:54'),
(3, 'Jose', 'jose@gmail.com', 'reserva', 'Queria hacer una reserva con un grupo grande', 'admin', '2026-05-29 06:48:19');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `detalle_pedido`
--

CREATE TABLE `detalle_pedido` (
  `id_detalle` int(11) NOT NULL,
  `id_pedido` int(11) NOT NULL,
  `id_producto` int(11) NOT NULL,
  `cantidad` int(11) NOT NULL DEFAULT 1,
  `precio_unitario` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `detalle_pedido`
--

INSERT INTO `detalle_pedido` (`id_detalle`, `id_pedido`, `id_producto`, `cantidad`, `precio_unitario`) VALUES
(1, 3, 16, 1, 11.50),
(2, 3, 15, 1, 10.90),
(3, 4, 16, 1, 11.50),
(4, 4, 15, 1, 10.90);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `empleados`
--

CREATE TABLE `empleados` (
  `id_empleado` int(11) NOT NULL,
  `id_usuario` int(11) NOT NULL,
  `puesto` varchar(50) DEFAULT NULL,
  `salario` decimal(10,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `empleados`
--

INSERT INTO `empleados` (`id_empleado`, `id_usuario`, `puesto`, `salario`) VALUES
(1, 3, 'Managers', 1800.00),
(2, 0, 'Jefe Administrativo', 1600.00);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pagos`
--

CREATE TABLE `pagos` (
  `id_pago` int(11) NOT NULL,
  `id_venta` int(11) NOT NULL,
  `metodo` enum('efectivo','tarjeta','paypal','bizum') NOT NULL,
  `monto` decimal(10,2) NOT NULL,
  `fecha_pago` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pedidos`
--

CREATE TABLE `pedidos` (
  `id_pedido` int(11) NOT NULL,
  `id_cliente` int(11) NOT NULL,
  `fecha_pedido` timestamp NOT NULL DEFAULT current_timestamp(),
  `estado` enum('pendiente','preparando','entregado','cancelado') DEFAULT 'pendiente',
  `tipo` enum('domicilio','recogida','mesa') DEFAULT 'domicilio',
  `direccion` varchar(200) DEFAULT NULL,
  `notas` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `pedidos`
--

INSERT INTO `pedidos` (`id_pedido`, `id_cliente`, `fecha_pedido`, `estado`, `tipo`, `direccion`, `notas`) VALUES
(1, 1, '2026-05-28 08:00:24', 'entregado', 'mesa', '', ''),
(2, 1, '2026-05-28 09:28:17', 'entregado', 'mesa', '', ''),
(3, 1, '2026-05-29 06:30:19', 'cancelado', 'domicilio', NULL, NULL),
(4, 1, '2026-05-29 06:42:57', 'entregado', 'domicilio', NULL, NULL),
(5, 1, '2026-05-29 06:44:25', 'entregado', 'recogida', '', ''),
(6, 1, '2026-05-29 12:31:37', 'pendiente', 'recogida', '', '');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id_producto` int(11) NOT NULL,
  `id_proveedor` int(11) DEFAULT NULL,
  `nombre` varchar(100) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `precio` decimal(10,2) NOT NULL,
  `stock` int(11) NOT NULL DEFAULT 100,
  `categoria` varchar(50) NOT NULL DEFAULT 'hamburguesas',
  `imagen` varchar(255) DEFAULT 'img/placeholder.jpg'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id_producto`, `id_proveedor`, `nombre`, `descripcion`, `precio`, `stock`, `categoria`, `imagen`) VALUES
(1, NULL, 'Clásica Medina', '200g de ternera, queso curado, lechuga, tomate y salsa secreta', 8.90, 100, 'hamburguesas', 'img/clasica.jpg'),
(2, NULL, 'Picante Inferno', 'Ternera, jalapeños, habanero, queso pepper jack y salsa de fuego', 9.50, 100, 'hamburguesas', 'img/inferno.jpg'),
(3, NULL, 'Triple Cheese', 'Cheddar, gouda y parmesano fundidos sobre 180g de ternera', 9.90, 100, 'hamburguesas', 'img/triple-cheese.jpg'),
(4, NULL, 'Veggie Power', 'Hamburguesa vegetal de garbanzos y espinacas, aguacate y alioli vegano', 8.50, 100, 'hamburguesas', 'img/veggie.jpg'),
(5, NULL, 'Combo Clásico', 'Clásica Medina + patatas fritas + refresco', 12.90, 100, 'combos', 'img/combo-clasico.jpg'),
(6, NULL, 'Combo Inferno', 'Picante Inferno + patatas bravas + cerveza o refresco', 13.90, 100, 'combos', 'img/combo-inferno.jpg'),
(7, NULL, 'Combo Veggie', 'Veggie Power + ensalada + agua o zumo', 11.90, 100, 'combos', 'img/combo-veggie.jpg'),
(8, NULL, 'Coca-Cola', 'Lata fría 33cl', 2.20, 200, 'bebidas', 'img/cocacola.jpg'),
(9, NULL, 'Agua Mineral', 'Botella 50cl', 1.50, 200, 'bebidas', 'img/agua.jpg'),
(10, NULL, 'Batido de Vainilla', 'Batido artesano 400ml', 3.90, 100, 'bebidas', 'img/batido.jpg'),
(11, NULL, 'Cerveza Artesana', 'Cerveza local de barril 33cl', 3.50, 100, 'bebidas', 'img/cerveza.jpg'),
(12, NULL, 'Brownie Casero', 'Brownie de chocolate con nueces y helado de vainilla', 4.50, 80, 'postres', 'img/brownie.jpg'),
(13, NULL, 'Helado Medina', 'Tres bolas de helado artesano al gusto', 3.90, 80, 'postres', 'img/helado.jpg'),
(14, NULL, 'Tarta de Queso', 'Tarta de queso cremosa con mermelada de frutos rojos', 4.90, 60, 'postres', 'img/tarta.jpg'),
(15, NULL, 'Burger Rosa', 'Hamburguesa especial con pan rosa, ternera y salsa rosa exclusiva', 10.90, 100, 'hamburguesas', 'img/rosa.jpg'),
(16, NULL, 'Burger Negra', 'Pan negro de carbón activado, ternera madurada y salsa de trufa', 11.50, 100, 'hamburguesas', 'img/negra.jpg'),
(17, NULL, 'Burger Típica', 'La clásica de siempre, ternera, lechuga, tomate y mostaza', 8.50, 100, 'hamburguesas', 'img/tipica.jpg'),
(18, NULL, 'Combo Medina', 'Clásica Medina + patatas fritas + refresco a elegir', 12.90, 100, 'combos', 'img/combo-medina.jpg'),
(19, NULL, 'Smash Fantastic', 'Triple carne, bacon,cheddar y salsa secreta', 12.95, 100, 'hamburguesas', 'img/smash.jpg');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `proveedores`
--

CREATE TABLE `proveedores` (
  `id_proveedor` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id_usuario` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `rol` enum('cliente','empleado','admin') NOT NULL,
  `fecha_registro` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id_usuario`, `nombre`, `email`, `password`, `rol`, `fecha_registro`) VALUES
(0, 'Aitana Garcia', 'aitana@medina.com', '$2y$10$2tqdKqeREx38M6MrLixPTOiVjqjWSsf0yjv1QiU5hERjGgQdJwAe2', 'empleado', '2026-05-28 11:03:35'),
(1, 'adrian', 'adriangordillo@gmail.com', '$2y$10$IskfC03AarYIg36t/kBM1OjKR2k/FayvGMpDD3jkT/.m2bhfChJki', 'cliente', '2026-02-12 22:32:28'),
(2, 'admin', 'admin@medinaburgers.com', '$2y$10$IskfC03AarYIg36t/kBM1OjKR2k/FayvGMpDD3jkT/.m2bhfChJki', 'admin', '2026-05-27 06:21:19'),
(3, 'jefe', 'jefe@medinaburgers.com', '$2y$10$IskfC03AarYIg36t/kBM1OjKR2k/FayvGMpDD3jkT/.m2bhfChJki', 'empleado', '2026-05-27 17:33:19'),
(4, 'lucia', 'lucia@gmail.com', '$2y$10$IskfC03AarYIg36t/kBM1OjKR2k/FayvGMpDD3jkT/.m2bhfChJki', 'cliente', '2026-05-27 17:44:03');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `ventas`
--

CREATE TABLE `ventas` (
  `id_venta` int(11) NOT NULL,
  `id_pedido` int(11) NOT NULL,
  `total` decimal(10,2) NOT NULL,
  `fecha_venta` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `ventas`
--

INSERT INTO `ventas` (`id_venta`, `id_pedido`, `total`, `fecha_venta`) VALUES
(1, 1, 0.00, '2026-05-28 08:00:24'),
(2, 2, 0.00, '2026-05-28 09:28:17'),
(3, 3, 22.40, '2026-05-29 06:30:19'),
(4, 4, 22.40, '2026-05-29 06:42:57'),
(5, 5, 12.90, '2026-05-29 06:44:25'),
(6, 6, 13.90, '2026-05-29 12:31:37');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `clientes`
--
ALTER TABLE `clientes`
  ADD PRIMARY KEY (`id_cliente`),
  ADD KEY `id_usuario` (`id_usuario`);

--
-- Indices de la tabla `contactos`
--
ALTER TABLE `contactos`
  ADD PRIMARY KEY (`id_contacto`);

--
-- Indices de la tabla `detalle_pedido`
--
ALTER TABLE `detalle_pedido`
  ADD PRIMARY KEY (`id_detalle`),
  ADD KEY `id_pedido` (`id_pedido`),
  ADD KEY `id_producto` (`id_producto`);

--
-- Indices de la tabla `empleados`
--
ALTER TABLE `empleados`
  ADD PRIMARY KEY (`id_empleado`),
  ADD KEY `id_usuario` (`id_usuario`);

--
-- Indices de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD PRIMARY KEY (`id_pedido`),
  ADD KEY `id_cliente` (`id_cliente`);

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`id_producto`);

--
-- Indices de la tabla `proveedores`
--
ALTER TABLE `proveedores`
  ADD PRIMARY KEY (`id_proveedor`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id_usuario`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indices de la tabla `ventas`
--
ALTER TABLE `ventas`
  ADD PRIMARY KEY (`id_venta`),
  ADD KEY `id_pedido` (`id_pedido`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `clientes`
--
ALTER TABLE `clientes`
  MODIFY `id_cliente` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `contactos`
--
ALTER TABLE `contactos`
  MODIFY `id_contacto` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `detalle_pedido`
--
ALTER TABLE `detalle_pedido`
  MODIFY `id_detalle` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `empleados`
--
ALTER TABLE `empleados`
  MODIFY `id_empleado` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  MODIFY `id_pedido` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `id_producto` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT de la tabla `ventas`
--
ALTER TABLE `ventas`
  MODIFY `id_venta` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `clientes`
--
ALTER TABLE `clientes`
  ADD CONSTRAINT `clientes_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`) ON DELETE CASCADE;

--
-- Filtros para la tabla `detalle_pedido`
--
ALTER TABLE `detalle_pedido`
  ADD CONSTRAINT `detalle_pedido_ibfk_1` FOREIGN KEY (`id_pedido`) REFERENCES `pedidos` (`id_pedido`) ON DELETE CASCADE,
  ADD CONSTRAINT `detalle_pedido_ibfk_2` FOREIGN KEY (`id_producto`) REFERENCES `productos` (`id_producto`) ON DELETE CASCADE;

--
-- Filtros para la tabla `empleados`
--
ALTER TABLE `empleados`
  ADD CONSTRAINT `empleados_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`) ON DELETE CASCADE;

--
-- Filtros para la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD CONSTRAINT `pedidos_ibfk_1` FOREIGN KEY (`id_cliente`) REFERENCES `clientes` (`id_cliente`) ON DELETE CASCADE;

--
-- Filtros para la tabla `ventas`
--
ALTER TABLE `ventas`
  ADD CONSTRAINT `ventas_ibfk_1` FOREIGN KEY (`id_pedido`) REFERENCES `pedidos` (`id_pedido`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
