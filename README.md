# Heritage Trail — ঐতিহ্যের পথে

A guide to 14 historic places in Bangladesh, from the ancient fort-city of Wari-Bateshwar to the National Martyrs' Memorial. Every fact is summarised from a cited source.

## Run it
**Quick look (no contact form):** open `index.html` in a browser. Every page works except sending messages.

**Full site with the PHP/MySQL contact form (XAMPP):**
1. Copy the `heritage-trail` folder into `C:\xampp\htdocs\`.
2. Open the XAMPP Control Panel and start **Apache** and **MySQL**.
3. Go to `http://localhost/phpmyadmin` → **Import** → choose `database.sql` → **Go**. This creates the `heritage_trail` database and its `contact_messages` table.
4. Open `http://localhost/heritage-trail/`. Messages sent from the Contact page are saved in the database.
5. Read them in the admin inbox at `http://localhost/heritage-trail/php/admin/`. Username `admin`, password `heritage2026`.
6. **Change the admin password** before showing the site to anyone:
   `C:\xampp\php\php.exe php\make-password.php "your new password"` (run from the project folder), then paste the printed hash into `ADMIN_PASS_HASH` in `php/config.php`.

If your MySQL user or password isn't XAMPP's default (`root`, no password), edit `php/config.php`.

## Pages
| Page | What it does |
|---|---|
| `index.html` | Home: monument frieze, stats, World Heritage pair, eras, ready-made trails |
| `explore.html` | Search (English or Bangla) and filter by era, type, division, UNESCO |
| `site.html#<id>` | One site: story, key facts, "look out for", sources, older/newer links |
| `timeline.html` | All sites in date order, grouped into six eras |
| `map.html` | SVG map of Bangladesh: era filter, pin details, Old Dhaka close-up, trail route |
| `trail.html` | Saved places (kept in the browser): reorder, sort by age, copy, clear |
| `about.html` | How facts are sourced, plus every source in one list |
| `contact.html` | Contact form: general message, correction to a site, or suggest a place |
| `php/admin/` | Password-protected inbox: read, filter, mark handled, reply, delete |

## Structure
```
css/style.css   one stylesheet for every page (light + dark mode)
js/data.js      ERAS, SITES, TRAILS: all content, coordinates and sources live here
js/data-bn.js   বাংলা translations of every site, era and trail (same facts as data.js)
js/i18n.js      interface text in English + বাংলা, language switch, Bangla numerals
js/map-data.js  Bangladesh outline (Natural Earth 1:10m, public domain), generated
js/app.js       shared header/footer, illustrations, cards, page logic
images/sites/   real photos of the 14 sites (Wikimedia Commons, free licences; credits in js/data.js)
database.sql    MySQL/MariaDB schema: contact_messages table
php/config.php  database login, admin username + password hash, rate limit
php/db.php      PDO connection and shared helpers
php/contact.php receives the form: validates, rate-limits, saves with prepared statements
php/admin/      the admin inbox (one file: index.php)
docs/           project report (Word)
```

## Bangla / English
Every page has a **বাংলা / English** switch in the header. The choice is remembered in the browser; first-time visitors whose browser is set to Bangla get Bangla automatically.
- Interface text lives in `js/i18n.js` as `[English, Bangla]` pairs. Static HTML points at those keys with `data-i18n` attributes, so English still shows if JavaScript is off.
- Site content is translated in `js/data-bn.js`. In Bangla mode it replaces the English text when the page loads, so every page, card, map label and timeline entry switches together.
- Numbers use Bangla digits (১৬৭৮) in Bangla mode. Source links stay in English, labelled "(ইংরেজিতে)".
- The contact form's error messages come back in Bangla from the server too (`php/contact.php`). The admin inbox stays in English.

## Adding a site
Add an object to `SITES` in `js/data.js` with the same fields as the others (`id`, `name`, `bn`, `era`, `sortYear`, `type`, `division`, `lat`, `lon`, `place`, `built`, `builder`, `summary`, `story`, `facts`, `look`, `sources`). It appears on every page automatically. Add its Bangla translation to `js/data-bn.js` under the same `id`; until you do, Bangla mode shows the English text for that site.

## Data sources
Banglapedia, UNESCO World Heritage Centre, Archnet, Britannica, Wikipedia, The Daily Star, Prothom Alo, Dhaka Tribune and Ancient Asia. The full list is on the About page.

## Photos
Each site's photo comes from Wikimedia Commons under a free licence (CC BY, CC BY-SA, CC0 or public domain). The photographer, licence and source page are stored in each site's `credit` field in `js/data.js`, shown under the photo on the site page, and listed on the About page. Keep the credits if you reuse the photos.

## Backend security (worth mentioning in your report)
- **SQL injection:** every query uses PDO prepared statements; nothing from the user is joined into SQL.
- **XSS:** all stored text is escaped with `htmlspecialchars` before it is shown in the admin inbox.
- **CSRF:** every admin action (mark handled, delete, sign out) needs a per-session token; requests without it are rejected with HTTP 400.
- **Passwords:** the admin password is stored only as a bcrypt hash (`password_hash` / `password_verify`); the session ID is regenerated on login, and after 5 failed attempts logins pause for a minute.
- **Spam:** a hidden honeypot field catches bots, and each IP address can send at most 5 messages an hour (`RATE_LIMIT_PER_HOUR`).
- **Validation:** checked in the browser for quick feedback, and again on the server, which is the check that counts.
- `php/.htaccess` stops Apache from serving `config.php`, `db.php` and `make-password.php` directly.
- Tested on PHP 8.3 with MariaDB 10.11. XAMPP 8.2 ships PHP 8.2 and MariaDB 10.4, both supported.

## Author
Subrata — Department of Computer Science & Engineering, East West University, Dhaka.
