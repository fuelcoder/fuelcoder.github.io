import { createRouter, createWebHashHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import CodogView from "../views/CodogView.vue";
import CatcutView from "../views/CatcutView.vue";
import RoostimeView from "../views/RoostimeView.vue";

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
      meta: { pageKey: "home" },
    },
    {
      path: "/codog",
      name: "codog",
      component: CodogView,
      meta: { pageKey: "codog" },
    },
    {
      path: "/catcut",
      name: "catcut",
      component: CatcutView,
      meta: { pageKey: "catcut" },
    },
    {
      path: "/roostime",
      name: "roostime",
      component: RoostimeView,
      meta: { pageKey: "roostime" },
    },
    {
      path: "/:pathMatch(.*)*",
      redirect: "/",
    },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) {
      return { el: to.hash, behavior: "smooth", top: 64 };
    }
    return { top: 0 };
  },
});

export default router;
