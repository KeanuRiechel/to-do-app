import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue"
import TodoApp from "@/views/To-doApp.vue"

const routes = [
  { path: "/home", component: HomeView},
  { path: "/To-doApp", component: TodoApp}
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;