/**
 * スプレッドシートを開いた時にカスタムメニューを追加する
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("追加機能")
    .addItem("予定を作成", "showDialog")
    .addToUi();
}

/**
 * 入力・プレビュー用のダイアログを表示する
 */
function showDialog() {
  const html = HtmlService.createHtmlOutputFromFile("index")
    .setWidth(450)
    .setHeight(550);
  SpreadsheetApp.getUi().showModalDialog(html, "カレンダー予定の作成と招待");
}

/**
 * ユーザーがアクセス可能なカレンダー一覧を取得する
 */
function getCalendars() {
  const calendars = CalendarApp.getAllCalendars();
  return calendars.map((cal) => {
    return {
      id: cal.getId(),
      name: cal.getName(),
    };
  });
}
