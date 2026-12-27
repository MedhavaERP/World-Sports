# Putting World Sports live on Firebase Hosting

Status: ready to deploy, **not deployed**. Nothing goes live until the owner says "go".

## What you get
- A free address such as `https://YOUR-PROJECT.web.app`, with HTTPS, that anyone can open on a phone or computer.
- On phones, visitors can use "Add to Home screen" to install it like an app.
- Your own domain can be connected later.

## Free limits (Spark plan)
10 GB storage and about 10 GB of transfer a month (Google's pricing page words it as 360 MB a day). A first visit downloads roughly 0.3 MB from Firebase. If the limit is passed on the free plan, the site is switched off until the limit resets.

## Steps (in the browser, nothing to install)
Google Cloud Shell is a free command window in the browser. It is already signed in with your Google account and already has the Firebase tool.

1. Create a project at https://console.firebase.google.com and note its **Project ID**.
2. Open https://shell.cloud.google.com with the same Google account and wait for the command window.
3. Get the site:
   ```bash
   git clone -b claude/friendly-brown-7f662k https://github.com/MedhavaERP/World-Sports.git
   ```
   ```bash
   cd World-Sports
   ```
4. Make the test link (put your own Project ID in place of `YOUR-PROJECT-ID`). It expires after 7 days:
   ```bash
   firebase hosting:channel:deploy preview --project YOUR-PROJECT-ID
   ```
5. Open the link it prints on a real phone and a computer. **Scores must appear, and one sport's Rankings and News tabs must load.** See the risk below.
6. Only after the owner says "go", publish the public address:
   ```bash
   firebase deploy --only hosting --project YOUR-PROJECT-ID
   ```

The commands first build the site into `dist/` by themselves. If you downloaded the site earlier, run `git pull` inside `World-Sports` before step 4.

If the site gets its own domain, put it in front of the publish command: `SITE_URL=https://your-domain firebase deploy …`, so search engines get the right address.

If a command says you are not signed in, run `firebase login --no-localhost` in the same window and follow it. Never paste the code it gives you into a chat.

To undo a release: Firebase console, Hosting, release history, Roll back.

## The main risk
The visitor's browser gets scores directly from ESPN. This is what makes free hosting possible. The site passed all checks inside Firebase's own local hosting tool. In testing, ESPN's servers refused our automated test browser as a bot, while ordinary requests worked. Normal browsers are expected to work, but only step 3 can prove it.

If it fails, a small server is needed between the site and ESPN. `server.js` already does this job and the site already looks for it at `/api/all-live-games`. It would run on Google Cloud Run or Cloud Functions, which need a Firebase project with billing turned on.

ESPN can also change or stop these feeds without notice. The site then shows "Scores could not be loaded".

## Apps
- **Now:** the site installs from the browser on Android and iPhone.
- **Play Store:** needs a Google Play developer account (reported as a one-time $25) and an app wrapper around the site. New personal accounts must first test with 12 people for 14 days. Settle data permission before this.
- Firebase Hosting serves websites, not Play Store apps. It does not host `.apk` files on the free plan.
