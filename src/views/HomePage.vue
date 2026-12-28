<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import Museum4K from "@/assets/images/background/Museum_4K_low.mp4";
import Museum1080P from "@/assets/images/background/Museum_1080P_low.mp4";
import MuseumMobile from "@/assets/images/background/Museum_1080P_low_col.mp4";
import MuseumWebp from "@/assets/images/background/Museum.webp";

const features = [
  {
    title: "高性能的服务器",
    description:
      "依托赞助团队支持的华为云高性能实例，为每一次探索与建造提供稳定流畅的体验。",
    icon: ["fas", "server"],
    tone: "sky",
  },
  {
    title: "热心专业的团队",
    description:
      "六年公益开服与运维经验，精通软件、网站、运维与 Minecraft 开发，随时帮你解决问题。",
    icon: ["fas", "users"],
    tone: "violet",
  },
  {
    title: "保护你的一切",
    description:
      "自主开发的多重插件守护每一份建筑与心血，完整的用户协议保障你的创造与所有权。",
    icon: ["fas", "shield-halved"],
    tone: "emerald",
  },
  {
    title: "活跃的玩家社区",
    description:
      "来自全国各地乃至世界范围内的伙伴，群内随时都能找到志同道合的朋友一起开玩。",
    icon: ["fas", "comments"],
    tone: "amber",
  },
  {
    title: "丰富多彩的活动",
    description:
      "庆典、派对与玩家自发策划的活动轮番上演，让方块世界里的每一天都有新鲜感。",
    icon: ["fas", "calendar-days"],
    tone: "rose",
  },
  {
    title: "纯粹的多人原版生存",
    description:
      "不堆砌花哨插件，建筑党、生电大佬与生存专家都能在这里找到属于自己的角色。",
    icon: ["fas", "cube"],
    tone: "teal",
  },
];

function getVideoForWidth() {
  if (typeof window === "undefined") {
    return Museum1080P;
  }

  const width = window.innerWidth;
  if (width >= 3840) {
    return Museum4K;
  }
  if (width >= 500) {
    return Museum1080P;
  }
  return MuseumMobile;
}

const currentVideo = ref(getVideoForWidth());
const copiedStatus = ref({});
const copyTimers = new Map();

function setVideoBasedOnDevice() {
  currentVideo.value = getVideoForWidth();
}

function handleResize() {
  setVideoBasedOnDevice();
}

onMounted(() => {
  window.addEventListener("resize", handleResize);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", handleResize);
  copyTimers.forEach((timer) => clearTimeout(timer));
  copyTimers.clear();
});

async function copyToClipboard(content, key) {
  try {
    await navigator.clipboard.writeText(content);
    copiedStatus.value[key] = true;
    clearTimeout(copyTimers.get(key));
    copyTimers.set(
      key,
      setTimeout(() => {
        copiedStatus.value[key] = false;
        copyTimers.delete(key);
      }, 1800),
    );
  } catch (e) {
    console.error("复制失败:", e);
  }
}
</script>

