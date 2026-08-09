// カテゴリを自由入力(テキスト欄)にせず、あらかじめ決めた一覧から選ぶ方式にしています。
// 理由: 自由入力だと「食費」と「食料品」のような表記ゆれが起き、
// カテゴリ別に集計するときに別々のカテゴリとして扱われてしまうためです。

export const INCOME_CATEGORIES = ["給与", "副業", "その他収入"];

export const EXPENSE_CATEGORIES = [
  "食費",
  "住居",
  "交通費",
  "日用品",
  "娯楽",
  "医療",
  "その他支出",
];

// 収支の種別(type)に応じて、対応するカテゴリ一覧を返す関数です。
export function getCategoriesByType(type) {
  return type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
}
