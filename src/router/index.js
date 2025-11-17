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
          component: () => import("@/views/home/Home.vue"),
        },
        {
          path: "/home",
          component: () => import("@/views/home/Home.vue"),
        },
        {
          path: "/example",
          component: () => import("@/views/example/Example.vue"),
          children: [
            {
              path: "",
              redirect: "/example/home",
            },
            {
              path: "home",
              component: () => import("@/views/home/Home.vue"),
            },
            {
              path: "bad",
              children: [
                {
                  path: "v1",
                  component: () => import("@/views/example/coding-bad/TimetableV1.vue"),
                },
                {
                  path: "v2",
                  component: () => import("@/views/example/coding-bad/TimetableV2.vue"),
                },
                {
                  path: "v3",
                  component: () => import("@/views/example/coding-bad/TimetableV3.vue"),
                },
              ]
            },
            {
              path: "good",
              children: [
                {
                  path: "v1",
                  component: () => import("@/views/example/coding-bad/TimetableV1.vue"),
                },
                {
                  path: "v2",
                  component: () => import("@/views/example/coding-bad/TimetableV1.vue"),
                },
                {
                  path: "v3",
                  component: () => import("@/views/example/coding-bad/TimetableV1.vue"),
                },
              ]
            },
          ]
        },
      ]
    },
  ],
});

export default router;