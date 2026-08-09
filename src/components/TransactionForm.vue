<script setup>
import { reactive, computed } from "vue";
import { getCategoriesByType } from "../utils/categories.js";
import { getTodayDateString } from "../utils/format.js";

const emit = defineEmits(["add-transaction"]);

// reactive() は、複数のプロパティを持つ「ひとかたまりのオブジェクト」を
// 状態(state)として扱いたいときに使います。
// 1つの値だけを扱う ref() と違い、reactive()で作ったオブジェクトは
// form.amount のように、プロパティに直接アクセスできます。
// (Reactでフォームの値をまとめて1つのuseStateオブジェクトで管理するのに近い書き方です)
const form = reactive({
  type: "expense",
  category: "食費",
  amount: "",
  date: getTodayDateString(),
  memo: "",
});

// 選択中の種別(収入/支出)に応じて、選べるカテゴリの一覧を切り替えます。
const categoryOptions = computed(() => getCategoriesByType(form.type));

// 「収入」「支出」を切り替えたときに、カテゴリの選択が
// 別の種別のものになったままにならないよう、一覧の先頭を選び直します。
function handleTypeChange(newType) {
  form.type = newType;
  form.category = getCategoriesByType(newType)[0];
}

function handleSubmit() {
  const amountNumber = Number(form.amount);

  // 数値になっていない、0円以下、日付が空、のいずれかなら記録しない簡単なチェックです。
  if (!form.date || !Number.isFinite(amountNumber) || amountNumber <= 0) {
    window.alert("日付と、1円以上の金額を入力してください。");
    return;
  }

  emit("add-transaction", {
    type: form.type,
    category: form.category,
    amount: amountNumber,
    date: form.date,
    memo: form.memo.trim(),
  });

  // 送信後、金額とメモだけ空に戻します(日付・種別・カテゴリは連続入力しやすいよう残します)。
  form.amount = "";
  form.memo = "";
}
</script>

<template>
  <form class="transaction-form" @submit.prevent="handleSubmit">
    <div class="type-toggle" role="group" aria-label="収入・支出の切り替え">
      <button
        type="button"
        class="type-toggle-button"
        :class="{ 'is-active': form.type === 'expense' }"
        @click="handleTypeChange('expense')"
      >
        支出
      </button>
      <button
        type="button"
        class="type-toggle-button"
        :class="{ 'is-active': form.type === 'income' }"
        @click="handleTypeChange('income')"
      >
        収入
      </button>
    </div>

    <div class="form-row">
      <label class="form-field">
        <span>日付</span>
        <input type="date" v-model="form.date" required />
      </label>

      <label class="form-field">
        <span>カテゴリ</span>
        <select v-model="form.category">
          <option v-for="c in categoryOptions" :key="c" :value="c">
            {{ c }}
          </option>
        </select>
      </label>
    </div>

    <div class="form-row">
      <label class="form-field">
        <span>金額(円)</span>
        <input
          type="number"
          v-model="form.amount"
          min="1"
          placeholder="1200"
          required
        />
      </label>

      <label class="form-field form-field-wide">
        <span>メモ(任意)</span>
        <input type="text" v-model="form.memo" placeholder="スーパーで買い物" />
      </label>
    </div>

    <button type="submit" class="submit-button">記録する</button>
  </form>
</template>
