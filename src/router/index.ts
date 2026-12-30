import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";

const router = createRouter({
  history: createWebHistory(), // clean addresses, no "#"
  routes: [
    { path: "/", component: HomeView },
    { path: "/contact", component: () => import("@/views/ContactView.vue") },
    { path: "/services", component: () => import("@/views/ServicesView.vue") },
    { path: "/about", component: () => import("@/views/AboutView.vue") },
    // matches any address that no route above matched
    { path: "/:pathMatch(.*)*", redirect: "/" },
  ],
});

export default router;
