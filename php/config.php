<?php
/* =========================================================
   Heritage Trail — server settings
   The defaults match a fresh XAMPP install.
   ========================================================= */

// Database (XAMPP default: user "root", empty password)
const DB_HOST = '127.0.0.1';
const DB_PORT = 3306;
const DB_NAME = 'heritage_trail';
const DB_USER = 'root';
const DB_PASS = '';

// Admin inbox login — php/admin/
// Default password is "heritage2026". CHANGE IT before showing the site to anyone:
//   php php/make-password.php "your new password"
// then paste the printed hash below.
const ADMIN_USER = 'admin';
const ADMIN_PASS_HASH = '$2y$10$xIvjiIvDgMipAQ30UGZPmeYhCQW28HeLlYopI6dssFLByRXy3Sv1y';

// Anti-spam: maximum messages one visitor (IP address) can send per hour
const RATE_LIMIT_PER_HOUR = 5;
