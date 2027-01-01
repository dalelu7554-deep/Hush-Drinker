/**
 * HUSH 微醺島：Google Sheets Apps Script Webhook
 * 使用步驟：
 * 1. 開啟一份 Google 試算表 → 擴充功能 → Apps Script
 * 2. 貼上本程式碼 → 部署 → 新增部署 → 網頁應用程式（執行身分：我；誰可以存取：所有人）
 * 3. 複製部署後的 https://script.google.com/macros/s/.../exec 網址
 * 4. 貼入網頁中的「☁️ 雲端串接設定」或 index.html 的 CLOUD_DEFAULTS.googleSheetsUrl
 */
function doPost(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var data = JSON.parse(e.postData.contents);
  var sheetName = data.type === 'islander' ? 'Islanders' : 'PubCrawl';
  var sheet = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(
      data.type === 'islander'
        ? ['Timestamp', 'IslanderID', 'Nickname', 'Email', 'Phone', 'Avatar', 'FigureType', 'Vibe', 'Adult']
        : ['Timestamp', 'Action', 'BibNo', 'EventID', 'EventTitle', 'IslanderID', 'Nickname', 'Email', 'Phone', 'Division', 'Note']
    );
  }

  if (data.type === 'islander') {
    sheet.appendRow([
      new Date(),
      data.islander_id,
      data.nickname,
      data.email,
      data.phone || '',
      data.avatar,
      data.figure_type || 'male',
      data.vibe,
      data.is_adult
    ]);
  } else {
    sheet.appendRow([
      new Date(),
      data.action || 'register',
      data.bib_no,
      data.event_id,
      data.event_title,
      data.islander_id,
      data.nickname,
      data.email,
      data.phone || '',
      data.division,
      data.note || ''
    ]);
  }

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