<template>
  <div class="home-page">
    <div id="background-video-container" aria-hidden="true">
      <img :src="MuseumWebp" alt="" class="video-poster" />
      <video
        :src="currentVideo"
        class="background-video"
        loop
        disableremoteplayback
        disablepictureinpicture
        autoplay
        playsinline
        muted
      />
      <div class="overlay" />
    </div>

    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-inner">
        <p class="hero-eyebrow">
          <font-awesome-icon
            :icon="['fas', 'heart']"
            class="hero-eyebrow__icon"
            aria-hidden="true"
          />
          由玩家共建的公益社区
        </p>
        <h1 id="hero-title" class="hero-title">
          灵动<span class="hero-title__accent">Minecraft</span>
        </h1>
        <p class="hero-subtitle">
          一个<strong>有爱</strong>的公益 Minecraft 服务器社区
        </p>
        <div class="hero-actions">
          <button
            type="button"
            class="btn btn-primary"
            :class="{ 'is-copied': copiedStatus.server }"
            @click="copyToClipboard('ldmc.neboer.site', 'server')"
          >
            <font-awesome-icon
              :icon="['fas', copiedStatus.server ? 'check' : 'copy']"
              aria-hidden="true"
            />
            {{ copiedStatus.server ? "已复制服务器地址" : "复制服务器地址" }}
          </button>
          <a
            class="btn btn-primary"
            href="https://ldmc-bluemap.neboer.site/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <font-awesome-icon
              :icon="['fas', 'map']"
              aria-hidden="true"
            />
            BlueMap 地图
            <font-awesome-icon
              :icon="['fas', 'up-right-from-square']"
              class="btn__external"
              aria-hidden="true"
            />
          </a>
          <a
            class="btn btn-secondary"
            href="https://ldmc-skin.neboer.site"
            target="_blank"
            rel="noopener noreferrer"
          >
            <font-awesome-icon
              :icon="['fas', 'right-to-bracket']"
              aria-hidden="true"
            />
            登录/注册
            <font-awesome-icon
              :icon="['fas', 'up-right-from-square']"
              class="btn__external"
              aria-hidden="true"
            />
          </a>
        </div>
        <div class="hero-meta">
          <span class="hero-meta__pill">
            <font-awesome-icon
              :icon="['fas', 'server']"
              class="hero-meta__server"
              aria-hidden="true"
            />
            ldmc.neboer.site
          </span>
          <span class="hero-meta__pill">
            <font-awesome-icon
              :icon="['fab', 'java']"
              class="hero-meta__java"
              aria-hidden="true"
            />
            Minecraft 26.3 Java
          </span>
        </div>
      </div>
      <a
        class="scroll-cue"
        href="#choose"
        aria-label="向下浏览，了解选择灵动的理由"
      >
        <span>向下探索</span>
        <font-awesome-icon
          :icon="['fas', 'chevron-down']"
          class="scroll-cue__icon"
          aria-hidden="true"
        />
      </a>
    </section>

    <main class="content">
      <section
        id="choose"
        class="section choose"
        aria-labelledby="choose-title"
      >
        <div class="container">
          <header class="section-header">
            <span class="eyebrow">
              <font-awesome-icon :icon="['fas', 'heart']" aria-hidden="true" />
              为什么选择我们
            </span>
            <h2 id="choose-title" class="section-title">选择灵动</h2>
            <p class="section-desc">
              不只是一个 Minecraft 服务器，更是我们的第二故乡。
            </p>
          </header>

          <div class="feature-grid">
            <article
              v-for="feature in features"
              :key="feature.title"
              class="feature-card"
              :class="`tone-${feature.tone}`"
            >
              <span class="icon-badge">
                <font-awesome-icon :icon="feature.icon" aria-hidden="true" />
              </span>
              <h3>{{ feature.title }}</h3>
              <p>{{ feature.description }}</p>
            </article>
          </div>
        </div>
      </section>

      <section id="join" class="section join" aria-labelledby="join-title">
        <div class="container">
          <header class="section-header">
            <span class="eyebrow eyebrow--emerald">
              <font-awesome-icon :icon="['fas', 'rocket']" aria-hidden="true" />
              快速开始
            </span>
            <h2 id="join-title" class="section-title">加入灵动</h2>
            <p class="section-desc">
              复制服务器地址，启动游戏，与我们一起开启下一段原版生存旅程。
            </p>
          </header>

          <div class="info-grid">
            <button
              type="button"
              class="info-card info-card--action tone-sky"
              :class="{ 'is-copied': copiedStatus.server }"
              @click="copyToClipboard('ldmc.neboer.site', 'server')"
            >
              <span class="info-card__top">
                <span class="icon-badge">
                  <font-awesome-icon
                    :icon="['fas', 'server']"
                    aria-hidden="true"
                  />
                </span>
                <span
                  class="copy-chip"
                  :class="{ 'is-copied': copiedStatus.server }"
                  aria-live="polite"
                >
                  <font-awesome-icon
                    :icon="['fas', copiedStatus.server ? 'check' : 'copy']"
                    aria-hidden="true"
                  />
                  {{ copiedStatus.server ? "已复制" : "点击复制" }}
                </span>
              </span>
              <span class="info-card__label">服务器地址 (Java 版)</span>
              <span class="info-card__value">ldmc.neboer.site</span>
              <span class="info-card__hint">
                {{
                  copiedStatus.server
                    ? "服务器地址已复制到剪贴板"
                    : "点击卡片复制服务器地址"
                }}
              </span>
            </button>

            <button
              type="button"
              class="info-card info-card--action tone-violet"
              :class="{ 'is-copied': copiedStatus.server6 }"
              @click="copyToClipboard('ldmc6.neboer.site', 'server6')"
            >
              <span class="info-card__top">
                <span class="icon-badge">
                  <font-awesome-icon
                    :icon="['fas', 'server']"
                    aria-hidden="true"
                  />
                </span>
                <span
                  class="copy-chip"
                  :class="{ 'is-copied': copiedStatus.server6 }"
                  aria-live="polite"
                >
                  <font-awesome-icon
                    :icon="['fas', copiedStatus.server6 ? 'check' : 'copy']"
                    aria-hidden="true"
                  />
                  {{ copiedStatus.server6 ? "已复制" : "点击复制" }}
                </span>
              </span>
              <span class="info-card__label">服务器地址 (IPv6)</span>
              <span class="info-card__value">ldmc6.neboer.site</span>
              <span class="info-card__hint">
                {{
                  copiedStatus.server6
                    ? "IPv6 服务器地址已复制到剪贴板"
                    : "点击卡片复制 IPv6 服务器地址"
                }}
              </span>
            </button>

            <button
              type="button"
              class="info-card info-card--action tone-sky"
              :class="{ 'is-copied': copiedStatus.sheffy }"
              @click="
                copyToClipboard('ldmc-sheffy.neboer.site:25575', 'sheffy')
              "
            >
              <span class="info-card__top">
                <span class="icon-badge">
                  <font-awesome-icon
                    :icon="['fas', 'server']"
                    aria-hidden="true"
                  />
                </span>
                <span
                  class="copy-chip"
                  :class="{ 'is-copied': copiedStatus.sheffy }"
                  aria-live="polite"
                >
                  <font-awesome-icon
                    :icon="['fas', copiedStatus.sheffy ? 'check' : 'copy']"
                    aria-hidden="true"
                  />
                  {{ copiedStatus.sheffy ? "已复制" : "点击复制" }}
                </span>
              </span>
              <span class="info-card__label">备用地址 (IPv4)</span>
              <span class="info-card__value">ldmc-sheffy.neboer.site:25575</span>
              <span class="info-card__hint">
                {{
                  copiedStatus.sheffy
                    ? "备用 IPv4 地址已复制到剪贴板"
                    : "点击卡片复制备用 IPv4 地址"
                }}
              </span>
            </button>

            <button
              type="button"
              class="info-card info-card--action tone-violet"
              :class="{ 'is-copied': copiedStatus.sheffy6 }"
              @click="
                copyToClipboard('ldmc-sheffy6.neboer.site:25575', 'sheffy6')
              "
            >
              <span class="info-card__top">
                <span class="icon-badge">
                  <font-awesome-icon
                    :icon="['fas', 'server']"
                    aria-hidden="true"
                  />
                </span>
                <span
                  class="copy-chip"
                  :class="{ 'is-copied': copiedStatus.sheffy6 }"
                  aria-live="polite"
                >
                  <font-awesome-icon
                    :icon="['fas', copiedStatus.sheffy6 ? 'check' : 'copy']"
                    aria-hidden="true"
                  />
                  {{ copiedStatus.sheffy6 ? "已复制" : "点击复制" }}
                </span>
              </span>
              <span class="info-card__label">备用地址 (IPv6)</span>
              <span class="info-card__value">ldmc-sheffy6.neboer.site:25575</span>
              <span class="info-card__hint">
                {{
                  copiedStatus.sheffy6
                    ? "备用 IPv6 地址已复制到剪贴板"
                    : "点击卡片复制备用 IPv6 地址"
                }}
              </span>
            </button>

            <a
              class="info-card info-card--action tone-emerald"
              href="https://ldmc-bluemap.neboer.site/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="info-card__top">
                <span class="icon-badge">
                  <font-awesome-icon
                    :icon="['fas', 'map']"
                    aria-hidden="true"
                  />
                </span>
                <span class="copy-chip">
                  <font-awesome-icon
                    :icon="['fas', 'up-right-from-square']"
                    aria-hidden="true"
                  />
                  打开地图
                </span>
              </span>
              <span class="info-card__label">在线地图 (BlueMap)</span>
              <span class="info-card__value">ldmc-bluemap.neboer.site</span>
              <span class="info-card__hint">点击查看实时世界与公开地标</span>
            </a>

            <div class="info-card info-card--static tone-emerald">
              <span class="info-card__top">
                <span class="icon-badge">
                  <font-awesome-icon
                    :icon="['fab', 'java']"
                    aria-hidden="true"
                  />
                </span>
                <span class="copy-chip copy-chip--static">
                  <font-awesome-icon
                    :icon="['fas', 'cube']"
                    aria-hidden="true"
                  />
                  原版生存
                </span>
              </span>
              <span class="info-card__label">游戏版本</span>
              <span class="info-card__value">Minecraft 26.3 Java</span>
              <span class="info-card__hint">使用 Java 客户端即可加入</span>
            </div>

            <button
              type="button"
              class="info-card info-card--action tone-amber"
              :class="{ 'is-copied': copiedStatus.qq }"
              @click="copyToClipboard('239434096', 'qq')"
            >
              <span class="info-card__top">
                <span class="icon-badge">
                  <font-awesome-icon
                    :icon="['fab', 'qq']"
                    aria-hidden="true"
                  />
                </span>
                <span
                  class="copy-chip"
                  :class="{ 'is-copied': copiedStatus.qq }"
                  aria-live="polite"
                >
                  <font-awesome-icon
                    :icon="['fas', copiedStatus.qq ? 'check' : 'copy']"
                    aria-hidden="true"
                  />
                  {{ copiedStatus.qq ? "已复制" : "点击复制" }}
                </span>
              </span>
              <span class="info-card__label">QQ 交流群</span>
              <span class="info-card__value">239434096</span>
              <span class="info-card__hint">
                {{
                  copiedStatus.qq
                    ? "群号已复制到剪贴板"
                    : "点击卡片复制群号"
                }}
              </span>
            </button>
          </div>

          <div class="join-banner">
            <div class="join-banner__text">
              <h3>准备好开始你的灵动之旅了吗？</h3>
              <p>
                前往账号中心完成登录或注册，即可使用 Java
                客户端加入服务器。
              </p>
            </div>
            <a
              class="btn btn-primary"
              href="https://ldmc-skin.neboer.site"
              target="_blank"
              rel="noopener noreferrer"
            >
              <font-awesome-icon
                :icon="['fas', 'right-to-bracket']"
                aria-hidden="true"
              />
              登录/注册
              <font-awesome-icon
                :icon="['fas', 'up-right-from-square']"
                class="btn__external"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>

      <footer class="footer">
        <div class="container footer__inner">
          <div class="footer__brand">
            <font-awesome-icon
              :icon="['fas', 'heart']"
              class="footer__heart"
              aria-hidden="true"
            />
            灵动Minecraft
          </div>
          <nav class="footer__nav" aria-label="页脚导航">
            <a href="#choose">选择灵动</a>
            <router-link :to="{ name: 'gallery' }">摄影画廊</router-link>
            <router-link :to="{ name: 'about' }">关于我们</router-link>
            <a href="/docs/">帮助文档</a>
          </nav>
          <p class="footer__copy">有爱的公益 Minecraft 服务器社区</p>
        </div>
      </footer>
    </main>
  </div>
