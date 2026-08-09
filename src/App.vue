<script setup>
import { ref, computed, watch } from "vue";
import MonthSelector from "./components/MonthSelector.vue";
import SummaryCards from "./components/SummaryCards.vue";
import TransactionForm from "./components/TransactionForm.vue";
import TransactionList from "./components/TransactionList.vue";
import CategoryChart from "./components/CategoryChart.vue";
import SpecModal from "./components/SpecModal.vue";
import { loadTransactions, saveTransactions } from "./utils/storage.js";
import { getCurrentYearMonth, shiftYearMonth } from "./utils/format.js";

// ---- 状態(state)の定義 ----
// Vueの ref() は、Reactの useState に近いものです。
// 大きく違うのは、値を読み書きするときに ".value" を付ける必要がある点です
// (テンプレート内では自動的に外されるので ".value" は不要です)。

// transactions: 全収支記録の配列
const transactions = ref(loadTransactions());

// currentMonth: 今表示している月。"2026-08" のような文字列
const currentMonth = ref(getCurrentYearMonth());

const isSpecOpen = ref(false);

// transactions の中身が変わるたびに、自動でlocalStorageへ保存します。
// Reactの useEffect(() => {...}, [notes]) に相当する仕組みです。
// ただしVueの watch は、配列やオブジェクトの「中身」の変化を検知するために
// 第3引数で { deep: true } を明示する必要があります
// (Reactのuseffectは配列の中身までは自動で見てくれないため、
//  そもそも新しい配列を作って置き換える書き方をしていました。考え方の違いが分かる箇所です)。
watch(
  transactions,
  (newTransactions) => {
    saveTransactions(newTransactions);
  },
  { deep: true }
);

// ---- CRUD操作 ----

function handleAddTransaction(payload) {
  transactions.value = [
    {
      id: crypto.randomUUID(),
      ...payload,
    },
    ...transactions.value,
  ];
}

function handleDeleteTransaction(id) {
  transactions.value = transactions.value.filter((t) => t.id !== id);
}

function goPrevMonth() {
  currentMonth.value = shiftYearMonth(currentMonth.value, -1);
}

function goNextMonth() {
  currentMonth.value = shiftYearMonth(currentMonth.value, 1);
}

// ---- 集計(computed) ----
// computed は、依存する値(ここでは transactions と currentMonth)が変わった時だけ
// 自動的に再計算されます。Reactの useMemo と同じ役割です。

// 選択中の月の記録だけを取り出したもの
const monthlyTransactions = computed(() =>
  transactions.value
    .filter((t) => t.date.startsWith(currentMonth.value))
    .sort((a, b) => new Date(b.date) - new Date(a.date))
);

const totalIncome = computed(() =>
  monthlyTransactions.value
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0)
);

const totalExpense = computed(() =>
  monthlyTransactions.value
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0)
);

const balance = computed(() => totalIncome.value - totalExpense.value);
</script>

<template>
  <div class="page">
    <header class="header">
      <h1 class="app-title">家計簿</h1>
    </header>

    <MonthSelector
      :current-month="currentMonth"
      @prev="goPrevMonth"
      @next="goNextMonth"
    />

    <SummaryCards
      :total-income="totalIncome"
      :total-expense="totalExpense"
      :balance="balance"
    />

    <main class="main-grid">
      <section class="left-column">
        <TransactionForm @add-transaction="handleAddTransaction" />
        <TransactionList
          :transactions="monthlyTransactions"
          @delete-transaction="handleDeleteTransaction"
        />
      </section>

      <section class="right-column">
        <CategoryChart :transactions="monthlyTransactions" />
      </section>
    </main>

    <footer class="footer">
      <button class="spec-link" @click="isSpecOpen = true">仕様書を見る</button>
    </footer>

    <SpecModal v-if="isSpecOpen" @close="isSpecOpen = false" />
  </div>
</template>
