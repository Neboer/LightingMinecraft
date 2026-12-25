<script setup>
import full_gallery from "@/assets/images/gallery/gallery.json";
import full_gallery_files from "@/assets/images/gallery/gallery_files.json";

import GalleryFrame from "@/components/GalleryFrame.vue";
import { imageBedPrefix, useImageBed } from "@/config.json";
import lightGallery from "lightgallery";
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgZoom from "lightgallery/plugins/zoom";

// 新增：本地图片引入与处理
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

const galleryEl = ref(null);
let galleryInstance;

onMounted(() => {
  galleryInstance = lightGallery(galleryEl.value, {
    speed: 500,
    plugins: [lgThumbnail, lgZoom],
  });
});

onBeforeUnmount(() => {
  galleryInstance?.destroy();
});

let galleryData = computed(() => []);
if (!useImageBed) {
  // 动态引入 ori 和 thumbnail 文件夹下的所有图片
  const oriImages = import.meta.glob("@/assets/images/gallery/ori/*", {
    eager: true,
    import: "default",
  });
  const thumbImages = import.meta.glob("@/assets/images/gallery/thumbnail/*", {
    eager: true,
    import: "default",
  });

  // 以 ori 文件夹中的图片文件名为准
  galleryData = computed(() => {
    return Object.keys(oriImages).map((oriPath) => {
      const fileName = oriPath.split("/").pop();
      const thumbPath = Object.keys(thumbImages).find((t) =>
        t.endsWith("/" + fileName)
      );
      const meta = full_gallery_files[fileName] || {};
      return {
        full: oriImages[oriPath],
        thumbnail: thumbPath ? thumbImages[thumbPath] : oriImages[oriPath],
        title: meta.title || fileName,
        description: meta.description || "",
      };
    });
  });
}
</script>

<template>
  <div class="stretch-screen">
    <header class="page-header">
      <h2 class="title">灵动MC风景画廊</h2>
      <p class="subtitle">记录灵动MC世界的每一处风景</p>
    </header>
    <div ref="galleryEl" class="viewer">
      <template v-if="useImageBed">
        <gallery-frame
          v-for="(image_info, index) in full_gallery"
          :key="index"
          :description="image_info.description"
          :title="image_info.title"
          :full="imageBedPrefix + image_info.full"
          :thumbnail="imageBedPrefix + image_info.thumbnail"
        ></gallery-frame>
      </template>
      <template v-else>
        <gallery-frame
          v-for="(image_info, index) in galleryData"
          :key="index"
          :description="image_info.description"
          :title="image_info.title"
          :full="image_info.full"
          :thumbnail="image_info.thumbnail"
        ></gallery-frame>
      </template>
    </div>
  </div>
</template>
<style>
@import "lightgallery/css/lightgallery.css";
@import "lightgallery/css/lg-thumbnail.css";
@import "lightgallery/css/lg-zoom.css";
</style>

<style scoped>
.stretch-screen {
  min-height: 100%;
  background-image: linear-gradient(
      to bottom,
      rgba(0, 0, 0, 0.45),
      rgba(0, 0, 0, 0.25)
    ),
    url("@/assets/images/background/wood_planks.jpg");
  background-position: center;
  background-repeat: repeat;
  background-size: cover;
  padding: 116px 24px 64px;
  box-sizing: border-box;
}

.page-header {
  max-width: 1280px;
  margin: 0 auto 32px;
  padding: 0 4px;
  text-align: center;
}

.title {
  margin: 0;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: 0.02em;
  color: #fff;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.35);
}

.subtitle {
  margin: 10px auto 0;
  font-size: clamp(0.9rem, 1.4vw, 1.05rem);
  font-weight: 400;
  color: rgba(255, 255, 255, 0.82);
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.3);
}

.viewer {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
  max-width: 1280px;
  margin: 0 auto;
}

@media (min-width: 900px) {
  .viewer {
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 24px;
  }
}

@media (max-width: 600px) {
  .stretch-screen {
    padding: 96px 14px 48px;
  }

  .viewer {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
</style>
