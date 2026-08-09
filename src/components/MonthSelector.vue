<script setup>
import { computed } from "vue";
import { formatMonthLabel } from "../utils/format.js";

// Vueのコンポーネントは、Reactの props に相当するものを defineProps で、
// 子から親へイベントを伝える(Reactでいう「関数をpropsとして渡す」)ためのものを
// defineEmits で宣言します。これらはVueが用意している専用の関数です。
const props = defineProps({
  currentMonth: {
    type: String, // 例: "2026-08"
    required: true,
  },
});

const emit = defineEmits(["prev", "next"]);

// computed は、Reactの useMemo に近いものです。
// currentMonth が変わるたびに、自動でラベルの文字列が作り直されます。
const monthLabel = computed(() => formatMonthLabel(props.currentMonth));
</script>

<template>
  <div class="month-selector">
    <button class="month-nav-button" @click="emit('prev')" aria-label="前月へ">
      ◀ 前月
    </button>
    <h2 class="month-label">{{ monthLabel }}</h2>
    <button class="month-nav-button" @click="emit('next')" aria-label="翌月へ">
      翌月 ▶
    </button>
  </div>
</template>
