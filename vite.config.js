import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// ReactではプラグインがVueプラグインに変わっただけで、考え方は同じです。
// 「.vue というファイル形式を扱えるようにする」ためのプラグインです。
export default defineConfig({
  plugins: [vue()],
});
