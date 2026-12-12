import { defineRouter } from '#q-app';
import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router';
import { authState, hasRole, initAuth } from 'src/services/auth';
import routes from './routes';

export default defineRouter(function () {
  const createHistory = import.meta.env.QUASAR_VUE_ROUTER_MODE === 'history' ? createWebHistory : createWebHashHistory;

  const router = createRouter({
    scrollBehavior: (to, from, saved) => {
      if (saved) return saved;
      // Filter changes on the same page keep the scroll position.
      if (to.path === from.path) return false;
      return { left: 0, top: 0 };
    },
    routes,
    history: createHistory(import.meta.env.QUASAR_VUE_ROUTER_BASE),
  });

  // Staff pages: wait for the restored session, then check the role ladder.
  // This is only navigation; firestore.rules is what actually protects data.
  router.beforeEach(async (to) => {
    const required = [...to.matched].reverse().find((r) => r.meta.role)?.meta.role;
    if (!required) return true;
    await initAuth();
    if (!authState.staff) return { name: 'admin-login', query: { redirect: to.fullPath } };
    if (!hasRole(required)) return { name: 'admin' };
    return true;
  });

  router.afterEach((to) => {
    const title = to.meta.title;
    document.title = title ? `${title}｜建中班聯會` : '建中班聯會｜臺北市立建國高級中學班聯會';
  });

  return router;
});
