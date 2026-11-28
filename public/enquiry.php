<?php
/**
 * Learn Axis Institute — enquiry form handler for Hostinger (PHP) hosting.
 *
 * The website's enquiry form POSTs JSON here. This script validates the
 * data and emails it to the institute. It only reports success when PHP's
 * mail() accepts the message for delivery.
 *
 * SETUP (one-time):
 *   1. Set RECIPIENT_EMAIL to the inbox that should receive enquiries.
 *   2. Set FROM_EMAIL to an address on YOUR domain (e.g. no-reply@yourdomain.com).
 *      Create that mailbox in Hostinger hPanel → Emails, so messages are not
 *      flagged as spam.
 *   3. Optional: set ALLOWED_ORIGIN to your live site URL.
 */

const RECIPIENT_EMAIL = '[info@your-domain.com]';
const FROM_EMAIL      = '[no-reply@your-domain.com]';
const ALLOWED_ORIGIN  = '';          // e.g. 'https://www.yourdomain.com' ('' = same origin only)
const RATE_LIMIT_SECONDS = 30;       // minimum seconds between submissions per visitor

$COURSES = [
    'Paramedical Courses',
    'Hospital Administration',
    'Drug Technician',
    'Nursing Assistant + GDA',
    'Lab Technician',
    'Phlebotomy Technician',
    'HR Course',
];

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
if (ALLOWED_ORIGIN !== '') {
    header('Access-Control-Allow-Origin: ' . ALLOWED_ORIGIN);
    header('Access-Control-Allow-Headers: Content-Type');
    header('Access-Control-Allow-Methods: POST, OPTIONS');
}

function respond(int $code, bool $success, string $message): void {
    http_response_code($code);
    echo json_encode(['success' => $success, 'message' => $message]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') respond(204, true, '');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(405, false, 'Method not allowed.');

if (strpos(RECIPIENT_EMAIL, '[') !== false || strpos(FROM_EMAIL, '[') !== false) {
    respond(503, false, 'Online enquiries are not set up yet. Please contact us on WhatsApp in the meantime.');
}

// Simple per-IP rate limit using the system temp directory.
$ipKey = sys_get_temp_dir() . '/la_enq_' . md5($_SERVER['REMOTE_ADDR'] ?? 'unknown');
if (is_file($ipKey) && (time() - filemtime($ipKey)) < RATE_LIMIT_SECONDS) {
    respond(429, false, 'Please wait a moment before sending another enquiry.');
}

$raw  = file_get_contents('php://input', false, null, 0, 20000);
$data = json_decode($raw, true);
if (!is_array($data)) respond(400, false, 'Invalid request.');

// Honeypot: bots fill hidden fields.
if (!empty($data['company'])) respond(200, true, 'Thank you.');

$clean = function ($value, int $max) {
    $value = trim((string)($value ?? ''));
    $value = str_replace(["\r", "\0"], '', $value);
    return mb_substr(strip_tags($value), 0, $max);
};

$name    = $clean($data['fullName'] ?? '', 80);
$phone   = $clean($data['phone'] ?? '', 20);
$email   = $clean($data['email'] ?? '', 120);
$course  = $clean($data['course'] ?? '', 80);
$method  = $clean($data['contactMethod'] ?? '', 20);
$message = $clean($data['message'] ?? '', 1000);

$errors = [];
if (mb_strlen($name) < 2) $errors[] = 'name';
$digits = preg_replace('/\D/', '', $phone);
if (!preg_match('/^\+?[\d\s\-()]+$/', $phone) || strlen($digits) < 10 || strlen($digits) > 15) $errors[] = 'phone';
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'email';
if (!in_array($course, $COURSES, true)) $errors[] = 'course';
if (!in_array($method, ['WhatsApp', 'Phone Call'], true)) $method = 'WhatsApp';
if ($errors) respond(422, false, 'Please check the highlighted fields and try again.');

// Prevent header injection in the single-line fields.
foreach ([$name, $email, $course] as $field) {
    if (preg_match('/[\r\n]/', $field)) respond(400, false, 'Invalid request.');
}

$subject = 'New course enquiry: ' . $course . ' — ' . $name;
$body = "New enquiry from the Learn Axis Institute website\n"
      . "------------------------------------------------\n"
      . "Name:              $name\n"
      . "Phone:             $phone\n"
      . "Email:             " . ($email ?: '-') . "\n"
      . "Interested course: $course\n"
      . "Preferred contact: $method\n"
      . "Message:\n" . ($message ?: '-') . "\n\n"
      . "Submitted: " . date('Y-m-d H:i:s T') . "\n"
      . "IP: " . ($_SERVER['REMOTE_ADDR'] ?? 'unknown') . "\n";

$headers = [
    'From: Learn Axis Website <' . FROM_EMAIL . '>',
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . phpversion(),
];
if ($email !== '') $headers[] = 'Reply-To: ' . $name . ' <' . $email . '>';

$sent = mail(
    RECIPIENT_EMAIL,
    '=?UTF-8?B?' . base64_encode($subject) . '?=',
    $body,
    implode("\r\n", $headers)
);

if (!$sent) respond(500, false, 'Your enquiry could not be sent right now. Please try again or contact us on WhatsApp.');

@touch($ipKey);
respond(200, true, 'Enquiry received.');
