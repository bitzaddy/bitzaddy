/**
 * BITZADDY — Google Apps Script starter
 * 1. Create a Google Sheet for applications.
 * 2. Open Extensions > Apps Script.
 * 3. Paste this code, save, then Deploy > New deployment > Web app.
 * 4. Execute as: Me. Access: Anyone. Copy the Web App URL into script.js.
 *
 * This sends the first welcome email only. Later onboarding stages should be
 * triggered manually after each member's status is checked and updated.
 */
const SHEET_NAME = "Applications";
const BRAND_EMAIL = "contactbitzaddy@gmail.com";
const DERIV_REFERRAL = "https://t.deriv.link?t=45K6JBV45JA9";

function doPost(e) {
  const data = e.parameter || {};
  const name = String(data.fullName || "").trim();
  const email = String(data.email || "").trim();
  const phone = String(data.phone || "").trim();
  const country = String(data.country || "").trim();
  const consent = String(data.consent || "").trim();

  if (!name || !email || !phone || !country || consent !== "yes") {
    return ContentService.createTextOutput("Invalid application");
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(["Submitted at", "Full name", "Email", "Phone", "Country", "Stage", "Deriv Profile ID", "Discord username", "Admin notes"]);
  }
  sheet.appendRow([new Date(), name, email, phone, country, "Welcome email sent", "", "", ""]);

  const subject = "Welcome to Bitzaddy — your free signal room application";
  const htmlBody = `
    <div style="font-family:Arial,sans-serif;line-height:1.7;color:#222;max-width:620px">
      <h2 style="color:#9b7445">Welcome to Bitzaddy, ${escapeHtml_(name)}.</h2>
      <p>Thank you for applying to join the Bitzaddy free trading signal room.</p>
      <p><strong>First, do you already have a Deriv account?</strong></p>
      <p><strong>If you do not have a Deriv account:</strong> register using our referral link below, then reply to this email with your Deriv Profile ID.</p>
      <p><a href="${DERIV_REFERRAL}">Register with Deriv</a></p>
      <p><strong>If you already have a Deriv account:</strong> reply to this email and confirm that you have an existing account. We will check whether it is eligible for the referral arrangement and explain the next steps. Please do not create a duplicate account.</p>
      <p>For your security, never email us your password, one-time codes, identity documents or financial credentials. Any identity verification must be completed directly with Deriv.</p>
      <p>Check your inbox, Promotions and Spam folders for future messages.</p>
      <p>Regards,<br><strong>Bitzaddy Team</strong><br><a href="mailto:${BRAND_EMAIL}">${BRAND_EMAIL}</a></p>
      <hr><small>Trading involves risk. No profits or trading outcomes are guaranteed. This message is onboarding information, not investment advice.</small>
    </div>`;
  MailApp.sendEmail({to: email, subject: subject, htmlBody: htmlBody, name: "Bitzaddy"});
  return ContentService.createTextOutput("OK");
}

function escapeHtml_(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
