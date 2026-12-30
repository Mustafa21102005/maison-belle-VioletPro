import { createApp } from "vue";
import "./style.css";
import router from "./router";
import { loadUser } from "./api/auth";
import App from "./App.vue";

createApp(App).use(router).mount("#app");

loadUser(); // ask the API who is logged in
