<script setup>
import { computed } from "vue";
import { formatCurrency } from "../utils/format.js";

// このコンポーネントは「その月の収支データ」をそのまま受け取り、
// グラフに必要な集計(カテゴリごとの合計・割合)は自分自身のcomputedで行っています。
//
// これまでのReact版アプリでは、絞り込みや集計はすべて親コンポーネント(App.jsx)側で
// 行っていましたが、今回は「グラフ表示に必要な計算は、グラフ自身が知っていればよい」
// という考え方で、あえてこのコンポーネントの中に計算処理を持たせています。
// (両方とも正しい設計です。データを使うコンポーネントが1つだけなら、
//  そのコンポーネントの中で計算してしまう方がシンプルになることがあります)
const props = defineProps({
  transactions: { type: Array, required: true },
});

const breakdown = computed(() => {
  // 支出(expense)のみを対象にします。
  const expenses = props.transactions.filter((t) => t.type === "expense");

  // カテゴリ名をキーにした合計金額のオブジェクトを作ります。
  // 例: { "食費": 52000, "住居": 40000 }
  const totalsByCategory = {};
  for (const t of expenses) {
    totalsByCategory[t.category] = (totalsByCategory[t.category] || 0) + t.amount;
  }

  const entries = Object.entries(totalsByCategory).map(([category, amount]) => ({
    category,
    amount,
  }));

  // 金額が多い順に並べ替えます。
  entries.sort((a, b) => b.amount - a.amount);

  // 棒グラフの横幅を「最も金額が大きいカテゴリ」を100%とした割合で計算します。
  const maxAmount = entries.length > 0 ? entries[0].amount : 0;
  return entries.map((entry) => ({
    ...entry,
    widthPercent: maxAmount > 0 ? Math.round((entry.amount / maxAmount) * 100) : 0,
  }));
});
</script>

<template>
  <div class="category-chart">
    <h3 class="category-chart-title">カテゴリ別内訳(支出)</h3>

    <p v-if="breakdown.length === 0" class="empty-message">
      この月の支出記録はまだありません。
    </p>

    <ul v-else class="category-chart-list">
      <li v-for="item in breakdown" :key="item.category" class="category-chart-row">
        <span class="category-chart-label">{{ item.category }}</span>
        <div class="category-chart-bar-track">
          <div
            class="category-chart-bar-fill"
            :style="{ width: item.widthPercent + '%' }"
          ></div>
        </div>
        <span class="category-chart-amount">{{ formatCurrency(item.amount) }}</span>
      </li>
    </ul>
  </div>
</template>
