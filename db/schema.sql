CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(190) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  UNIQUE KEY uk_usuarios_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS empresas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ciudad VARCHAR(60) NOT NULL,
  nombre VARCHAR(150) NOT NULL,
  residuo VARCHAR(80) NOT NULL,
  subtipo VARCHAR(120) NULL,
  direccion VARCHAR(200) NOT NULL,
  lat DECIMAL(10,7) NULL,
  lon DECIMAL(10,7) NULL,
  horario VARCHAR(150) NULL,
  costo_cop INT NOT NULL DEFAULT 0,
  url_fuente VARCHAR(500) NULL,
  fecha_verificacion DATE NULL,
  UNIQUE KEY uk_empresas (ciudad, nombre, residuo, direccion)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS impacto (
  id INT AUTO_INCREMENT PRIMARY KEY,
  residuo VARCHAR(80) NOT NULL,
  unidad VARCHAR(40) NOT NULL,
  litros_agua DECIMAL(12,2) NOT NULL DEFAULT 0,
  kg_co2 DECIMAL(12,3) NOT NULL DEFAULT 0,
  UNIQUE KEY uk_impacto_residuo (residuo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS registros (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  residuo VARCHAR(80) NOT NULL,
  cantidad DECIMAL(10,2) NOT NULL DEFAULT 1,
  fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_registros_usuario (usuario_id),
  CONSTRAINT fk_registros_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS respuestas_ia (
  id INT AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(80) NOT NULL,
  categoria VARCHAR(60) NOT NULL,
  palabras_clave JSON NOT NULL,
  respuesta_es TEXT NOT NULL,
  respuesta_en TEXT NOT NULL,
  fuente VARCHAR(255) NULL,
  activo TINYINT(1) NOT NULL DEFAULT 1,
  actualizado_en TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_respuestas_ia_codigo (codigo),
  KEY idx_respuestas_ia_categoria (categoria),
  KEY idx_respuestas_ia_activo (activo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
