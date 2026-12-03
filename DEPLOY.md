# Deploying GK Tours & Travels

**Recommended (₹0/month):** Oracle Cloud *Always Free* VM in India + Cloudflare (free) in front of your domain.
**Paid fallback (~$5–7/month):** Railway, see [section 9](#9-paid-fallback-railway).

## Why this setup

The site is a Next.js server with a **SQLite database file** (`data/gk.db`) and **admin-uploaded images** (`storage/uploads`). Both must live on a disk that survives restarts, so the host must give you an always-on server with persistent storage.

| Option | Free? | Problem for this site |
|---|---|---|
| **Oracle Always Free VM** | ✅ Forever | None blocking. Card needed for sign-up; you look after the server yourself. |
| Vercel Hobby | Free | Terms allow **non-commercial use only**, and a business site counts as commercial. No persistent disk. |
| Render Free | Free | Sleeps after 15 min (first visitor waits ~1 min). No persistent disk, so bookings and admin edits are lost. |
| Railway Free | $1 credit | 0.5 GB RAM and sleeps; $1 doesn't cover an always-on server. |
| Google Cloud e2-micro | Free | US regions only (slow from India). Only 1 GB/month of outbound traffic is free. |

**Load check:** 1,000 visitors a day is about 30,000 a month. That averages under 1 request per second, which is tiny for this VM.

```
Visitor → Cloudflare (DNS, HTTPS, CDN, free) → Cloudflare Tunnel → Oracle VM (Ubuntu)
                                                                    ├─ Node 22 + Next.js (127.0.0.1:3000, systemd)
                                                                    ├─ /srv/gk/data/gk.db      (database)
                                                                    ├─ /srv/gk/uploads/        (admin images)
                                                                    └─ /srv/gk/backups/        (nightly, 14 days)
```

The tunnel means **no open ports and no SSL certificates on the server**. The VM only connects outward to Cloudflare.

---

## 1. Before you start (on your PC)

1. Commit and push the latest code to GitHub. Keep the repo **private**.
2. Have these ready:
   - your domain registrar login (to change nameservers);
   - a Visa or Mastercard debit/credit card with international transactions enabled. Oracle and Cloudflare use it for verification only (₹0 charged on free plans).
3. When ready to copy the data, **stop `npm run dev`** so `data/gk.db` is not being written.

## 2. Cloudflare (domain, HTTPS)

1. Sign up at cloudflare.com, then **Add a domain** → your domain → **Free** plan.
2. At your domain registrar, replace the nameservers with the two Cloudflare gives you. Wait until Cloudflare shows **Active** (minutes to a few hours).
3. Turn on **SSL/TLS → Edge Certificates → Always Use HTTPS**.

## 3. Oracle Cloud VM

1. Sign up at **cloud.oracle.com** (Free Tier).
   - **Home region:** pick **India West (Mumbai)** or **India South (Hyderabad)**. This **cannot be changed later**, and free VMs only run in the home region.
2. **Compute → Instances → Create instance**:
   - **Image:** Canonical Ubuntu 24.04.
   - **Shape:** Ampere `VM.Standard.A1.Flex`, 2 OCPU / 12 GB (shows "Always Free-eligible").
     - If you see *Out of capacity*, use the fixes in order:
       1. Upgrade to Pay As You Go first (item 3 below). Wait until the account shows *Pay As You Go*, then retry.
       2. Retry with **1 OCPU / 6 GB**, which is plenty for this site. Try at different times, e.g. early morning IST.
       3. Still failing? Create **`VM.Standard.E2.1.Micro`** (AMD, 1 GB RAM, also Always Free) and carry on. It handles 1,000 visitors a day; only builds are slower. Add the swap in step 4, and pick the x86 Ubuntu image (the console switches it for you).
       4. Optional: auto-retry A1 from **Cloud Shell** with [`scripts/server/oci-retry-a1.sh`](scripts/server/oci-retry-a1.sh). Upload it and `gk-oracle.pub` to Cloud Shell, then run `bash oci-retry-a1.sh`.
   - **Networking:** default VCN, with **Assign a public IPv4 address** ticked.
   - **SSH keys:** "Generate a key pair", and **download the private key**. Save it as `C:\Users\<you>\.ssh\gk-oracle.key`.
     - Retrying the wizard generates a new key. To keep one key, make its public half once and choose **Upload public key** each time:
       ```powershell
       ssh-keygen -y -f $HOME\.ssh\gk-oracle.key | Out-File -Encoding ascii $HOME\.ssh\gk-oracle.pub
       ```
3. **Avoid "idle" shutdown:** Oracle may reclaim Always Free VMs whose CPU, network and memory all stay under 20% for 7 days, and a small website usually does.
   - **Fix:** upgrade the account to **Pay As You Go** using the *Upgrade* banner in the Console. Always Free resources stay ₹0. Only resources beyond the free limits are billed. The card may show a temporary authorisation hold.
   - Then add a **Budget** (Billing → Budgets) with an alert at ₹100, so any surprise charge emails you.
   - Before upgrading, delete anything you created that is *not* marked Always Free.
4. Connect from PowerShell, using the instance's public IP:
   ```powershell
   ssh -i $HOME\.ssh\gk-oracle.key ubuntu@<PUBLIC_IP>
   ```

## 4. Prepare the server (run on the VM)

```bash
sudo apt update && sudo apt -y upgrade
sudo apt -y install git sqlite3 unattended-upgrades

# Node.js 22 (official NodeSource repository)
curl -fsSL https://deb.nodesource.com/setup_22.x -o /tmp/nodesource_setup.sh
sudo bash /tmp/nodesource_setup.sh && sudo apt -y install nodejs
node -v   # v22.x

# Only on the 1 GB E2.1.Micro VM: 4 GB swap so the build has enough memory
sudo fallocate -l 4G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab

# App user and folders
sudo useradd --system --create-home --home-dir /srv/gk --shell /bin/bash gk
sudo -u gk mkdir -p /srv/gk/data /srv/gk/uploads /srv/gk/backups
sudo usermod -aG gk ubuntu    # lets the ubuntu login read backups (after re-login)
```

## 5. Get the code

Give the server read-only access to the private repo:

```bash
sudo -u gk mkdir -m 700 -p /srv/gk/.ssh
sudo -u gk ssh-keygen -t ed25519 -N "" -f /srv/gk/.ssh/id_ed25519
sudo -u gk sh -c 'ssh-keyscan github.com >> /srv/gk/.ssh/known_hosts'
sudo cat /srv/gk/.ssh/id_ed25519.pub
```

1. Copy the printed key into **GitHub → repo → Settings → Deploy keys → Add deploy key**. Leave write access unticked.
2. Clone:
   ```bash
   sudo -u gk -H git clone git@github.com:mourishantony/gktours-travels.git /srv/gk/app
   ```

## 6. Configuration and data

**Create the production settings file:**

```bash
openssl rand -hex 8          # → use the output as part of ADMIN_PATH below
sudo -u gk nano /srv/gk/app/.env
```

```ini
DATABASE_URL=file:/srv/gk/data/gk.db
UPLOAD_DIR=/srv/gk/uploads
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
ADMIN_PATH=gk-admin-<the random text>
```

```bash
sudo chmod 600 /srv/gk/app/.env
```

- `NEXT_PUBLIC_SITE_URL` must be the real domain, without `www` or a trailing slash. It is built into the pages, so rebuild after changing it.
- `ADMIN_PATH` is the secret admin URL. Use a **new** one, not the one from your PC.
- `ADMIN_EMAIL` and `ADMIN_PASSWORD` are not needed: your admin account is already inside `gk.db`.

**Copy the live data from your PC** (PowerShell, dev server stopped). The database holds all your admin edits (fares, Kia Carens, branches, offers, bookings), so **do not re-seed**.

```powershell
cd "C:\Users\mourish\Desktop\Freelancing\gktours&travels"
scp -i $HOME\.ssh\gk-oracle.key data\gk.db ubuntu@<PUBLIC_IP>:/tmp/gk.db
scp -i $HOME\.ssh\gk-oracle.key -r storage\uploads ubuntu@<PUBLIC_IP>:/tmp/uploads
```

Then on the VM:

```bash
sudo install -o gk -g gk -m 640 /tmp/gk.db /srv/gk/data/gk.db
sudo cp -r /tmp/uploads/. /srv/gk/uploads/ && sudo chown -R gk:gk /srv/gk/uploads
rm -rf /tmp/gk.db /tmp/uploads
```

**Install, migrate, build:**

```bash
cd /srv/gk/app
sudo -u gk -H npm ci --no-audit --no-fund
sudo -u gk -H npm run db:migrate
sudo -u gk -H env NODE_OPTIONS=--max-old-space-size=3072 npm run build
```

**Start the site as a service:**

```bash
sudo cp /srv/gk/app/scripts/server/gk-tours.service /etc/systemd/system/
sudo systemctl daemon-reload && sudo systemctl enable --now gk-tours
curl -sI http://127.0.0.1:3000 | head -1    # HTTP/1.1 200 OK
```

## 7. Connect the domain (Cloudflare Tunnel)

1. Cloudflare dashboard → **Zero Trust** → choose the **Free** plan.
   - Cloudflare asks for a card or PayPal here even on Free, but charges ₹0.
   - Turn on 2-factor login first, or this step can fail with a misleading payment error.
2. **Networks → Tunnels → Create a tunnel**:
   - Type: **Cloudflared**; name it `gk-tours`.
   - Environment: **Debian**, architecture **arm64** (A1 VM) or **64-bit** (E2 Micro).
   - Copy the install command and run it on the VM. It contains a secret token, so don't share it.
3. Add **Public hostnames** (also called *routes*):
   - `yourdomain.com` → Service **HTTP** → `localhost:3000`
   - `www.yourdomain.com` → **HTTP** → `localhost:3000`
4. Optional: **Rules → Redirect Rules → template "Redirect from WWW to root"**.

Open `https://yourdomain.com`. The site should load with a padlock.

## 8. After go-live

**First checks (do once):**
- [ ] Open `https://yourdomain.com/<ADMIN_PATH>`, sign in, then go to **Settings → Change password** and set a new strong password.
- [ ] Send a test booking from `/book`, then delete it in admin.
- [ ] Upload a test image in admin (Gallery), check it shows, then delete it.

**Ongoing setup (do once):**
- [ ] **Nightly backups.**
  - Run `sudo -u gk crontab -e` and add:
    ```cron
    0 2 * * * bash /srv/gk/app/scripts/server/backup.sh >> /srv/gk/backups/backup.log 2>&1
    ```
  - Once a month, copy a backup to your PC:
    ```powershell
    scp -i $HOME\.ssh\gk-oracle.key "ubuntu@<PUBLIC_IP>:/srv/gk/backups/gk-*.db" .
    ```
- [ ] **Uptime alerts:** create a free monitor at uptimerobot.com for `https://yourdomain.com` (email alert if the site goes down).
- [ ] **Google:** add the domain in Google Search Console and submit `https://yourdomain.com/sitemap.xml`.

**Publishing code updates later:** push to GitHub, then on the VM run:

```bash
bash /srv/gk/app/scripts/server/deploy.sh
```

It backs up the data, pulls the code, installs, migrates, builds and restarts. Run it at a quiet time; the site can glitch for the 1–3 minutes the build takes.

**Useful commands:**

| Task | Command |
|---|---|
| Logs | `journalctl -u gk-tours -f` |
| Restart | `sudo systemctl restart gk-tours` |
| Restore a backup | `sudo systemctl stop gk-tours && sudo -u gk cp /srv/gk/backups/gk-<date>.db /srv/gk/data/gk.db && sudo systemctl start gk-tours` |

## 9. Paid fallback: Railway

Use this if Oracle sign-up fails or you don't want to manage a server.

- **Cost:** Hobby plan, **$5/month** including $5 of usage. Expect about $5–7 in total.
- **Benefit:** no Linux upkeep, automatic deploys from GitHub.

1. railway.com → New project → Deploy from GitHub repo. Region: **Southeast Asia (Singapore)**.
2. Add a **Volume** mounted at `/data`.
3. Variables:
   - `DATABASE_URL=file:/data/gk.db`
   - `UPLOAD_DIR=/data/uploads`
   - `NEXT_PUBLIC_SITE_URL=https://yourdomain.com`
   - `ADMIN_PATH=<new secret>`
   - `NPM_CONFIG_PRODUCTION=false`
4. Pre-deploy command: `npm run db:migrate`. Start command: `npm start -- -H 0.0.0.0 -p $PORT`.
5. Upload `gk.db` and `uploads/` to the volume with the Railway CLI (`railway volume files upload …`), then redeploy.
6. **Settings → Networking → Custom domain:**
   - Add the CNAME and TXT records it shows in Cloudflare DNS.
   - Root domain: CNAME (Cloudflare flattens it), proxied.
   - SSL/TLS mode **Full**.
