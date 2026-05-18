/**
 * 現在開いているシートからメールアドレス(A列)と名前(B列)を取得する
 * （非表示の行はスキップする）
 */
function getGuestEmails() {
  const sheet = SpreadsheetApp.getActiveSheet();
  const lastRow = sheet.getLastRow();
  if (lastRow < 1) return [];

  // A列(1)から2列分（A列：アドレス、B列：名前）のデータを1行目から最終行まで取得
  const data = sheet.getRange(1, 1, lastRow, 2).getValues();
  const guests = [];
  const seenEmails = new Set();

  // 簡易的なメールアドレスの正規表現
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  for (let i = 0; i < data.length; i++) {
    const rowPosition = i + 1;

    // 行が手動で非表示にされているか、フィルタで非表示にされている場合はスキップ
    if (
      sheet.isRowHiddenByUser(rowPosition) ||
      sheet.isRowHiddenByFilter(rowPosition)
    ) {
      continue;
    }

    const email = String(data[i][0]).trim(); // A列：メールアドレス
    const name = String(data[i][1]).trim(); // B列：名前

    // 空白でなく、メールアドレスの形式に一致するものだけを抽出
    if (email && emailRegex.test(email)) {
      // メールアドレスの重複を排除
      if (!seenEmails.has(email)) {
        seenEmails.add(email);
        guests.push({ name: name, email: email });
      }
    }
  }

  return guests;
}
