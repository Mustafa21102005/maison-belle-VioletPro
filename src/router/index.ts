import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import ServicesView from "@/views/ServicesView.vue";
import ContactView from "@/views/ContactView.vue";
import AboutView from "@/views/AboutView.vue";

const router = createRouter({
  history: createWebHistory(), // clean addresses, no "#"
  routes: [
    { path: "/", component: HomeView },
    { path: "/services", component: ServicesView },
    { path: "/contact", component: ContactView },
    { path: "/about", component: AboutView },
  ],
});

export default router;
