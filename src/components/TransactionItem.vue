<script setup>
import { formatCurrency, formatShortDate } from "../utils/format.js";

const props = defineProps({
  transaction: { type: Object, required: true },
});

const emit = defineEmits(["delete"]);

function handleDelete() {
  const ok = window.confirm("この記録を削除します。よろしいですか？");
  if (ok) emit("delete", props.transaction.id);
}
</script>

<template>
  <li class="transaction-item" :class="`is-${transaction.type}`">
    <span class="transaction-date">{{ formatShortDate(transaction.date) }}</span>
    <span class="transaction-category">{{ transaction.category }}</span>
    <span class="transaction-memo">{{ transaction.memo }}</span>
    <span class="transaction-amount">
      {{ transaction.type === "income" ? "+" : "-" }}{{ formatCurrency(transaction.amount) }}
    </span>
    <button class="transaction-delete" @click="handleDelete" aria-label="削除">
      削除
    </button>
  </li>
</template>
