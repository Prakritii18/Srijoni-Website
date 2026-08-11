// Srijoni Receipts — backend for receipt-form.html
// Paste this whole file into script.google.com (see deployment steps sent separately).
// PDFs are saved into the fixed Drive folder below. The Log Sheet is auto-created inside
// that same folder on first run — no manual sheet setup needed.

// https://drive.google.com/drive/folders/1l9ETuSepPa1fU2BYqj3nCIku002d5uWq
var TARGET_FOLDER_ID = '1l9ETuSepPa1fU2BYqj3nCIku002d5uWq';

function getTargetFolder() {
  return DriveApp.getFolderById(TARGET_FOLDER_ID);
}

function getOrCreateSheet() {
  var props = PropertiesService.getScriptProperties();
  var sheetId = props.getProperty('SHEET_ID');
  var ss = null;
  if (sheetId) {
    try { ss = SpreadsheetApp.openById(sheetId); } catch (e) {}
  }
  if (!ss) {
    ss = SpreadsheetApp.create('Srijoni Receipts Log');
    props.setProperty('SHEET_ID', ss.getId());
    var sheet = ss.getSheets()[0];
    sheet.setName('Log');
    sheet.appendRow(['Timestamp', 'Receipt No', 'Donor Name', 'Mobile', 'Email', 'Amount',
      'Purpose', 'Mode of Payment', 'Date of Payment', 'Date of Receipt', 'Collected By', 'Drive Link']);
    sheet.setFrozenRows(1);

    // Move the newly created sheet into the target folder so it lives alongside the PDFs.
    try {
      var file = DriveApp.getFileById(ss.getId());
      var folder = getTargetFolder();
      folder.addFile(file);
      DriveApp.getRootFolder().removeFile(file);
    } catch (moveErr) {
      // Non-fatal — the sheet still exists and is logged via SHEET_ID even if the move failed.
    }
  }
  return ss.getSheetByName('Log') || ss.getSheets()[0];
}

function doPost(e) {
  var payload = JSON.parse(e.postData.contents);
  var action = payload.action;

  if (action === 'nextNumber') {
    var fyLabel = payload.fyLabel;
    var lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      var props = PropertiesService.getScriptProperties();
      var key = 'counter_' + fyLabel;
      var current = parseInt(props.getProperty(key) || '0', 10);
      var next = current + 1;
      props.setProperty(key, String(next));
      return ContentService.createTextOutput(JSON.stringify({ success: true, value: next }))
        .setMimeType(ContentService.MimeType.JSON);
    } finally {
      lock.releaseLock();
    }
  }

  if (action === 'save') {
    var data = payload.data;
    var pdfBase64 = payload.pdfBase64;
    var fileBase = payload.fileBase;

    var folder = getTargetFolder();
    var blob = Utilities.newBlob(Utilities.base64Decode(pdfBase64), 'application/pdf', fileBase + '.pdf');
    var file = folder.createFile(blob);

    var sheet = getOrCreateSheet();
    sheet.appendRow([
      new Date(),
      data.receiptNo,
      data.donorName,
      data.mobile,
      data.email,
      data.amount,
      data.purpose,
      data.modeOfPayment,
      data.dateOfPayment,
      data.dateOfReceipt,
      data.collectedBy,
      file.getUrl()
    ]);

    var emailSent = false;
    var donorEmail = (data.email || '').trim();
    if (donorEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorEmail)) {
      try {
        MailApp.sendEmail({
          to: donorEmail,
          subject: 'Your Donation Receipt — ' + data.receiptNo + ' | Srijoni Cultural Society',
          body: 'Dear ' + data.donorName + ',\n\n' +
            'Thank you for your generous ' + data.purpose.toLowerCase() + ' of Rs. ' + data.amount + ' to Srijoni Cultural Society.\n' +
            'Please find your official receipt (' + data.receiptNo + ') attached to this email.\n\n' +
            'Warm regards,\nTeam Srijoni\nconnect@srijoni.org',
          attachments: [blob],
          name: 'Srijoni Cultural Society'
        });
        emailSent = true;
      } catch (mailErr) {
        // Non-fatal — the receipt is still saved to Drive/Sheet even if the email fails
        // (e.g. daily Gmail send quota reached). Logged for visibility only.
        Logger.log('Email send failed for ' + donorEmail + ': ' + mailErr);
      }
    }

    return ContentService.createTextOutput(JSON.stringify({ success: true, driveLink: file.getUrl(), emailSent: emailSent }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  return ContentService.createTextOutput(JSON.stringify({ success: false, error: 'Unknown action' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({ status: 'Srijoni Receipt backend is running' }))
    .setMimeType(ContentService.MimeType.JSON);
}
