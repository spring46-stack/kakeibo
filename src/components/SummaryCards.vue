<script setup>
import { formatCurrency } from "../utils/format.js";

defineProps({
  totalIncome: { type: Number, required: true },
  totalExpense: { type: Number, required: true },
  balance: { type: Number, required: true },
});
</script>

<template>
  <div class="summary-cards">
    <div class="summary-card is-income">
      <p class="summary-card-label">収入</p>
      <p class="summary-card-value">{{ formatCurrency(totalIncome) }}</p>
    </div>
    <div class="summary-card is-expense">
      <p class="summary-card-label">支出</p>
      <p class="summary-card-value">{{ formatCurrency(totalExpense) }}</p>
    </div>
    <div
      class="summary-card"
      :class="balance >= 0 ? 'is-positive' : 'is-negative'"
    >
      <p class="summary-card-label">収支</p>
      <p class="summary-card-value">
        {{ balance >= 0 ? "+" : "" }}{{ formatCurrency(balance) }}
      </p>
    </div>
  </div>
</template>
