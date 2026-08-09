<script setup>
import TransactionItem from "./TransactionItem.vue";

defineProps({
  transactions: { type: Array, required: true },
});

// 子(TransactionItem)から上がってきた delete イベントを、
// そのままさらに親(App.vue)へ中継しています。
// このように、複数の階層をまたいでイベントを伝えることを
// 「イベントのバブリング(橋渡し)」と呼ぶことがあります。
const emit = defineEmits(["delete-transaction"]);
</script>

<template>
  <ul v-if="transactions.length > 0" class="transaction-list">
    <TransactionItem
      v-for="t in transactions"
      :key="t.id"
      :transaction="t"
      @delete="(id) => emit('delete-transaction', id)"
    />
  </ul>
  <p v-else class="empty-message">この月の記録はまだありません。</p>
</template>
