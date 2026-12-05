# Bitzaddy one-page website

## Included
- `index.html` — one-page landing site
- `styles.css` — responsive dark/bronze visual design
- `script.js` — five-image auto slideshow, swipe controls and form wiring
- `assets/hero-1.webp` through `hero-5.webp` — the five supplied photos
- `google-apps-script.gs` — starter Google Apps Script for saving applications and sending the first welcome email

## Important before launch
The site design is ready, but form submissions and email delivery are **not active** until the Google Apps Script is deployed and its Web App URL is placed in `script.js`.

## Connect the form and welcome email
1. Create a new Google Sheet while signed in to `contactbitzaddy@gmail.com`.
2. Open **Extensions → Apps Script**.
3. Replace the starter code with the contents of `google-apps-script.gs` and save.
4. In Apps Script choose **Deploy → New deployment → Web app**.
5. Set **Execute as: Me** and access to **Anyone**. Review Google's access warning and deploy.
6. Copy the Web App URL.
7. In `script.js`, replace `PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` with that URL.
8. Save and upload the updated files to GitHub.

The Apps Script records applications in the linked Sheet and sends the first welcome email. Later onboarding messages should be sent only after an administrator verifies the member's stage and eligibility. Do not automate referral attribution promises or ask for Deriv passwords or identity documents.

## Publish with GitHub Pages
1. Open `https://github.com/bitzaddy/bitzaddy`.
2. Upload the contents of this folder (not the outer folder itself) to the repository root.
3. Commit the files to the `main` branch.
4. Open **Settings → Pages**.
5. Under Build and deployment choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. GitHub will show the published URL when deployment completes.

Do not connect a paid custom domain until the free GitHub Pages site is working and tested.

## Test checklist
- Check the page on phone and desktop.
- Confirm all five images load and slideshow advances.
- Deploy Apps Script and test a submission with your own email first.
- Confirm the row appears in Google Sheets and welcome email arrives.
- Only then share the application link publicly.

## Risk and privacy
The site clearly states that trading is risky and outcomes are not guaranteed. Collect only the four requested contact fields plus consent. Never collect passwords, one-time codes, identity documents or financial credentials.
