<?php
declare(strict_types=1);

function json_response($data, int $code = 200): void {
    http_response_code($code);
    header('Content-Type: application/json');
    echo json_encode($data);
    exit;
}

function error_response(string $message, int $code = 400): void {
    json_response(['error' => $message], $code);
}


