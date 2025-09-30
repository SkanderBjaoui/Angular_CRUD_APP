<?php
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../utils/cors.php';
require_once __DIR__ . '/../../utils/response.php';

$stmt = db()->query('SELECT id, name, description, full_description, price, category, image_url, rating, reviews, features FROM bots WHERE is_active = 1 ORDER BY id DESC');
$bots = $stmt->fetchAll();

foreach ($bots as &$bot) {
    if (isset($bot['features']) && is_string($bot['features'])) {
        $decoded = json_decode($bot['features'], true);
        if (json_last_error() === JSON_ERROR_NONE) {
            $bot['features'] = $decoded;
        }
    }
}

json_response(['bots' => $bots]);


