<script setup>
import NeboerAvatar from "@/assets/images/arisa_avatar.webp";
import StaffCard from "@/components/StaffCard.vue";

import lockoctAvatar from "@/assets/images/avatars/lockoct.webp";
import groundhogAvatar from "@/assets/images/avatars/groundhog.webp";
import wsbzAvatar from "@/assets/images/avatars/wsbz.webp";
import kruslAvatar from "@/assets/images/avatars/krusl.webp";
import ducksoftAvatar from "@/assets/images/avatars/ducksoft.webp";

const staffs = [
  {
    image: NeboerAvatar,
    name: "Neboer",
    description:
      "Neboer是灵动MC的现任OP，负责服务器的技术维护、插件维护、处理玩家请求等技术相关的事宜。",
  },
  {
    image: lockoctAvatar,
    name: "lockoct",
    description:
      "lockoct是灵动吉祥物，作为运营团队的一员参与决议服务器的重大事项。",
  },
  {
    image: wsbzAvatar,
    name: "wsbz",
    description: "wsbz是灵动MC的创始人兼上任OP，同时也是服务器的插件开发者。",
  },
  {
    image: groundhogAvatar,
    name: "Groundhog",
    description:
      "Groundhog是灵动MC的管理员，负责和玩家互动，与玩家接触并解决玩家遇到的问题。",
  },
  {
    image: kruslAvatar,
    name: "Krusl",
    description:
      "Krusl是灵动MC系统工程师，负责解决与操作系统、游戏优化、网络IO等相关的技术问题。",
  },
  {
    image: ducksoftAvatar,
    name: "Ducksoft",
    description:
      "Ducksoft是灵动MC工程师兼赞助人，他为服务器提供了高防高性能的实例，使举办大型派对成为可能。",
  },
];
</script>
<template>
  <div class="background">
    <div class="banner">灵动MC运营团队</div>
    <div class="card-list">
      <staff-card
        v-for="staff in staffs"
        :key="staff.name"
        :description="staff.description"
        :image="staff.image"
        :name="staff.name"
      />
    </div>
  </div>
</template>
<style scoped>
.background {
  display: flex;
  flex-direction: column;
  gap: 40px;
  width: 100%;
  min-height: 100vh;
  margin: 0;
  padding: 116px 24px 72px;
  box-sizing: border-box;
  overflow-x: hidden;
  background-image: linear-gradient(
      180deg,
      rgba(8, 12, 24, 0.72) 0%,
      rgba(10, 16, 30, 0.56) 42%,
      rgba(8, 12, 24, 0.34) 100%
    ),
    url("@/assets/images/background/minecraft-wallpaper-whatspaper-14.webp");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
.card-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 24px;
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
}
.banner {
  width: fit-content;
  margin: 0 auto;
  font-family: SansSerif, system-ui, sans-serif;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 800;
  letter-spacing: 0.04em;
  text-align: center;
  color: #f8fafc;
  text-shadow: 0 2px 18px rgba(0, 0, 0, 0.45);
}

@media (max-width: 700px) {
  .background {
    gap: 28px;
    padding: 96px 16px 56px;
  }
  .card-list {
    flex-direction: column;
    align-items: center;
    gap: 14px;
  }
  .banner {
    font-size: 2em;
  }
}
</style>
