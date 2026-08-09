import { createApp } from "vue";
import App from "./App.vue";
import "./style.css";

// Reactの ReactDOM.createRoot(...).render(<App />) に相当する部分です。
// createApp(App) で「Appコンポーネントを使ってアプリを作る」と宣言し、
// .mount("#app") で index.html の <div id="app"></div> に実際に描画します。
createApp(App).mount("#app");
