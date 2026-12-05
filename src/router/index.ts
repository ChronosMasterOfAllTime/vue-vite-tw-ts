import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "overview",
      component: () => import("@/views/HelloWorld.vue"),
      meta: { title: "Overview" },
      props: {
        msg: "Hello Vue 3 + TypeScript + Vite + Tailwind CSS/UI + Pinia + Vue Router",
      },
    },
    {
      path: "/projects",
      name: "projects",
      component: () => import("@/views/Projects.vue"),
      meta: { title: "Projects" },
    },
    {
      path: "/activity",
      name: "activity",
      component: () => import("@/views/Activity.vue"),
      meta: { title: "Activity" },
    },
    {
      path: "/settings",
      name: "settings",
      component: () => import("@/views/Settings.vue"),
      meta: { title: "Settings" },
    },
  ],
});

export default router;