</template>

<style scoped>
.home-page {
  --ink: #0f172a;
  --ink-soft: #334155;
  --muted: #64748b;
  --line: rgba(148, 163, 184, 0.22);
  position: relative;
  min-height: 100vh;
  min-height: 100svh;
  overflow-x: clip;
  color: var(--ink);
  font-family:
    "Inter", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei",
    "Noto Sans SC", system-ui, -apple-system, "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

.home-page *,
.home-page *::before,
.home-page *::after {
  box-sizing: border-box;
}

/* ---------- Fixed video background ---------- */
#background-video-container {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: -10;
  pointer-events: none;
  background: #050b16;
}

.video-poster,
.background-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.video-poster {
  z-index: 1;
}

.background-video {
  z-index: 2;
}

.overlay {
  position: absolute;
  inset: 0;
  z-index: 3;
  background:
    radial-gradient(
      ellipse 60% 45% at 50% 32%,
      rgba(52, 211, 153, 0.14),
      transparent 70%
    ),
    radial-gradient(
      ellipse 90% 70% at 50% 45%,
      transparent 35%,
      rgba(2, 6, 23, 0.5) 100%
    ),
    linear-gradient(
      180deg,
      rgba(3, 8, 18, 0.55) 0%,
      rgba(3, 8, 18, 0.38) 40%,
      rgba(3, 8, 18, 0.85) 100%
    );
}

