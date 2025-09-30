<?php
require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../utils/cors.php';
require_once __DIR__ . '/../../utils/response.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    error_response('Method not allowed', 405);
}

$input = json_decode(file_get_contents('php://input'), true) ?? [];

$userId = (int)($input['user_id'] ?? 0);
$items = $input['items'] ?? [];
$currency = $input['currency'] ?? 'USD';
$paymentMethod = $input['payment_method'] ?? 'bank-transfer';
$billingInfo = $input['billing_info'] ?? [];

if ($userId <= 0 || empty($items)) {
    error_response('Missing user or items', 422);
}

$total = 0;
foreach ($items as $it) {
    $total += ((float)$it['price'] ?? 0) * ((int)$it['quantity'] ?? 1);
}

$orderNumber = 'ORD-' . date('Y') . '-' . strtoupper(bin2hex(random_bytes(3)));

$pdo = db();
$pdo->beginTransaction();
try {
    $stmt = $pdo->prepare('INSERT INTO orders (order_number, user_id, total_amount, currency, payment_method, billing_info) VALUES (?, ?, ?, ?, ?, ?)');
    $stmt->execute([$orderNumber, $userId, $total, $currency, $paymentMethod, json_encode($billingInfo)]);
    $orderId = (int)$pdo->lastInsertId();

    $itemStmt = $pdo->prepare('INSERT INTO order_items (order_id, bot_id, quantity, price) VALUES (?, ?, ?, ?)');
    foreach ($items as $it) {
        $itemStmt->execute([$orderId, (int)$it['bot_id'], (int)$it['quantity'], (float)$it['price']]);
    }
    $pdo->commit();
} catch (Throwable $e) {
    $pdo->rollBack();
    error_response('Failed to create order', 500);
}

json_response(['order_id' => $orderId, 'order_number' => $orderNumber]);


