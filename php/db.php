<?php
/* Shared helpers: database connection, escaping, list of site ids. */
declare(strict_types=1);

require_once __DIR__ . '/config.php';

/** One PDO connection per request. Throws PDOException if the database is unreachable. */
function db(): PDO
{
    static $pdo = null;
    if ($pdo === null) {
        $dsn = sprintf('mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4', DB_HOST, DB_PORT, DB_NAME);
        $pdo = new PDO($dsn, DB_USER, DB_PASS, [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]);
    }
    return $pdo;
}

/** Escape text for HTML output. */
function h(?string $s): string
{
    return htmlspecialchars((string) $s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/**
 * Site ids and names, read from js/data.js so the list is never out of sync
 * with the website. Returns ['lalbagh-fort' => 'Lalbagh Fort', ...].
 */
function site_names(): array
{
    static $names = null;
    if ($names === null) {
        $names = [];
        $js = @file_get_contents(__DIR__ . '/../js/data.js') ?: '';
        // Only SITES entries have a Bangla name (bn:), which keeps trails out.
        preg_match_all('/id: "([a-z0-9-]+)", name: "([^"]+)"(?:, short: "[^"]*")?, bn:/', $js, $m, PREG_SET_ORDER);
        foreach ($m as [, $id, $name]) {
            $names[$id] = $name;
        }
    }
    return $names;
}

const TOPICS = [
    'general'    => 'General message',
    'correction' => 'Correction to a site',
    'suggestion' => 'Suggest a new place',
];