/* ---------- Hero ---------- */
.hero {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  min-height: 100svh;
  padding: clamp(96px, 13vh, 136px) 24px clamp(24px, 4vh, 40px);
  text-align: center;
}

.hero-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: min(100%, 880px);
  margin-top: auto;
  margin-bottom: auto;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.1);
  color: #ecfdf5;
  font-size: clamp(0.8rem, 1.4vw, 0.9rem);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: 0.06em;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 10px 28px rgba(2, 6, 23, 0.2);
}

.hero-eyebrow__icon {
  color: #6ee7b7;
  font-size: 0.92em;
}

.hero-title {
  margin: clamp(18px, 3vh, 26px) 0 0;
  color: #ffffff;
  font-size: clamp(2.35rem, 7.5vw, 5.5rem);
  font-weight: 800;
  line-height: 1.06;
  letter-spacing: -0.025em;
  filter: drop-shadow(0 14px 30px rgba(2, 6, 23, 0.45));
  text-wrap: balance;
  word-break: keep-all;
}

.hero-title__accent {
  margin-left: 0.08em;
  background: linear-gradient(120deg, #a7f3d0 0%, #7dd3fc 52%, #c4b5fd 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
}

@supports not (
  (-webkit-background-clip: text) or (background-clip: text)
) {
  .hero-title__accent {
    color: #a7f3d0;
    -webkit-text-fill-color: #a7f3d0;
  }
}

.hero-subtitle {
  max-width: 42rem;
  margin: clamp(18px, 2.8vh, 24px) 0 0;
  color: rgba(241, 245, 249, 0.88);
  font-size: clamp(1rem, 1.8vw, 1.22rem);
  line-height: 1.85;
  letter-spacing: 0.01em;
  text-shadow: 0 2px 18px rgba(2, 6, 23, 0.4);
  text-wrap: pretty;
}

.hero-subtitle strong {
  color: #fde68a;
  font-weight: 700;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: clamp(28px, 4.5vh, 40px);
}

.hero-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: clamp(20px, 3vh, 28px);
}

