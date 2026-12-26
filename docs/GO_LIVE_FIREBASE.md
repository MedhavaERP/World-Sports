# Putting World Sports live on Firebase Hosting

Status: ready to deploy, **not deployed**. Nothing goes live until the owner says "go".

## What you get
- A free address such as `https://YOUR-PROJECT.web.app`, with HTTPS, that anyone can open on a phone or computer.
- On phones, visitors can use "Add to Home screen" to install it like an app.
- Your own domain can be connected later.

## Free limits (Spark plan)
10 GB storage and about 10 GB of transfer a month (Google's pricing page words it as 360 MB a day). A first visit downloads roughly 0.3 MB from Firebase. If the limit is passed on the free plan, the site is switched off until the limit resets.

## Steps
1. The owner creates a project at https://console.firebase.google.com and shares the project ID. The project ID is not a secret. Never share a password or key in chat.
2. On a computer with Node.js, in this folder:
   ```bash
   npx firebase-tools login
   ```
   ```bash
   npx firebase-tools hosting:channel:deploy preview --project YOUR-PROJECT
   ```
   This gives a private test link that expires after 7 days.
3. Open the test link on a real phone and computer. **Scores must appear, and one sport's Rankings and News tabs must load.** See the risk below.
4. When everything is approved:
   ```bash
   npx firebase-tools deploy --only hosting --project YOUR-PROJECT
   ```
5. To undo a release: Firebase console, Hosting, release history, Roll back.

## The main risk
The visitor's browser gets scores directly from ESPN. This is what makes free hosting possible. In testing, ESPN's servers refused our automated test browser as a bot, while ordinary requests worked. Normal browsers are expected to work, but only step 3 can prove it.

If it fails, a small server is needed between the site and ESPN. `server.js` already does this job and the site already looks for it at `/api/all-live-games`. It would run on Google Cloud Run or Cloud Functions, which need a Firebase project with billing turned on.

ESPN can also change or stop these feeds without notice. The site then shows "Scores could not be loaded".

## Apps
- **Now:** the site installs from the browser on Android and iPhone.
- **Play Store:** needs a Google Play developer account (reported as a one-time $25) and an app wrapper around the site. New personal accounts must first test with 12 people for 14 days. Settle data permission before this.
- Firebase Hosting serves websites, not Play Store apps. It does not host `.apk` files on the free plan.
