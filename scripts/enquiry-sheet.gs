/**
 * Sahyadri Steel Studio: website enquiries → Google Sheet (+ optional email).
 *
 * Paste this into the sheet's Apps Script editor (Extensions → Apps Script),
 * replacing what is there. Setup steps are in README.md, "Enquiry form".
 *
 * Script properties (Project Settings → Script properties):
 *   FORM_SECRET   required. The same long random string as the Worker's
 *                 FORM_SECRET. Posts without it are refused, so the script's
 *                 URL alone is not enough to write to the sheet.
 *   NOTIFY_EMAIL  optional. Comma-separated addresses to email on each
 *                 enquiry (sent from the Google account that owns the script).
 *
 * Rows go to a tab called "Website enquiries" (created on first use). Columns
 * are matched by header name, so adding or reordering columns is safe.
 */

var SHEET_NAME = "Website enquiries";

var COLUMNS = [
  ["receivedAt", "Received"],
  ["referenceId", "Reference"],
  ["name", "Name"],
  ["phone", "Phone / WhatsApp"],
  ["email", "Email"],
  ["studio", "Studio"],
  ["project", "Project"],
  ["preferredDay", "Preferred visit day"],
  ["finishes", "Finishes"],
  ["message", "Notes"],
  ["page", "Sent from"],
  ["status", "Follow-up"],
];

function doPost(e) {
  var p = (e && e.parameter) || {};
  var props = PropertiesService.getScriptProperties();
  var secret = props.getProperty("FORM_SECRET");

  if (!secret || p.token !== secret) return reply({ ok: false, error: "unauthorised" });
  if (!p.referenceId || !p.name || !p.phone) return reply({ ok: false, error: "missing_fields" });

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = enquirySheet();
    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    var values = { receivedAt: new Date(), status: "New" };
    COLUMNS.forEach(function (c) {
      if (!(c[0] in values)) values[c[0]] = clean(p[c[0]]);
    });
    var row = headers.map(function (h) {
      var col = COLUMNS.filter(function (c) { return c[1] === h; })[0];
      return col ? values[col[0]] : "";
    });
    sheet.appendRow(row);
  } finally {
    lock.releaseLock();
  }

  notify(props.getProperty("NOTIFY_EMAIL"), p);
  return reply({ ok: true });
}

// A browser visit to the URL shows nothing useful, by design.
function doGet() {
  return reply({ ok: false, error: "post_only" });
}

function enquirySheet() {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME);
    sheet.appendRow(COLUMNS.map(function (c) { return c[1]; }));
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight("bold");
    return sheet;
  }
  // Add any column that is missing from an existing tab.
  var headers = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1)).getValues()[0];
  COLUMNS.forEach(function (c) {
    if (headers.indexOf(c[1]) === -1) {
      sheet.getRange(1, sheet.getLastColumn() + 1).setValue(c[1]).setFontWeight("bold");
    }
  });
  return sheet;
}

// Stops a value starting with = + - @ being run as a spreadsheet formula.
function clean(v) {
  var s = String(v == null ? "" : v).slice(0, 2000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function notify(to, p) {
  if (!to) return;
  try {
    var lines = [
      "Reference: " + p.referenceId,
      "Name: " + p.name,
      "Phone / WhatsApp: " + p.phone,
      p.email ? "Email: " + p.email : "",
      "Studio: " + p.studio,
      "Project: " + p.project,
      p.preferredDay ? "Preferred visit day: " + p.preferredDay : "",
      p.message ? "\nNotes:\n" + p.message : "",
      p.page ? "\nSent from: " + p.page : "",
    ].filter(Boolean);
    MailApp.sendEmail({
      to: to,
      subject: "Visit request " + p.referenceId + " · " + p.studio + " · " + p.name,
      body: lines.join("\n"),
      replyTo: p.email || undefined,
    });
  } catch (err) {
    console.error("Notification email failed: " + err);
  }
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