.hero-meta__pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(2, 6, 23, 0.38);
  color: rgba(226, 232, 240, 0.92);
  font-size: 0.85rem;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: 0.01em;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.hero-meta__server {
  color: #7dd3fc;
}

.hero-meta__java {
  color: #fbbf24;
}

.scroll-cue {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  margin-top: clamp(24px, 4vh, 40px);
  padding: 6px 12px;
  border-radius: 999px;
  color: rgba(226, 232, 240, 0.72);
  font-size: 0.78rem;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: 0.14em;
  text-decoration: none;
  transition:
    color 0.22s ease,
    background-color 0.22s ease;
}

.scroll-cue:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.06);
}

.scroll-cue:focus-visible {
  outline: 2px solid #7dd3fc;
  outline-offset: 3px;
}

.scroll-cue__icon {
  font-size: 0.9rem;
  animation: scroll-bob 2.2s ease-in-out infinite;
}

@keyframes scroll-bob {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(5px);
  }
}

/* ---------- Buttons ---------- */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 0.85rem 1.4rem;
  border: 1px solid transparent;
  border-radius: 999px;
  font-family: inherit;
  font-size: 0.97rem;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.01em;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition:
    transform 0.22s ease,
    box-shadow 0.22s ease,
    background-color 0.22s ease,
    border-color 0.22s ease,
    color 0.22s ease;
}

.btn:hover {
  transform: translateY(-2px);
}

.btn:active {
  transform: translateY(0) scale(0.985);
}

.btn:focus-visible {
  outline: 2px solid #7dd3fc;
  outline-offset: 3px;
}

.btn-primary {
  color: #052e16;
  background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 38%, #7dd3fc 100%);
  box-shadow:
    0 12px 30px rgba(56, 189, 248, 0.28),
    0 2px 6px rgba(2, 6, 23, 0.25);
}

.btn-primary:hover {
  box-shadow:
    0 16px 38px rgba(56, 189, 248, 0.36),
    0 4px 10px rgba(2, 6, 23, 0.3);
}

