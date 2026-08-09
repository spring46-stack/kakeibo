// これまでのタスク帳・メモ帳と同じ考え方で、
// 「保存の仕組み」をApp.vueから切り離しています。

const STORAGE_KEY = "kakeibo-app-transactions";

export function loadTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error("収支データの読み込みに失敗しました:", error);
    return [];
  }
}

export function saveTransactions(transactions) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch (error) {
    console.error("収支データの保存に失敗しました:", error);
  }
}
