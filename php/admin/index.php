<?php
/* =========================================================
   Heritage Trail — admin inbox for contact messages
   Open http://localhost/heritage-trail/php/admin/
   ========================================================= */
declare(strict_types=1);

require_once __DIR__ . '/../db.php';

session_set_cookie_params(['httponly' => true, 'samesite' => 'Lax']);
session_start();
if (empty($_SESSION['csrf'])) {
    $_SESSION['csrf'] = bin2hex(random_bytes(16));
}
$csrf = $_SESSION['csrf'];
$csrfOk = fn(): bool => hash_equals($csrf, (string) ($_POST['csrf'] ?? ''));
$isPost = $_SERVER['REQUEST_METHOD'] === 'POST';
$action = (string) ($_POST['action'] ?? '');
$defaultPassword = password_verify('heritage2026', ADMIN_PASS_HASH);

function page(string $title, string $body): never
{
    header('Content-Type: text/html; charset=utf-8');
    header('X-Frame-Options: DENY');
    echo '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
      <meta name="robots" content="noindex"><title>' . h($title) . ' | Heritage Trail admin</title>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@650;750&family=Hind+Siliguri:wght@400;500;600&display=swap">
      <link rel="stylesheet" href="../../css/style.css">
      <style>
        .admin-top{background:#1f1712;color:#fff}.admin-top .wrap{display:flex;align-items:center;gap:16px;min-height:60px}
        .admin-top a,.admin-top button{color:#f0e4d8}.admin-top .brand{color:#fff;margin-right:auto}
        .inbox{width:100%;border-collapse:collapse;font-size:15px}.inbox th,.inbox td{text-align:left;padding:12px 10px;border-bottom:1px solid var(--line);vertical-align:top}
        .inbox th{font-size:13px;color:var(--muted);font-weight:600}.inbox tr.new td{font-weight:600}.inbox td a{color:var(--ink)}
        .pill{display:inline-block;padding:2px 10px;border-radius:99px;font-size:12.5px;font-weight:600;background:var(--bg2);white-space:nowrap}
        .pill.new{background:var(--brick);color:#fff}.pill.correction{background:#fde7c8;color:#6a3d00}.pill.suggestion{background:#d9ecff;color:#0d3a73}
        .msg{white-space:pre-wrap;font-size:17px;max-width:70ch;background:var(--bg2);padding:20px;border-radius:12px}
        .notice{padding:14px 18px;border-radius:12px;background:#fff3cd;color:#5a4400;margin:0 0 20px}.notice.err{background:#fde2dd;color:#7d1d0c}
        main.wrap.band{padding-left:max(4vw,16px);padding-right:max(4vw,16px)}.tabs a{text-decoration:none}.tabs{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 18px}.inline{display:inline}
        .login{max-width:380px;margin:60px auto}.login label{display:block;margin:0 0 14px;font-weight:600}.login input{width:100%;min-height:48px;padding:0 14px;border:1px solid var(--line);border-radius:12px;font:16px "Hind Siliguri",sans-serif;background:var(--card);color:var(--ink);margin-top:6px}
      </style></head><body>' . $body . '</body></html>';
    exit;
}

/* ---------- log out ---------- */
if ($isPost && $action === 'logout' && $csrfOk()) {
    $_SESSION = [];
    session_destroy();
    header('Location: index.php');
    exit;
}

/* ---------- log in ---------- */
if (empty($_SESSION['admin'])) {
    $error = '';
    if ($isPost && $action === 'login') {
        $tries = (int) ($_SESSION['tries'] ?? 0);
        if ($tries >= 5 && time() - (int) ($_SESSION['last_try'] ?? 0) < 60) {
            $error = 'Too many attempts. Wait a minute, then try again.';
        } elseif ($csrfOk() && hash_equals(ADMIN_USER, (string) ($_POST['user'] ?? '')) && password_verify((string) ($_POST['pass'] ?? ''), ADMIN_PASS_HASH)) {
            session_regenerate_id(true);
            $_SESSION['admin'] = true;
            $_SESSION['tries'] = 0;
            header('Location: index.php');
            exit;
        } else {
            $_SESSION['tries'] = $tries + 1;
            $_SESSION['last_try'] = time();
            $error = 'Wrong username or password.';
        }
    }
    page('Sign in', '<main class="wrap"><form class="login" method="post">
        <h1 style="font-size:34px;margin-bottom:6px">Admin inbox</h1><p class="muted">Heritage Trail contact messages</p>
        ' . ($error ? '<p class="notice err" role="alert">' . h($error) . '</p>' : '') . '
        <input type="hidden" name="action" value="login"><input type="hidden" name="csrf" value="' . h($csrf) . '">
        <label>Username<input name="user" autocomplete="username" required></label>
        <label>Password<input name="pass" type="password" autocomplete="current-password" required></label>
        <button class="btn" type="submit" style="width:100%;justify-content:center">Sign in</button>
        <p style="margin-top:18px"><a href="../../index.html">← Back to the website</a></p></form></main>');
}

/* ---------- actions (signed in) ---------- */
if ($isPost) {
    if (!$csrfOk()) {
        http_response_code(400);
        page('Expired', '<main class="wrap band"><p class="notice err">This form has expired. <a href="index.php">Reload the inbox</a> and try again.</p></main>');
    }
    $id = (int) ($_POST['id'] ?? 0);
    try {
        if ($action === 'status') {
            $status = ($_POST['status'] ?? '') === 'handled' ? 'handled' : 'new';
            db()->prepare('UPDATE contact_messages SET status = ?, handled_at = IF(? = "handled", NOW(), NULL) WHERE id = ?')
                ->execute([$status, $status, $id]);
            header('Location: index.php?id=' . $id . '&done=' . $status);
            exit;
        }
        if ($action === 'delete') {
            db()->prepare('DELETE FROM contact_messages WHERE id = ?')->execute([$id]);
            header('Location: index.php?done=deleted');
            exit;
        }
    } catch (PDOException $e) {
        error_log('Heritage Trail admin: ' . $e->getMessage());
    }
    header('Location: index.php');
    exit;
}

/* ---------- views ---------- */
$top = '<header class="admin-top"><div class="wrap"><a class="brand" href="index.php">Heritage Trail · Inbox</a>
  <a href="../../index.html">View site</a>
  <form class="inline" method="post"><input type="hidden" name="action" value="logout"><input type="hidden" name="csrf" value="' . h($csrf) . '">
  <button class="btn small ghost" type="submit" style="color:#fff;border-color:#5a4a40">Sign out</button></form></div></header>';
$warn = $defaultPassword ? '<p class="notice">You are using the default password. Change it: run <code>php php/make-password.php "new password"</code> and paste the hash into <code>php/config.php</code>.</p>' : '';
$sites = site_names();
$done = ['handled' => 'Marked as handled.', 'new' => 'Marked as new.', 'deleted' => 'Message deleted.'][$_GET['done'] ?? ''] ?? '';
$doneHtml = $done ? '<p class="notice" role="status" style="background:#dff3e4;color:#14522d">' . h($done) . '</p>' : '';

try {
    /* single message */
    if (isset($_GET['id'])) {
        $stmt = db()->prepare('SELECT * FROM contact_messages WHERE id = ?');
        $stmt->execute([(int) $_GET['id']]);
        $m = $stmt->fetch();
        if (!$m) {
            page('Not found', $top . '<main class="wrap band"><p class="notice err">That message no longer exists.</p><a class="btn ghost" href="index.php">← Inbox</a></main>');
        }
        $site = $m['site_id'] ? ($sites[$m['site_id']] ?? $m['site_id']) : '';
        $next = $m['status'] === 'new' ? 'handled' : 'new';
        page('Message #' . $m['id'], $top . '<main class="wrap band">' . $warn . $doneHtml . '
          <p><a href="index.php">← Inbox</a></p>
          <h1 style="font-size:32px;margin:10px 0">' . h($m['subject']) . '</h1>
          <p><span class="pill ' . h($m['status']) . '">' . h(ucfirst($m['status'])) . '</span> <span class="pill ' . h($m['topic']) . '">' . h(TOPICS[$m['topic']] ?? $m['topic']) . '</span>
          ' . ($site ? ' about <a href="../../site.html#' . h($m['site_id']) . '" target="_blank">' . h($site) . '</a>' : '') . '</p>
          <dl class="kv" style="margin:18px 0"><dt>From</dt><dd>' . h($m['name']) . ' &lt;<a href="mailto:' . h($m['email']) . '">' . h($m['email']) . '</a>&gt;</dd>
          <dt>Received</dt><dd>' . h($m['created_at']) . '</dd><dt>Reference</dt><dd>#' . (int) $m['id'] . '</dd></dl>
          <div class="msg">' . h($m['message']) . '</div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:22px">
            <form method="post"><input type="hidden" name="csrf" value="' . h($csrf) . '"><input type="hidden" name="action" value="status"><input type="hidden" name="id" value="' . (int) $m['id'] . '"><input type="hidden" name="status" value="' . $next . '">
              <button class="btn" type="submit">' . ($next === 'handled' ? '✓ Mark as handled' : 'Mark as new') . '</button></form>
            <a class="btn ghost" href="mailto:' . h($m['email']) . '?subject=' . rawurlencode('Re: ' . $m['subject']) . '">Reply by email</a>
            <form method="post" onsubmit="return confirm(\'Delete this message for good?\')"><input type="hidden" name="csrf" value="' . h($csrf) . '"><input type="hidden" name="action" value="delete"><input type="hidden" name="id" value="' . (int) $m['id'] . '">
              <button class="btn ghost" type="submit">Delete</button></form>
          </div></main>');
    }

    /* list */
    $status = in_array($_GET['status'] ?? '', ['new', 'handled'], true) ? $_GET['status'] : 'all';
    $topic = array_key_exists($_GET['topic'] ?? '', TOPICS) ? $_GET['topic'] : 'all';
    $where = [];
    $args = [];
    if ($status !== 'all') { $where[] = 'status = ?'; $args[] = $status; }
    if ($topic !== 'all') { $where[] = 'topic = ?'; $args[] = $topic; }
    $sql = 'SELECT id, name, email, topic, site_id, subject, status, created_at FROM contact_messages'
         . ($where ? ' WHERE ' . implode(' AND ', $where) : '') . ' ORDER BY created_at DESC, id DESC LIMIT 200';
    $stmt = db()->prepare($sql);
    $stmt->execute($args);
    $rows = $stmt->fetchAll();
    $counts = ['all' => 0, 'new' => 0, 'handled' => 0];
    foreach (db()->query('SELECT status, COUNT(*) AS n FROM contact_messages GROUP BY status') as $c) {
        $counts[$c['status']] = (int) $c['n'];
        $counts['all'] += (int) $c['n'];
    }
    $tab = function (string $key, string $label) use ($status, $topic, $counts): string {
        $q = http_build_query(array_filter(['status' => $key === 'all' ? null : $key, 'topic' => $topic === 'all' ? null : $topic]));
        return '<a class="chip" href="index.php' . ($q ? '?' . $q : '') . '" aria-pressed="' . ($status === $key ? 'true' : 'false') . '">' . h($label) . ' (' . $counts[$key] . ')</a>';
    };
    $topicOpts = '<option value="all">All topics</option>';
    foreach (TOPICS as $k => $v) {
        $topicOpts .= '<option value="' . h($k) . '"' . ($topic === $k ? ' selected' : '') . '>' . h($v) . '</option>';
    }
    $table = $rows ? '<div class="scroll"><table class="inbox"><thead><tr><th>Received</th><th>From</th><th>Subject</th><th>Topic</th><th>Status</th></tr></thead><tbody>' .
        implode('', array_map(fn($r) => '<tr class="' . h($r['status']) . '">
          <td style="white-space:nowrap">' . h(date('j M Y, H:i', strtotime($r['created_at']))) . '</td>
          <td>' . h($r['name']) . '<br><span class="muted" style="font-weight:400;font-size:13px">' . h($r['email']) . '</span></td>
          <td><a href="index.php?id=' . (int) $r['id'] . '">' . h($r['subject']) . '</a>' . ($r['site_id'] ? '<br><span class="muted" style="font-weight:400;font-size:13px">' . h($sites[$r['site_id']] ?? $r['site_id']) . '</span>' : '') . '</td>
          <td><span class="pill ' . h($r['topic']) . '">' . h(TOPICS[$r['topic']] ?? $r['topic']) . '</span></td>
          <td><span class="pill ' . h($r['status']) . '">' . h(ucfirst($r['status'])) . '</span></td></tr>', $rows)) . '</tbody></table></div>'
        : '<div class="empty"><h3>No messages here</h3><p>Messages sent from the contact page will appear in this list.</p></div>';

    page('Inbox', $top . '<main class="wrap band">' . $warn . $doneHtml . '
      <h1 style="font-size:36px;margin-bottom:18px">Contact messages</h1>
      <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center;margin-bottom:8px">
        <div class="tabs">' . $tab('all', 'All') . $tab('new', 'New') . $tab('handled', 'Handled') . '</div>
        <form method="get">' . ($status !== 'all' ? '<input type="hidden" name="status" value="' . h($status) . '">' : '') . '
          <select name="topic" onchange="this.form.submit()" aria-label="Filter by topic" style="min-width:220px">' . $topicOpts . '</select><noscript><button class="btn small">Filter</button></noscript></form>
      </div>' . $table . '</main>');
} catch (PDOException $e) {
    error_log('Heritage Trail admin: ' . $e->getMessage());
    page('Database error', $top . '<main class="wrap band"><div class="notice err"><b>Cannot reach the database.</b><br>
      Check that MySQL is running in the XAMPP Control Panel, that <code>database.sql</code> has been imported in phpMyAdmin,
      and that the settings in <code>php/config.php</code> are right.</div></main>');
}