.btn-primary.is-copied {
  background: linear-gradient(135deg, #6ee7b7, #34d399);
}

.btn-secondary {
  color: #f8fafc;
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.32);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  box-shadow: 0 8px 24px rgba(2, 6, 23, 0.16);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.55);
}

.btn__external {
  font-size: 0.78em;
  opacity: 0.72;
}

/* ---------- Content surface ---------- */
.content {
  position: relative;
  overflow: hidden;
  border-radius: clamp(24px, 4vw, 44px) clamp(24px, 4vw, 44px) 0 0;
  background:
    radial-gradient(
      60% 40% at 0% 0%,
      rgba(56, 189, 248, 0.1),
      transparent 70%
    ),
    radial-gradient(
      50% 35% at 100% 10%,
      rgba(16, 185, 129, 0.09),
      transparent 70%
    ),
    linear-gradient(180deg, #f8fbff 0%, #eef4fb 48%, #f7fafc 100%);
  box-shadow: 0 -18px 60px rgba(2, 6, 23, 0.22);
  color: var(--ink);
}

.container {
  width: 100%;
  max-width: 1168px;
  margin-inline: auto;
  padding-inline: clamp(16px, 4vw, 24px);
}

.section {
  position: relative;
  padding: clamp(64px, 8vw, 100px) 0;
  scroll-margin-top: 84px;
}

.choose {
  padding-bottom: clamp(32px, 5vw, 56px);
}

.join {
  padding-top: clamp(32px, 5vw, 56px);
  padding-bottom: clamp(56px, 7vw, 84px);
}

.section-header {
  max-width: 680px;
  margin: 0 auto clamp(34px, 5vw, 52px);
  text-align: center;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin: 0;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid rgba(14, 165, 233, 0.16);
  background: rgba(14, 165, 233, 0.1);
  color: #0369a1;
  font-size: 0.78rem;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.08em;
}

.eyebrow--emerald {
  border-color: rgba(16, 185, 129, 0.18);
  background: rgba(16, 185, 129, 0.1);
  color: #047857;
}

.section-title {
  margin: 16px 0 0;
  color: var(--ink);
  font-size: clamp(1.9rem, 4.4vw, 2.7rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.02em;
  text-wrap: balance;
}

.section-desc {
  max-width: 40rem;
  margin: 14px auto 0;
  color: var(--muted);
  font-size: clamp(0.96rem, 1.4vw, 1.05rem);
  line-height: 1.8;
  text-wrap: pretty;
}

/* ---------- Tinted badge tones ---------- */
.tone-sky {
  --tint: #0284c7;
  --tint-soft: #e0f2fe;
  --tint-glow: rgba(2, 132, 199, 0.16);
  --tint-border: rgba(2, 132, 199, 0.34);
}

.tone-violet {
  --tint: #7c3aed;
  --tint-soft: #ede9fe;
  --tint-glow: rgba(124, 58, 237, 0.16);
  --tint-border: rgba(124, 58, 237, 0.34);
}

.tone-emerald {
  --tint: #047857;
  --tint-soft: #d1fae5;
  --tint-glow: rgba(5, 150, 105, 0.16);
  --tint-border: rgba(5, 150, 105, 0.34);
}

.tone-amber {
  --tint: #b45309;
  --tint-soft: #fef3c7;
  --tint-glow: rgba(217, 119, 6, 0.16);
  --tint-border: rgba(217, 119, 6, 0.34);
}

.tone-rose {
  --tint: #be123c;
  --tint-soft: #ffe4e6;
  --tint-glow: rgba(225, 29, 72, 0.15);
  --tint-border: rgba(225, 29, 72, 0.32);
}

.tone-teal {
  --tint: #0f766e;
  --tint-soft: #ccfbf1;
  --tint-glow: rgba(13, 148, 136, 0.16);
  --tint-border: rgba(13, 148, 136, 0.34);
}

.icon-badge {
  display: inline-flex;
  flex: 0 0 52px;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.85);
  background: linear-gradient(
    145deg,
    var(--tint-soft, #e0f2fe) 0%,
    #ffffff 130%
  );
  color: var(--tint, #0284c7);
  font-size: 1.3rem;
  box-shadow:
    0 10px 22px var(--tint-glow, rgba(2, 132, 199, 0.16)),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
  transition:
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.28s ease;
}

/* ---------- Choose section cards ---------- */
.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(16px, 2.2vw, 24px);
}

.feature-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
  padding: clamp(22px, 2.6vw, 30px);
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.86);
  box-shadow:
    0 1px 2px rgba(15, 23, 42, 0.03),
    0 12px 30px rgba(15, 23, 42, 0.05);
  transition:
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.28s ease,
    border-color 0.28s ease,
    background-color 0.28s ease;
}

