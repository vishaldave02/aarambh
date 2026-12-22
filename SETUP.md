# Aarambh 2027: final setup guide

About 15 minutes, all free. Your Supabase project `aarambh` (Mumbai) is already created, with its table and privacy rules. The app already contains its public URL and key.

Your project: https://supabase.com/dashboard/project/uywmgnrqjhynwwiduoqk

## Step 1. Put the app on GitHub Pages
1. Unzip `aarambh-site.zip` on your computer.
2. github.com > **New repository**. Name: `aarambh`. Public. Create.
3. **Add file > Upload files**. Drag in these 8 files: `index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `maskable-512.png`, `apple-touch-icon.png`, `.nojekyll`. Click **Commit changes**.
   (`supabase.sql` is only a record of what was already created. You do not need to upload it.)
4. Repo **Settings > Pages**. Source: **Deploy from a branch**. Branch: `main`, folder `/ (root)`. Save.
5. After about a minute your app is live at `https://YOUR-GITHUB-USERNAME.github.io/aarambh/`.

## Step 2. Tell Supabase your app address
Open **Authentication > URL Configuration** in your project:
- **Site URL**: your address from step 1, for example `https://YOUR-GITHUB-USERNAME.github.io/aarambh/`
- **Redirect URLs**: add the same address.
Save.

## Step 3. Make the email code work
**Authentication > Emails > Templates > Magic Link**. Replace the message body with:
```
<h2>Your Aarambh code</h2><p>{{ .Token }}</p>
```
Save. The free built-in email sender allows only a few emails an hour. That is enough for one person.

## Step 4 (optional). "Continue with Google"
Skip this if the email code is enough for you.
1. console.cloud.google.com > create a project > **APIs and services > OAuth consent screen**: External, add your email.
2. **Credentials > Create credentials > OAuth client ID > Web application**. Authorised redirect URI: `https://uywmgnrqjhynwwiduoqk.supabase.co/auth/v1/callback`
3. Copy the Client ID and Secret into Supabase **Authentication > Sign In / Providers > Google**. Turn it on. Save.

## Step 5. Install on your phone
- **iPhone**: open your address in **Safari**, Share > **Add to Home Screen**.
- **Android**: open it in **Chrome**, menu > **Install app**.
Open it from the new icon from now on.

## Step 6. Sign in and move your data
1. In the new app: **More > Settings > Account and cloud sync**. Enter your Gmail address, tap **Send code**, type the code, **Verify** (or tap Continue with Google).
2. Optional PIN: Settings > Security.
3. To bring over your existing data: in the old claude.ai app open **Settings > Backup and restore** and copy the text. In the new app paste it under **Restore backup** and tap Restore. It syncs to the cloud by itself.
4. On every other device: open the same address, sign in once, and your data appears. If a device already has data, the app asks which copy to keep.

## Everyday use
- You sign in once per device. After that, only your PIN.
- Changes sync within seconds. Offline works, and syncs when you are back online.
- Update the app later: upload the new `index.html`, then in `sw.js` change `aarambh-v1` to `aarambh-v2` and commit.
- Back up any time: Settings > Backup and restore.

## If something goes wrong
- **No email arrives**: check spam, wait a minute, or try Google sign-in. The free sender has a low hourly limit.
- **"Redirect" or sign-in error with Google**: the Site URL and Redirect URL in step 2 must match your address exactly, including the trailing `/`.
- **Blank page on GitHub**: Pages can take a few minutes. Check that `index.html` is in the repo root.
- **Signed out unexpectedly**: sign in again. Your data on the device is kept, and the cloud copy is safe.
- To delete your cloud data: Supabase > Authentication > Users > delete your user. Your rows go with it.
