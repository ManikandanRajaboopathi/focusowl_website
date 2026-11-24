# Integration Setup — MongoDB Atlas + Zoho Mail (Phase 5.1: Live Config)

Step-by-step setup for the production integrations of the Focus Owl Tech
lead-capture system. **Required before Phase 5.1 goes live; Phase 5.0 works
without credentials (requests return honest 503/skipped statuses).**

All paths are workspace-relative (`focus-owl-tech/…`). No credentials are
committed to the repository.

## 1. MongoDB Atlas (Contact enquiries + Day2Do early-access leads)

### Create the cluster

1. Open [MongoDB Atlas](https://cloud.mongodb.com/) → create an account if needed.
2. Click **"New Deployment"** → **"Create Free Tier Cluster"** (or a shared/standalone
   cluster sized for production — see "Security limitations").
3. Choose the cluster name (e.g. `focus-owl-tech`).
4. Finish creation (free clusters take a few minutes).

### Connect

1. On the cluster page, click **"Connect"** → **"Connect your application"**.
2. Copy the connection string — it looks like:
   ```
   mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority
   ```
   The `<password>` must be URL-encoded (special characters as `%XX`).

### Create a dedicated database user (least privilege)

1. Atlas → **Database Access** → **Add new user**.
2. Set `Database User & Password` (this is the `<username>`/`<password>` above).
3. Roles (recommended):
   - `readWrite` on the application database (create/read/write leads; no admin).
   - `clusterMonitor` (optional — only if you want `currentOp`-based monitoring).
4. Save.

### Network access configuration

1. Atlas → **Network Access** → **IP Access List**.
2. Add the IPs of your production environments. **For local dev**, add your home/office
   IP (fixed or via your router) or use a proxy (e.g. ngrok, Vercel).
3. Alternatively use a **proxy service (VPC peering)** if the app runs in a VPC.

### Environment variable setup

- Add to `focus-owl-tech/.env.local` (never commit; `.gitignore` covers `.env*` except `.env.example`):
  ```
  MONGODB_URI=<connection string from Atlas>
  MONGODB_URI_DEV=<optional: local dev override, e.g. mongodb://localhost:27017/focus-owl-tech>
  ```
- In production (Vercel, etc.), set `MONGODB_URI` as an environment variable in the platform UI.
- `CONTACT_TO_EMAIL` — default is `sales@focusowl.tech` (from `src/lib/site.ts`).

### Model migration note (Enquiry, Phase 5.0 refinement)

The `Enquiry` model intentionally has **no unique constraint on `email`**
(customers may submit multiple enquiries). The **sparse unique index on
`idempotencyKey`** is created automatically by Mongoose (`enquirySchema.index`).
For existing databases, the same index must exist; if upgrading from an older
schema, verify/ensure:

```js
db.Enquiry.createIndex({ idempotencyKey: 1 }, { unique: true, sparse: true });
```

## 2. Zoho Mail (Business email notifications)

### Domain verification (DNS)

1. Zoho Mail → **Domains → Add new domain** (e.g. `focusowl.tech`).
2. Verify **ownership** — follow Zoho's instructions (usually adding a TXT record).
3. Add the **MX records** provided by Zoho (Point to `smtpzc.net` and `smtpza.net`
   per your Zoho region; paste the priority and mail servers from the Zoho Admin Console).

### Email authentication (anti-spoofing)

- **SPF:** add a TXT record on the domain root
  (`v=spf1 include:spf.zoho.com ~all` — adapt per Zoho documentation).
- **DKIM:** enable DKIM in Zoho and copy the generated selector + CNAME records to DNS.
- **DMARC:** add TXT record
  `v=DMARC1; p=none; rua=mailto:postmaster@focusowl.tech` (start with `p=none`,
  move to `p=reject` after monitoring).
- Verify all three at Zoho's "DNS configuration" checklist (it shows ✓/✗).

### SMTP / supported API

The notification service (`focus-owl-tech/src/lib/email.ts`) uses **SMTP**:

- Host: `smtp.zoho.com` (default; configurable via `ZOHO_SMTP_HOST`).
- Port: 465 (implicit TLS, default; the code has a 10s operation timeout).
- Authentication: the account's **App Password** (Zoho allows app passwords when 2FA is enabled).

Environment variables (in `focus-owl-tech/.env.local`):

```
ZOHO_MAIL_USER=<zoho account email address>
ZOHO_APP_PASSWORD=<generated app password>
```

> Note: "Do not assume that the selected Zoho plan supports a particular
> integration method" — this setup uses SMTP via App Password, which is broadly
> supported; if your Zoho plan restricts app passwords or SMTP, adjust the
> recipient in `businessEmailRecipient()` (`src/lib/email.ts`).

### Email notification verification

1. POST to `http://localhost:3000/api/contact` with a valid body:
   ```bash
   curl -X POST http://localhost:3000/api/contact \
     -H 'Content-Type: application/json' \
     -d '{"name":"Jane Doe","email":"verify@example.com","service":"SaaS Development","description":"Live notification test"}'
   ```
2. Expected: `HTTP 200` with `emailNotificationStatus` in the response
   (`sent` when Zoho is configured and working; `skipped` without creds).
3. Check the Zoho inbox (or `CONTACT_TO_EMAIL`) for the notification; verify SPF/DKIM/DMARC alignment.

## 3. Contact form live testing (Phase 5.0 verification)

```bash
# GET the page (expect 200)
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:3000/contact

# POST valid enquiry (expect 200 + id + status stored)
curl -s -X POST http://localhost:3000/api/contact \
  -H 'Content-Type: application/json' \
  -d '{"name":"Jane Doe","email":"test@example.com","service":"SaaS Development","description":"Hello"}'

# Expect error responses (expect 400)
curl -s -X POST http://localhost:3000/api/contact \
  -H 'Content-Type: application/json' -d '{"name":""}'
```

Live (against Atlas): expect `200` and `emailNotificationStatus` reflecting the
Zoho configuration.

## 4. Day2Do early-access live testing (Phase 5.0 verification)

```bash
curl -s -X POST http://localhost:3000/api/day2do/early-access \
  -H 'Content-Type: application/json' \
  -d '{"email":"jane@company.com"}'
# Expect: 200 {"status":"stored","leadStatus":"pending","id":"..."}

# Duplicate → expect 409 (unique email constraint, see §1)
curl -s -o /dev/null -w '%{http_code}\n' -X POST http://localhost:3000/api/day2do/early-access \
  -H 'Content-Type: application/json' -d '{"email":"jane@company.com"}'
```

## 5. Production release checklist (Phase 5.1 gate)

- [ ] Atlas: cluster + user created; `MONGODB_URI` set in production env.
- [ ] Atlas network access: production IPs allowlisted.
- [ ] Zoho: domain verified, MX/SPF/DKIM/DMARC visible green.
- [ ] `.env.local`-equivalents present in production (`ZOHO_MAIL_USER`, `ZOHO_APP_PASSWORD`).
- [ ] Notification smoke test passed (`emailNotificationStatus: "sent"`).
- [ ] Email deliverability check from Zoho admin console.
- [ ] Monitoring: alert on unexpected `Enquiry` / `EarlyAccessLead` growth.
- [ ] Backup strategy: daily Atlas dumps (recommended; not implemented by this app).

## 6. Security limitations to document for production

- Rate limiting is in-memory per-process (`src/lib/rateLimiter.ts`); for
  multi-instance deployments, use distributed rate limiting (e.g. Cloudflare
  Turnstile + Redis-backed limiter or an edge WAF).
- Honeypot = optional `botTrap` field (client never sends it by default).
  Stronger bot protection is production work: consider Cloudflare Turnstile.
- Mongoose unique indexes enforced at DB layer; pre-checks are best-effort.
- Database backups are not part of the app; document + set up via Atlas backups.
- SMTP uses App Password — store in env only, never in code/logs/commits.
