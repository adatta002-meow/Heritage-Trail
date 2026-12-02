<?php
/* =========================================================
   Contact form handler — receives POST from contact.html.
   Answers JSON when the page sends it with fetch(), or a
   plain HTML page when JavaScript is off.
   ========================================================= */
declare(strict_types=1);

require_once __DIR__ . '/db.php';

$wantsJson = str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json');
$bn = ($_POST['lang'] ?? '') === 'bn';

/** Message in the visitor's language (English / বাংলা). */
function msg(string $key): string
{
    global $bn;
    static $text = [
        'post'     => ['Send the form from the contact page.', 'যোগাযোগ পাতার ফর্ম থেকে বার্তা পাঠান।'],
        'name'     => ['Enter your name (2–80 characters).', 'আপনার নাম লিখুন (২–৮০ অক্ষর)।'],
        'email'    => ['Enter a valid email address.', 'সঠিক ইমেইল ঠিকানা লিখুন।'],
        'topic'    => ['Choose what your message is about.', 'আপনার বার্তা কী বিষয়ে, তা বেছে নিন।'],
        'site'     => ['Choose a site from the list.', 'তালিকা থেকে একটি স্থান বেছে নিন।'],
        'siteReq'  => ['Choose the site your correction is about.', 'কোন স্থানের তথ্য সংশোধন করতে চান, তা বেছে নিন।'],
        'subject'  => ['Enter a subject (3–150 characters).', 'একটি বিষয় লিখুন (৩–১৫০ অক্ষর)।'],
        'message'  => ['Write a message of 10–3,000 characters.', '১০ থেকে ৩,০০০ অক্ষরের মধ্যে বার্তা লিখুন।'],
        'fix'      => ['Please fix the highlighted fields.', 'চিহ্নিত ঘরগুলো ঠিক করুন।'],
        'rate'     => ['You have sent several messages in the last hour. Please try again later.', 'গত এক ঘণ্টায় আপনি কয়েকটি বার্তা পাঠিয়েছেন। কিছুক্ষণ পরে আবার চেষ্টা করুন।'],
        'db'       => ['The message could not be saved. If you run this site, check that MySQL is running and database.sql has been imported.', 'বার্তাটি সংরক্ষণ করা যায়নি। আপনি সাইটটি চালালে দেখুন MySQL চালু আছে কি না এবং database.sql ইমপোর্ট করা হয়েছে কি না।'],
    ];
    return $text[$key][$bn ? 1 : 0];
}

function respond(int $code, array $data, bool $json): never
{
    http_response_code($code);
    if ($json) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($data, JSON_UNESCAPED_UNICODE);
        exit;
    }
    header('Content-Type: text/html; charset=utf-8');
    $ok = $data['ok'] ?? false;
    $title = $ok ? 'Message received' : 'Message not sent';
    $body = $ok
        ? '<p>Thank you — your message is saved as reference <b>#' . (int) $data['id'] . '</b>.</p>'
        : '<p>' . h($data['error'] ?? 'Please check the form.') . '</p>' .
          (!empty($data['errors']) ? '<ul><li>' . implode('</li><li>', array_map('h', $data['errors'])) . '</li></ul>' : '');
    echo "<!DOCTYPE html><html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">
      <title>$title | Heritage Trail</title><link rel=\"stylesheet\" href=\"../css/style.css\"></head>
      <body><main class=\"band\"><div class=\"wrap prose\"><h1>$title</h1>$body<p><a class=\"btn\" href=\"../contact.html\">Back to the contact page</a></p></div></main></body></html>";
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => msg('post')], $wantsJson);
}

// Honeypot: real visitors never see or fill the "website" field; bots usually do.
if (trim($_POST['website'] ?? '') !== '') {
    respond(200, ['ok' => true, 'id' => 0], $wantsJson);
}

$name    = trim((string) ($_POST['name'] ?? ''));
$email   = trim((string) ($_POST['email'] ?? ''));
$topic   = (string) ($_POST['topic'] ?? 'general');
$siteId  = trim((string) ($_POST['site_id'] ?? ''));
$subject = trim((string) ($_POST['subject'] ?? ''));
$message = trim((string) ($_POST['message'] ?? ''));

$errors = [];
$len = fn(string $s) => mb_strlen($s, 'UTF-8');

if ($len($name) < 2 || $len($name) > 80)            $errors['name'] = msg('name');
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || $len($email) > 150) $errors['email'] = msg('email');
if (!array_key_exists($topic, TOPICS))              $errors['topic'] = msg('topic');
if ($siteId !== '' && !array_key_exists($siteId, site_names())) $errors['site_id'] = msg('site');
if ($topic === 'correction' && $siteId === '')      $errors['site_id'] = msg('siteReq');
if ($len($subject) < 3 || $len($subject) > 150)     $errors['subject'] = msg('subject');
if ($len($message) < 10 || $len($message) > 3000)   $errors['message'] = msg('message');

if ($errors) {
    respond(422, ['ok' => false, 'error' => msg('fix'), 'errors' => $errors], $wantsJson);
}

$ip = substr((string) ($_SERVER['REMOTE_ADDR'] ?? ''), 0, 45);
$ua = substr((string) ($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 255);

try {
    $recent = db()->prepare('SELECT COUNT(*) FROM contact_messages WHERE ip = ? AND created_at > NOW() - INTERVAL 1 HOUR');
    $recent->execute([$ip]);
    if ((int) $recent->fetchColumn() >= RATE_LIMIT_PER_HOUR) {
        respond(429, ['ok' => false, 'error' => msg('rate')], $wantsJson);
    }

    $stmt = db()->prepare(
        'INSERT INTO contact_messages (name, email, topic, site_id, subject, message, ip, user_agent)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    );
    $stmt->execute([$name, $email, $topic, $siteId === '' ? null : $siteId, $subject, $message, $ip, $ua]);
    respond(201, ['ok' => true, 'id' => (int) db()->lastInsertId()], $wantsJson);
} catch (PDOException $e) {
    error_log('Heritage Trail contact form: ' . $e->getMessage());
    respond(500, ['ok' => false, 'error' => msg('db')], $wantsJson);
}
