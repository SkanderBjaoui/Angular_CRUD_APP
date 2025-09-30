<?php
// Simple PDO database connection for XAMPP (MySQL)

declare(strict_types=1);

class Database {
    private string $host = 'localhost';
    private string $db   = 'sea_robots_db';
    private string $user = 'root';
    private string $pass = '';
    private string $charset = 'utf8mb4';

    public function getConnection(): PDO {
        $dsn = "mysql:host={$this->host};dbname={$this->db};charset={$this->charset}";
        $options = [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ];
        return new PDO($dsn, $this->user, $this->pass, $options);
    }
}

function db(): PDO {
    static $pdo = null;
    if ($pdo === null) {
        $pdo = (new Database())->getConnection();
    }
    return $pdo;
}


