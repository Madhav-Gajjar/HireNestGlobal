<?php
header("Content-Type: application/json");

// ✅ FIXED PATH
require_once __DIR__ . "/../config/config.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Invalid request"]);
    exit;
}

/* =====================
   Honeypot Check
   ===================== */
if (isset($_POST["company"]) && $_POST["company"] !== "") {
    // Bot detected – silent success
    echo json_encode(["status" => "success"]);
    exit;
}

/* =====================
   Collect & Sanitize
   ===================== */
$name        = trim($_POST["name"] ?? "");
$email       = trim($_POST["email"] ?? "");
$contact     = trim($_POST["contact_no"] ?? "");
$linkedin    = trim($_POST["linkedin"] ?? "");
$description = trim($_POST["description"] ?? "");
$ipAddress   = $_SERVER["REMOTE_ADDR"] ?? null;

/* =====================
   Validation
   ===================== */
$errors = [];

if (strlen($name) < 2) $errors[] = "Invalid name";
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = "Invalid email";
if (strlen($contact) < 8) $errors[] = "Invalid contact number";
if (empty($linkedin)) $errors[] = "LinkedIn profile required";
if (strlen($description) < 10) $errors[] = "Message too short";

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "Validation failed",
        "errors" => $errors
    ]);
    exit;
}

/* =====================
   Insert into Database
   ===================== */
$stmt = $conn->prepare("
    INSERT INTO contact_queries
    (name, email, contact_no, linkedin, description, ip_address)
    VALUES (?, ?, ?, ?, ?, ?)
");

if (!$stmt) {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "DB prepare failed",
        "debug" => $conn->error
    ]);
    exit;
}

$stmt->bind_param(
    "ssssss",
    $name,
    $email,
    $contact,
    $linkedin,
    $description,
    $ipAddress
);

if (!$stmt->execute()) {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "Database insert failed",
        "debug" => $stmt->error
    ]);
    exit;
}

echo json_encode([
    "status" => "success",
    "message" => "Data saved successfully"
]);

$stmt->close();
$conn->close();
