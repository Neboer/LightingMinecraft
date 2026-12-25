import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../views/HomePage.vue";
import DocsPage from "@/views/DocsPage.vue";
import PhotoGallery from "../views/PhotoGallery.vue";
import AboutUs from "../views/AboutUs.vue";
import DocViewer from "@/components/DocViewer.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomePage,
    },
    {
      path: "/gallery",
      name: "gallery",
      component: PhotoGallery,
    },
    {
      path: "/about",
      name: "about",
      component: AboutUs,
    },
    {
      path: "/docs",
      name: "docs",
      redirect: "/docs/index",
      component: DocsPage,
      children: [
        {
          path: ":docName",
          name: "Document",
          component: DocViewer,
          props: true,
        },
      ],
    },
  ],
  // eslint-disable-next-line no-unused-vars
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) return { el: to.hash, behavior: "smooth" };
    return { top: 0 };
  },
});

export default router;