.feature-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(140deg, var(--tint-glow) 0%, transparent 42%);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.28s ease;
}

.feature-card > * {
  position: relative;
}

.feature-card:hover {
  transform: translateY(-6px);
  border-color: var(--tint-border);
  background: #ffffff;
  box-shadow:
    0 22px 48px rgba(15, 23, 42, 0.1),
    0 6px 14px rgba(15, 23, 42, 0.04);
}

.feature-card:hover::before {
  opacity: 1;
}

.feature-card:hover .icon-badge {
  transform: translateY(-2px) scale(1.05);
  box-shadow:
    0 14px 28px var(--tint-glow),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
}

.feature-card h3 {
  margin: 20px 0 10px;
  color: var(--ink);
  font-size: 1.12rem;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: -0.01em;
}

.feature-card p {
  margin: 0;
  color: var(--muted);
  font-size: 0.94rem;
  line-height: 1.8;
}

/* ---------- Join section cards ---------- */
.info-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(16px, 2.2vw, 24px);
  align-items: stretch;
}

.info-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  min-width: 0;
  padding: clamp(22px, 2.6vw, 28px);
  border: 1px solid var(--line);
  border-radius: 22px;
  background: #ffffff;
  color: inherit;
  font: inherit;
  text-align: left;
  appearance: none;
  -webkit-appearance: none;
  box-shadow:
    0 1px 2px rgba(15, 23, 42, 0.03),
    0 12px 30px rgba(15, 23, 42, 0.05);
  transition:
    transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.28s ease,
    border-color 0.28s ease;
}

.info-card--action {
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.info-card--action:hover {
  transform: translateY(-5px);
  border-color: var(--tint-border);
  box-shadow:
    0 22px 46px rgba(15, 23, 42, 0.1),
    0 6px 14px rgba(15, 23, 42, 0.04);
}

.info-card--action:hover .icon-badge {
  transform: translateY(-2px) scale(1.05);
}

.info-card--action:active {
  transform: translateY(-1px) scale(0.995);
}

.info-card--action:focus-visible {
  outline: 2px solid var(--tint);
  outline-offset: 3px;
}

.info-card--action.is-copied {
  border-color: rgba(16, 185, 129, 0.45);
  box-shadow:
    0 16px 38px rgba(16, 185, 129, 0.15),
    0 4px 10px rgba(15, 23, 42, 0.04);
}

.info-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
}

.copy-chip {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 999px;
  background: #f1f5f9;
  color: #64748b;
  font-size: 0.74rem;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.02em;
  white-space: nowrap;
  transition:
    background-color 0.22s ease,
    color 0.22s ease;
}

.copy-chip--static {
  background: var(--tint-soft);
  color: var(--tint);
}

.info-card--action:hover .copy-chip {
  background: var(--tint-soft);
  color: var(--tint);
}

.copy-chip.is-copied {
  background: #dcfce7;
  color: #15803d;
}

.info-card__label {
  margin-top: 20px;
  color: var(--muted);
  font-size: 0.82rem;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: 0.04em;
}

.info-card__value {
  margin-top: 6px;
  color: var(--ink);
  font-size: clamp(1.15rem, 1.6vw, 1.38rem);
  font-weight: 800;
  line-height: 1.35;
  letter-spacing: -0.015em;
  overflow-wrap: anywhere;
}

.info-card__hint {
  margin-top: 8px;
  color: #94a3b8;
  font-size: 0.84rem;
  line-height: 1.6;
}

/* ---------- Join banner ---------- */
.join-banner {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px 28px;
  margin-top: clamp(32px, 5vw, 48px);
  padding: clamp(24px, 3.6vw, 38px) clamp(22px, 4vw, 44px);
  overflow: hidden;
  border-radius: 26px;
  background: linear-gradient(135deg, #0b1220 0%, #102a43 52%, #0f3d38 100%);
  color: #ffffff;
  box-shadow: 0 24px 56px rgba(15, 23, 42, 0.22);
}

.join-banner::before {
  content: "";
  position: absolute;
  top: -160px;
  right: -80px;
  width: 360px;
  height: 360px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(52, 211, 153, 0.32) 0%,
    transparent 68%
  );
  pointer-events: none;
}

