import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      component: () => import("@/views/Layout.vue"),
      children: [
        {
          path: "",
          component: () => import("@/views/Home.vue"),
        },
        {
          path: "bad",
          component: () => import("@/views/CodingBad.vue"),
          children: [
            {
              path: "v1",
              component: () => import("@/views/coding-bad/TimetableV1.vue"),
            },
            {
              path: "v2",
              component: () => import("@/views/coding-bad/TimetableV2.vue"),
            },
            {
              path: "v3",
              component: () => import("@/views/coding-bad/TimetableV3.vue"),
            },
          ]
        },
        {
          path: "good",
          component: () => import("@/views/CodingGood.vue"),
          children: [
            {
              path: "v1",
              component: () => import("@/views/coding-bad/TimetableV1.vue"),
            },
            {
              path: "v2",
              component: () => import("@/views/coding-bad/TimetableV2.vue"),
            },
            {
              path: "v3",
              component: () => import("@/views/coding-bad/TimetableV3.vue"),
            },
          ]
        },
      ]
    },
  ],
});

export default router;