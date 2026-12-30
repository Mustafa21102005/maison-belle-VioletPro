import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";

const router = createRouter({
  history: createWebHistory(), // clean addresses, no "#"
  routes: [
    { path: "/", component: HomeView, meta: { title: "Home" } },
    {
      path: "/services",
      component: () => import("@/views/ServicesView.vue"),
      meta: { title: "Services" },
    },
    {
      path: "/about",
      component: () => import("@/views/AboutView.vue"),
      meta: { title: "About" },
    },
    {
      path: "/contact",
      component: () => import("@/views/ContactView.vue"),
      meta: { title: "Contact" },
    },
    {
      path: "/login",
      component: () => import("@/views/LoginView.vue"),
      meta: { title: "Login" },
    },
    {
      path: "/register",
      component: () => import("@/views/RegisterView.vue"),
      meta: { title: "Register" },
    },
    // matches any address that no route above matched
    { path: "/:pathMatch(.*)*", redirect: "/" },
  ],
});

// runs after every page change; "to" is the page you arrived on
router.afterEach((to) => {
  document.title = `Maison Belle | ${to.meta.title}`; // sets the tab's text
});

export default router;