.join-banner::after {
  content: "";
  position: absolute;
  bottom: -180px;
  left: 20%;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(56, 189, 248, 0.2) 0%,
    transparent 70%
  );
  pointer-events: none;
}

.join-banner__text {
  position: relative;
  max-width: 34rem;
}

.join-banner h3 {
  margin: 0 0 8px;
  font-size: clamp(1.3rem, 2.2vw, 1.65rem);
  font-weight: 800;
  line-height: 1.35;
  letter-spacing: -0.01em;
}

.join-banner p {
  margin: 0;
  color: rgba(226, 232, 240, 0.8);
  font-size: 0.95rem;
  line-height: 1.75;
}

.join-banner .btn {
  position: relative;
  flex-shrink: 0;
}

/* ---------- Footer ---------- */
.footer {
  padding: clamp(26px, 4vw, 36px) 0 clamp(28px, 4vw, 40px);
  border-top: 1px solid rgba(148, 163, 184, 0.2);
}

.footer__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 24px;
  color: var(--muted);
  font-size: 0.88rem;
}

.footer__brand {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--ink-soft);
  font-weight: 700;
  letter-spacing: -0.01em;
}

.footer__heart {
  color: #f43f5e;
  font-size: 0.9em;
}

.footer__nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 20px;
}

.footer__nav a {
  color: var(--muted);
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer__nav a:hover {
  color: #0369a1;
}

.footer__nav a:focus-visible {
  outline: 2px solid #0ea5e9;
  outline-offset: 4px;
  border-radius: 4px;
}

.footer__copy {
  margin: 0;
  color: #94a3b8;
}

/* ---------- Entrance motion ---------- */
@keyframes hero-rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero-eyebrow {
  animation: hero-rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.hero-title {
  animation: hero-rise 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.08s both;
}

.hero-subtitle {
  animation: hero-rise 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.16s both;
}

.hero-actions {
  animation: hero-rise 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.24s both;
}

.hero-meta {
  animation: hero-rise 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.32s both;
}

.scroll-cue {
  animation: hero-rise 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.42s both;
}

/* ---------- Responsive ---------- */
@media (max-width: 960px) {
  .feature-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 860px) {
  .info-grid {
    grid-template-columns: 1fr;
    max-width: 560px;
    margin-inline: auto;
  }
}

@media (max-width: 760px) {
  .footer__inner {
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }

  .footer__nav {
    justify-content: center;
  }
}

@media (max-width: 640px) {
  .feature-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .hero {
    padding: 92px 18px 24px;
  }

  .hero-actions {
    flex-direction: column;
    align-items: stretch;
    width: min(100%, 320px);
    gap: 10px;
    margin-top: 26px;
  }

  .hero-actions .btn {
    width: 100%;
  }

  .hero-meta {
    gap: 6px;
    margin-top: 22px;
  }

  .hero-meta__pill {
    padding: 6px 12px;
    font-size: 0.8rem;
  }

  .hero-subtitle {
    font-size: 0.98rem;
    line-height: 1.8;
  }

  .scroll-cue {
    margin-top: 26px;
  }

  .section-header {
    margin-bottom: 28px;
  }

  .feature-card,
  .info-card {
    padding: 22px 20px;
  }

  .join-banner {
    flex-direction: column;
    align-items: stretch;
    border-radius: 22px;
  }

  .join-banner__text {
    max-width: none;
  }

  .join-banner .btn {
    width: 100%;
  }
}

/* ---------- Reduced motion ---------- */
@media (prefers-reduced-motion: reduce) {
  .hero-eyebrow,
  .hero-title,
  .hero-subtitle,
  .hero-actions,
  .hero-meta,
  .scroll-cue,
  .scroll-cue__icon {
    animation: none;
  }

  .btn,
  .feature-card,
  .feature-card::before,
  .icon-badge,
  .info-card,
  .copy-chip,
  .scroll-cue {
    transition: none;
  }

  .btn:hover,
  .feature-card:hover,
  .feature-card:hover .icon-badge,
  .info-card--action:hover,
  .info-card--action:hover .icon-badge {
    transform: none;
  }
}
</style>
