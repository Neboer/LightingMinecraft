<script setup>
import { useRoute } from "vue-router";
import { computed, ref, watch } from "vue";

const route = useRoute();
const menuOpen = ref(false);

const links = [
  {
    to: { name: "home" },
    isActive: (r) => r.name === "home" && r.hash !== "#choose",
    label: "主页",
  },
  {
    to: { path: "/", hash: "#choose" },
    isActive: (r) => r.name === "home" && r.hash === "#choose",
    label: "选择灵动",
  },
  {
    to: { name: "gallery" },
    isActive: (r) => r.name === "gallery",
    label: "摄影画廊",
  },
  {
    to: { name: "about" },
    isActive: (r) => r.name === "about",
    label: "关于我们",
  },
];

const isLinkActive = (link) => link.isActive(route);

const hang_menu_pages = ["home", "gallery", "about"];
const hang_menu = computed(() => hang_menu_pages.includes(route.name)); // 菜单是否悬挂，如果悬挂，则不占布局空间，否则占用布局空间

const light_menu_pages = ["home", "gallery", "about"];
const light_menu = computed(() => light_menu_pages.includes(route.name)); // 菜单是否浅色显示，

const toggleMenu = () => {
  menuOpen.value = !menuOpen.value;
};

watch(
  () => [route.name, route.hash],
  () => {
    menuOpen.value = false;
  },
);
</script>

<template>
  <div
    class="bar"
    :class="{
      'bar-hang': hang_menu,
      'bar-fix': !hang_menu,
      'bar-light': light_menu,
      'bar-dark': !light_menu,
      'menu-open': menuOpen,
    }"
  >
    <button
      type="button"
      class="mobile-burger"
      :aria-expanded="menuOpen"
      aria-controls="menu"
      aria-label="切换导航菜单"
      @click="toggleMenu"
    >
      <font-awesome-icon :icon="['fas', 'fa-bars']" />
    </button>

    <div class="menu-container" :class="{ open: menuOpen }">
      <nav id="menu" class="menu" aria-label="主导航">
        <ul class="menu-list">
          <li v-for="link in links" :key="link.label">
            <router-link
              :to="link.to"
              class="link"
              :class="{ 'link-current': isLinkActive(link) }"
              :aria-current="isLinkActive(link) ? 'page' : undefined"
            >
              {{ link.label }}
            </router-link>
          </li>
          <li>
            <a
              href="/docs/"
              class="link"
              :class="{ 'link-current': route.path.startsWith('/docs') }"
              :aria-current="route.path.startsWith('/docs') ? 'page' : undefined"
            >
              <span>帮助文档</span>
              <font-awesome-icon
                :icon="['fas', 'fa-up-right-from-square']"
                style="font-size: 0.72em; opacity: 0.75; margin-left: 4px"
                aria-hidden="true"
              />
            </a>
          </li>
          <li class="menu-divider" aria-hidden="true"></li>
          <li class="menu-cta-item">
            <a
              class="login-cta"
              href="https://ldmc-skin.neboer.site"
              target="_blank"
              rel="noopener noreferrer"
            >
              <font-awesome-icon :icon="['fas', 'fa-user']" aria-hidden="true" />
              <span>登录/注册</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>

<style scoped>
.bar {
  z-index: 100;
  display: flex;
  align-items: center;
  width: fit-content;
  max-width: calc(100% - 24px);
  padding: 6px;
  font-family: var(--lm-font-sans);
  color: var(--nav-text);
  background: var(--nav-bg);
  border: 1px solid var(--nav-border);
  border-radius: var(--lm-radius-pill);
  box-shadow: var(--nav-shadow);
  -webkit-backdrop-filter: blur(18px) saturate(170%);
  backdrop-filter: blur(18px) saturate(170%);
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.bar-hang {
  position: fixed;
  top: 12px;
  left: 50%;
  margin: 0;
  transform: translateX(-50%);
}

.bar-fix {
  position: fixed;
  top: 12px;
  left: 50%;
  margin: 0;
  transform: translateX(-50%);
}

.bar-light {
  --nav-bg: rgba(15, 23, 42, 0.32);
  --nav-border: rgba(255, 255, 255, 0.2);
  --nav-text: rgba(255, 255, 255, 0.9);
  --nav-hover-bg: rgba(255, 255, 255, 0.14);
  --nav-hover-text: #ffffff;
  --nav-active-bg: rgba(255, 255, 255, 0.18);
  --nav-active-text: #ffffff;
  --nav-indicator: #7dd3fc;
  --nav-panel-bg: rgba(15, 23, 42, 0.84);
  --nav-panel-border: rgba(255, 255, 255, 0.14);
  --nav-shadow: 0 14px 34px rgba(2, 6, 23, 0.28);
  --nav-focus: #ffffff;
}

.bar-dark {
  --nav-bg: rgba(255, 255, 255, 0.72);
  --nav-border: rgba(15, 23, 42, 0.08);
  --nav-text: #334155;
  --nav-hover-bg: rgba(14, 165, 233, 0.09);
  --nav-hover-text: #0f172a;
  --nav-active-bg: rgba(14, 165, 233, 0.13);
  --nav-active-text: #0369a1;
  --nav-indicator: linear-gradient(90deg, var(--lm-accent), var(--lm-accent-2));
  --nav-panel-bg: rgba(255, 255, 255, 0.92);
  --nav-panel-border: rgba(15, 23, 42, 0.08);
  --nav-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
  --nav-focus: #0284c7;
}

.mobile-burger {
  display: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  color: var(--nav-text);
  cursor: pointer;
  background: transparent;
  border: 1px solid var(--nav-border);
  border-radius: 14px;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;
}

.mobile-burger:hover {
  color: var(--nav-hover-text);
  background: var(--nav-hover-bg);
}

.mobile-burger:active {
  transform: scale(0.96);
}

.mobile-burger :deep(svg) {
  transition: transform 0.3s ease;
}

.menu-open .mobile-burger :deep(svg) {
  transform: rotate(90deg);
}

.menu-list {
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
  padding: 0;
  margin: 0;
  list-style: none;
}

.menu-list li {
  position: relative;
  margin: 0;
  list-style: none;
  user-select: none;
}

.menu-divider {
  display: none;
}

.menu-cta-item {
  margin-left: 6px;
}

.link {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  padding: 8px 14px;
  font-size: 0.95em;
  font-weight: 500;
  line-height: 1.2;
  color: var(--nav-text);
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  background: transparent;
  border-radius: var(--lm-radius-pill);
  transition:
    color 0.2s ease,
    background-color 0.2s ease;
}

.link::after {
  position: absolute;
  right: 14px;
  bottom: 5px;
  left: 14px;
  height: 2px;
  content: "";
  background: var(--nav-indicator);
  border-radius: 2px;
  opacity: 0;
  transform: scaleX(0);
  transform-origin: center;
  transition:
    transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1),
    opacity 0.25s ease;
}

