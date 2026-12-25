<script setup>
const props = defineProps(["name", "description", "image"]);
</script>
<template>
  <article class="staff-card">
    <div class="image-box">
      <img :src="props.image" :alt="`${props.name} 的头像`" class="avatar" />
    </div>
    <div class="text">
      <h3 class="text-head">{{ props.name }}</h3>
      <p class="description">{{ props.description }}</p>
    </div>
  </article>
</template>
<style scoped>
.staff-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 18px;
  width: 380px;
  max-width: 100%;
  padding: 20px 22px;
  box-sizing: border-box;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 16px;
  background: rgba(15, 23, 42, 0.58);
  -webkit-backdrop-filter: blur(14px) saturate(130%);
  backdrop-filter: blur(14px) saturate(130%);
  box-shadow: 0 10px 30px rgba(2, 6, 23, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
  color: #f8fafc;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.35s ease, box-shadow 0.35s ease, background-color 0.35s ease;
  will-change: transform;
}
.staff-card:hover {
  transform: translateY(-6px);
  border-color: rgba(148, 197, 255, 0.55);
  background-color: rgba(15, 23, 42, 0.7);
  box-shadow: 0 18px 42px rgba(2, 6, 23, 0.5),
    0 0 0 1px rgba(148, 197, 255, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.12);
}
.image-box {
  flex: 0 0 76px;
  width: 76px;
  height: 76px;
  overflow: hidden;
  border: 2px solid rgba(255, 255, 255, 0.22);
  border-radius: 50%;
  box-shadow: 0 4px 14px rgba(2, 6, 23, 0.45);
  transition: border-color 0.35s ease, box-shadow 0.35s ease;
}
.staff-card:hover .image-box {
  border-color: rgba(148, 197, 255, 0.7);
  box-shadow: 0 6px 18px rgba(59, 130, 246, 0.28);
}
.avatar {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}
.staff-card:hover .avatar {
  transform: scale(1.08);
}
.text {
  flex: 1;
  min-width: 0;
}
.text-head {
  margin: 0 0 6px;
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: 0.01em;
  color: #f8fafc;
}
.description {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.65;
  color: #cbd5e1;
}

@media (max-width: 700px) {
  .staff-card {
    width: 100%;
    gap: 14px;
    padding: 16px;
  }
  .image-box {
    flex-basis: 60px;
    width: 60px;
    height: 60px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .staff-card,
  .image-box,
  .avatar {
    transition: none;
  }
  .staff-card:hover {
    transform: none;
  }
  .staff-card:hover .avatar {
    transform: none;
  }
}
</style>
