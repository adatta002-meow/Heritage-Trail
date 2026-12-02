-- =========================================================
-- Heritage Trail — database setup (MySQL 5.7+ / MariaDB 10.3+)
-- XAMPP: open http://localhost/phpmyadmin → Import → choose this file → Go
-- =========================================================

CREATE DATABASE IF NOT EXISTS heritage_trail
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE heritage_trail;

CREATE TABLE IF NOT EXISTS contact_messages (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(80)  NOT NULL,
  email       VARCHAR(150) NOT NULL,
  topic       ENUM('general', 'correction', 'suggestion') NOT NULL DEFAULT 'general',
  site_id     VARCHAR(40)  NULL COMMENT 'id of the related site in js/data.js, if any',
  subject     VARCHAR(150) NOT NULL,
  message     TEXT         NOT NULL,
  status      ENUM('new', 'handled') NOT NULL DEFAULT 'new',
  ip          VARCHAR(45)  NULL COMMENT 'used only for rate limiting',
  user_agent  VARCHAR(255) NULL,
  created_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  handled_at  TIMESTAMP    NULL DEFAULT NULL,
  INDEX idx_status_created (status, created_at),
  INDEX idx_ip_created (ip, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
