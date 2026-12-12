
SET NAMES utf8mb4;

INSERT IGNORE INTO impacto (residuo, unidad, litros_agua, kg_co2) VALUES
('Aceite de cocina usado', 'litro', 40000.00, 2.500),
('Pilas y baterías', 'unidad', 3000.00, 0.050),
('Medicamentos vencidos', 'kg', 500.00, 1.200),
('Bombillas fluorescentes', 'unidad', 6000.00, 0.100),
('Químicos domésticos', 'litro', 1000.00, 1.500),
('Pinturas y solventes', 'litro', 800.00, 2.000);

INSERT IGNORE INTO empresas (ciudad, nombre, residuo, subtipo, direccion, lat, lon, horario, costo_cop, url_fuente, fecha_verificacion) VALUES
('Bogotá', 'Punto Verde Chapinero', 'Aceite', 'Aceite de cocina', 'Cra 13 # 60-20', 4.6467000, -74.0636000, 'Lun-Vie 8:00-17:00', 0, NULL, '2025-12-01'),
('Bogotá', 'Reciclaje Integral Fontibón', 'Aceite', 'Aceite de cocina', 'Cra 100 # 22-30', 4.6740000, -74.1440000, 'Lun-Sáb 7:00-15:00', 0, NULL, '2025-12-01'),
('Bogotá', 'EcoPilas Usaquén', 'Pilas', 'Pilas alcalinas y recargables', 'Cl 119 # 7-15', 4.6975000, -74.0310000, 'Lun-Dom 9:00-20:00', 0, NULL, '2025-12-01'),
('Bogotá', 'Pila Punto Engativá', 'Pilas', 'Pilas y baterías pequeñas', 'Cl 72 # 100-20', 4.7000000, -74.1110000, 'Lun-Sáb 8:00-18:00', 0, NULL, '2025-12-01'),
('Bogotá', 'Farmacia Ambiental Teusaquillo', 'Medicamentos', 'Vencidos y sobrantes', 'Cl 39 # 20-30', 4.6280000, -74.0720000, 'Lun-Sáb 8:00-19:00', 0, NULL, '2025-12-01'),
('Bogotá', 'LuzLimpia Kennedy', 'Bombillas', 'Fluorescentes y ahorradoras', 'Av 1 de Mayo # 72-10', 4.6100000, -74.1450000, 'Lun-Vie 8:00-16:00', 0, NULL, '2025-12-01'),
('Bogotá', 'QuimiSeguro Puente Aranda', 'Químicos', 'Limpiadores y plaguicidas', 'Cl 13 # 50-40', 4.6230000, -74.1080000, 'Lun-Vie 7:00-16:00', 5000, NULL, '2025-12-01'),
('Bogotá', 'Color Responsable Suba', 'Pinturas', 'Pinturas y solventes', 'Av Suba # 115-50', 4.7110000, -74.0700000, 'Lun-Sáb 9:00-17:00', 0, NULL, '2025-12-01'),
('Soacha', 'EcoSoacha Centro', 'Aceite', 'Aceite de cocina', 'Cra 7 # 13-20', 4.5794000, -74.2168000, 'Lun-Vie 8:00-17:00', 0, NULL, '2025-12-01'),
('Soacha', 'Punto Pilas Soacha', 'Pilas', 'Pilas alcalinas', 'Autopista Sur # 31-10', 4.5880000, -74.2050000, 'Lun-Dom 10:00-20:00', 0, NULL, '2025-12-01'),
('Soacha', 'Droguería Verde Soacha', 'Medicamentos', 'Vencidos y sobrantes', 'Cl 15 # 8-40', 4.5770000, -74.2190000, 'Lun-Sáb 8:00-20:00', 0, NULL, '2025-12-01'),
('Soacha', 'Soacha Pinta Limpio', 'Pinturas', 'Pinturas y solventes', 'Cl 30 # 4-15', 4.5850000, -74.2100000, 'Lun-Vie 8:00-16:00', 0, NULL, '2025-12-01'),
('Chía', 'Chía Recicla', 'Aceite', 'Aceite de cocina', 'Cra 10 # 12-30', 4.8619000, -74.0325000, 'Lun-Sáb 8:00-17:00', 0, NULL, '2025-12-01'),
('Chía', 'Punto Ecológico Chía', 'Bombillas', 'Fluorescentes y ahorradoras', 'Av Pradilla # 5-40', 4.8650000, -74.0450000, 'Lun-Vie 9:00-17:00', 0, NULL, '2025-12-01'),
('Chía', 'Farmacia Sabana', 'Medicamentos', 'Vencidos y sobrantes', 'Cl 9 # 11-20', 4.8590000, -74.0590000, 'Lun-Sáb 8:00-19:00', 0, NULL, '2025-12-01'),
('Chía', 'Chía Químicos Seguros', 'Químicos', 'Limpiadores y plaguicidas', 'Vía Chía-Cajicá km 2', 4.8800000, -74.0320000, 'Lun-Vie 8:00-16:00', 3000, NULL, '2025-12-01');
