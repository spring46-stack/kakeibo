// 金額を "¥1,200" のような、桁区切りのある表示形式に変換します。
// Intl.NumberFormat はJavaScript標準の機能で、通貨や数値の表示形式を
// 自分で文字列操作して組み立てるより、正確で読みやすいコードになります。
const currencyFormatter = new Intl.NumberFormat("ja-JP", {
  style: "currency",
  currency: "JPY",
});

export function formatCurrency(amount) {
  return currencyFormatter.format(amount);
}

// "2026-08-09" のような日付文字列を "8/9" のように短く表示するための関数です。
export function formatShortDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("ja-JP", { month: "numeric", day: "numeric" });
}

// "2026-08" のような年月文字列を "2026年8月" のように表示するための関数です。
export function formatMonthLabel(yearMonth) {
  const [year, month] = yearMonth.split("-");
  return `${year}年${Number(month)}月`;
}

// 今日の日付から "2026-08" のような年月文字列を作ります。
export function getCurrentYearMonth() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  return `${now.getFullYear()}-${month}`;
}

// 今日の日付から "2026-08-09" のような日付文字列を作ります(フォームの初期値に使用)。
export function getTodayDateString() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

// "2026-08" を基準に、1ヶ月前 / 1ヶ月後の年月文字列を計算します。
// direction には -1(前月) か 1(翌月) を渡します。
export function shiftYearMonth(yearMonth, direction) {
  const [year, month] = yearMonth.split("-").map(Number);
  // JavaScriptのDateは「月」を0始まり(0=1月)で扱うため、
  // 一度Dateオブジェクトに変換してから計算し、また文字列に戻しています。
  const date = new Date(year, month - 1 + direction, 1);
  const newMonth = String(date.getMonth() + 1).padStart(2, "0");
  return `${date.getFullYear()}-${newMonth}`;
}
