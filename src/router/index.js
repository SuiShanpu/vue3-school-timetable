import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      component: () => import("@/views/Layout.vue"),
      children: [
        {
          path: "/timetable/v1",
          component: () => import("@/views/timetable/TimetableV1.vue"),
        },
        {
          path: "/timetable/v2",
          component: () => import("@/views/timetable/TimetableV2.vue"),
        },
        {
          path: "/timetable/v3",
          component: () => import("@/views/timetable/TimetableV3.vue"),
        },
      ]
    },
  ],
});

export default router;