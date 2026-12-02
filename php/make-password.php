<?php
/* Prints a password hash for ADMIN_PASS_HASH in config.php.
   Usage (from the project folder):  php php/make-password.php "your new password"
   XAMPP on Windows:                C:\xampp\php\php.exe php\make-password.php "your new password" */
if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}
if (($argv[1] ?? '') === '' || strlen($argv[1]) < 8) {
    fwrite(STDERR, "Give a password of at least 8 characters, e.g.\n  php php/make-password.php \"my secret phrase\"\n");
    exit(1);
}
echo password_hash($argv[1], PASSWORD_DEFAULT), PHP_EOL;
