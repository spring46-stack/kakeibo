<script setup>
// これまでのReact版と同じく、"?raw" でSPEC.mdの中身を文字列として読み込みます。
// Viteのこの機能はフレームワークを問わず(React/Vue共通で)使えます。
import specText from "../../SPEC.md?raw";

defineEmits(["close"]);
</script>

<template>
  <div class="modal-overlay" @click="$emit('close')">
    <div class="modal-panel" @click.stop>
      <div class="modal-header">
        <h2>仕様書</h2>
        <button class="modal-close" @click="$emit('close')" aria-label="閉じる">
          ×
        </button>
      </div>
      <pre class="modal-body">{{ specText }}</pre>
    </div>
  </div>
</template>
