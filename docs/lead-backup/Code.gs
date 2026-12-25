/**
 * KB Solar: keeps every website enquiry in this Google Sheet and alerts the team on LINE.
 * Runs as a Google Apps Script web app attached to the sheet (Execute as: Me, Access: Anyone).
 *
 * Project Settings > Script Properties (never put these in the code):
 *   LINE_TOKEN  channel access token of the shop's LINE Official Account
 *   LINE_TO     LINE user IDs to alert, separated by commas
 */
const SHEET = 'ลูกค้าจากเว็บ';
const HEADERS = ['วันเวลา', 'ชื่อ', 'เบอร์โทร', 'อีเมล', 'ข้อความ', 'หน้าเว็บ', 'อีเมลส่งออกไหม', 'แจ้ง LINE', 'โทรกลับแล้ว'];

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const lead = {
    name: clean(d.name, 200),
    phone: clean(d.phone, 50),
    email: clean(d.email, 200),
    message: clean(d.message, 3000),
    page: clean(d.page, 300),
    emailOk: d.emailOk === true,
  };
  // "trap" is a hidden box that only bots fill in
  if (d.trap || !lead.name || !lead.phone) return reply({ ok: false });

  // Save first: a LINE problem must never lose the enquiry
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  let sheet, row;
  try {
    sheet = getSheet();
    sheet.appendRow([new Date(), asText(lead.name), asText(lead.phone), asText(lead.email), asText(lead.message), asText(lead.page), lead.emailOk ? 'ส่งแล้ว' : 'ไม่ออก', '', '']);
    row = sheet.getLastRow();
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }

  let status;
  try { status = alertLine(lead); } catch (err) { status = 'ไม่สำเร็จ: ' + err.message; }
  try { sheet.getRange(row, 8).setValue(status); } catch (err) { console.error(err); }
  return reply({ ok: true });
}

function alertLine(lead) {
  const props = PropertiesService.getScriptProperties();
  const token = props.getProperty('LINE_TOKEN');
  const to = (props.getProperty('LINE_TO') || '').split(',').map((s) => s.trim()).filter(Boolean);
  if (!token || !to.length) return 'ยังไม่ได้ตั้งค่า LINE';
  const text = [
    'ลูกค้าใหม่จากเว็บ',
    'ชื่อ: ' + lead.name,
    'โทร: ' + lead.phone,
    lead.email && 'อีเมล: ' + lead.email,
    lead.message && '\n' + lead.message,
    !lead.emailOk && '\nหมายเหตุ: อีเมลส่งไม่ออก ให้เช็กการเชื่อม Gmail ใน EmailJS',
  ].filter(Boolean).join('\n');
  const failed = to.map((id) => UrlFetchApp.fetch('https://api.line.me/v2/bot/message/push', {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + token },
    payload: JSON.stringify({ to: id, messages: [{ type: 'text', text: text }] }),
    muteHttpExceptions: true,
  }).getResponseCode()).filter((code) => code !== 200);
  return failed.length ? 'ไม่สำเร็จ (' + failed.join(', ') + ')' : 'แจ้งแล้ว';
}

function getSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET);
  if (!sheet) {
    sheet = book.insertSheet(SHEET);
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

const clean = (v, max) => String(v == null ? '' : v).trim().slice(0, max);
// The apostrophe keeps the 0 in front of phone numbers and stops typed text from running as a formula
const asText = (v) => (v ? "'" + v : '');
const reply = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

/** Run this once from the editor: Google asks for permission, then a test row and a LINE message should appear. */
function ทดสอบ() {
  doPost({ postData: { contents: JSON.stringify({ name: 'ทดสอบระบบ', phone: '000-000-0000', message: 'ข้อความทดสอบ ไม่ใช่ลูกค้า', page: 'ทดสอบ', emailOk: true }) } });
}