.link:hover {
  color: var(--nav-hover-text);
  background: var(--nav-hover-bg);
}

.link:hover::after,
.link-current::after {
  opacity: 1;
  transform: scaleX(1);
}

.link-current,
.link-current:hover {
  color: var(--nav-active-text);
  background: var(--nav-active-bg);
}

.login-cta {
  display: inline-flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  padding: 9px 18px;
  font-size: 0.92em;
  font-weight: 600;
  line-height: 1.2;
  color: #ffffff;
  text-decoration: none;
  white-space: nowrap;
  background: linear-gradient(135deg, var(--lm-accent), var(--lm-accent-2));
  border-radius: var(--lm-radius-pill);
  box-shadow: 0 6px 16px rgba(14, 165, 233, 0.32);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    filter 0.2s ease;
}

.login-cta:hover {
  filter: brightness(1.06);
  box-shadow: 0 9px 22px rgba(14, 165, 233, 0.4);
  transform: translateY(-1px);
}

.login-cta:active {
  transform: translateY(0) scale(0.98);
}

.mobile-burger:focus-visible,
.link:focus-visible,
.login-cta:focus-visible {
  outline: 2px solid var(--nav-focus);
  outline-offset: 2px;
}

@media (max-width: 768px) {
  .bar {
    justify-content: flex-end;
    width: calc(100% - 24px);
    padding: 6px;
    border-radius: 20px;
  }

  .mobile-burger {
    display: inline-flex;
    flex-shrink: 0;
  }

  .menu-container {
    position: absolute;
    top: calc(100% + 10px);
    right: 0;
    left: 0;
    padding: 8px;
    pointer-events: none;
    visibility: hidden;
    background: var(--nav-panel-bg);
    border: 1px solid var(--nav-panel-border);
    border-radius: 18px;
    box-shadow: var(--nav-shadow);
    opacity: 0;
    transform: translateY(-8px) scale(0.98);
    transform-origin: top center;
    -webkit-backdrop-filter: blur(18px) saturate(170%);
    backdrop-filter: blur(18px) saturate(170%);
    transition:
      opacity 0.22s ease,
      transform 0.24s cubic-bezier(0.2, 0.8, 0.2, 1),
      visibility 0.24s ease;
  }

  .menu-container.open {
    pointer-events: auto;
    visibility: visible;
    opacity: 1;
    transform: translateY(0) scale(1);
  }

  .menu-list {
    flex-direction: column;
    gap: 4px;
    align-items: stretch;
  }

  .menu-list li {
    width: 100%;
  }

  .menu-divider {
    display: block;
    height: 1px;
    margin: 4px 6px;
    background: var(--nav-border);
  }

  .menu-cta-item {
    margin: 2px 0 0;
  }

  .link {
    justify-content: flex-start;
    width: 100%;
    min-height: 44px;
    padding: 10px 16px;
    border-radius: 12px;
  }

  .link::after {
    top: 50%;
    right: auto;
    bottom: auto;
    left: 8px;
    width: 3px;
    height: 18px;
    transform: translateY(-50%) scaleY(0);
    transform-origin: center;
  }

  .link:hover::after,
  .link-current::after {
    transform: translateY(-50%) scaleY(1);
  }

  .login-cta {
    width: 100%;
    min-height: 46px;
    padding: 12px 18px;
    border-radius: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bar,
  .mobile-burger,
  .mobile-burger :deep(svg),
  .menu-container,
  .link,
  .link::after,
  .login-cta {
    transition-duration: 0.01ms;
  }
}
</style>
