<template>
  <n-config-provider
    data-cy="app"
    :theme="theme"
    :class="{ dark: preferences.isDark }"
    :theme-overrides="appTheme(preferences.isDark)"
  >
    <div class="app-shell" :class="{ 'app-shell--expanded': expanded }">
      <aside
        data-cy="sidebar"
        class="sidebar"
        :class="{ 'sidebar--expanded': expanded }"
        @mouseenter="expanded = true"
        @mouseleave="expanded = false"
        @focusin="expanded = true"
        @focusout="handleSidebarFocusOut"
      >
        <RouterLink
          class="brand"
          :to="{ name: 'overview' }"
          aria-label="Chronos overview"
        >
          <span class="brand-mark">C</span>
          <span class="brand-name">Chronos</span>
        </RouterLink>
        <nav class="nav" aria-label="Primary navigation">
          <RouterLink
            v-for="item in navItems"
            :key="item.name"
            :to="item.to"
            class="nav-item"
            :class="{ 'nav-item--active': route.name === item.name }"
            :aria-current="route.name === item.name ? 'page' : undefined"
            :data-cy="`nav-${item.name}`"
            :aria-label="item.label"
            :title="item.label"
          >
            <span class="nav-icon"
              ><component :is="item.icon" aria-hidden="true"
            /></span>
            <span class="nav-label">{{ item.label }}</span>
          </RouterLink>
        </nav>
        <div class="sidebar-footer">
          <details ref="accountMenu" class="account-menu" data-cy="user-menu">
            <summary
              data-cy="user-menu-trigger"
              class="profile"
              :aria-label="`Account: ${preferences.profileName}`"
            >
              <span class="avatar">{{ profileInitials }}</span>
              <span class="profile-copy">
                <strong>{{ preferences.profileName }}</strong>
                <small>{{ preferences.workspaceName }}</small>
              </span>
              <ChevronRight class="profile-chevron" aria-hidden="true" />
            </summary>
            <div class="profile-popover">
              <div class="popover-identity">
                <span class="avatar">{{ profileInitials }}</span>
                <span
                  ><strong>{{ preferences.profileName }}</strong
                  ><small>{{ preferences.email }}</small></span
                >
              </div>
              <div class="popover-theme">
                <p>Appearance</p>
                <ThemePicker selector-prefix="menu-theme" compact />
              </div>
              <RouterLink
                data-cy="user-settings"
                :to="{ name: 'settings' }"
                @click="closeAccountMenu"
              >
                <Gear aria-hidden="true" />
                <span>Settings</span>
              </RouterLink>
              <p class="account-plan">Starter workspace</p>
            </div>
          </details>
        </div>
      </aside>

      <main class="workspace">
        <header class="topbar">
          <div>
            <p class="eyebrow">{{ preferences.workspaceName }}</p>
            <h2>{{ pageTitle }}</h2>
          </div>
        </header>
        <RouterView v-slot="{ Component, route: activeRoute }">
          <Transition name="page" mode="out-in">
            <component :is="Component" :key="activeRoute.name" />
          </Transition>
        </RouterView>
      </main>
    </div>
    <AssistantDemo />
  </n-config-provider>
</template>

<script setup lang="ts">
import { darkTheme, lightTheme } from "naive-ui";
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import AssistantDemo from "@/components/AssistantDemo.vue";
import ThemePicker from "@/components/ThemePicker.vue";
import { appTheme } from "@/lib";
import { usePreferencesStore } from "@/store";

const route = useRoute();
const preferences = usePreferencesStore();
const accountMenu = ref<HTMLDetailsElement | null>(null);
const expanded = ref(false);
const theme = computed(() => (preferences.isDark ? darkTheme : lightTheme));
const pageTitle = computed(() => String(route.meta.title ?? "Overview"));
const profileInitials = computed(() =>
  preferences.profileName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join(""),
);

const navItems = [
  {
    name: "overview",
    label: "Overview",
    icon: "House",
    to: { name: "overview" },
  },
  {
    name: "projects",
    label: "Projects",
    icon: "Folder",
    to: { name: "projects" },
  },
  {
    name: "activity",
    label: "Activity",
    icon: "ChartLine",
    to: { name: "activity" },
  },
];

let systemThemeQuery: MediaQueryList | undefined;

function updateSystemTheme(event: MediaQueryListEvent) {
  preferences.setSystemTheme(event.matches);
}

function handleSidebarFocusOut(event: FocusEvent) {
  const sidebar = event.currentTarget as HTMLElement;
  if (!sidebar.contains(event.relatedTarget as Node | null)) {
    expanded.value = false;
  }
}

function closeAccountMenu() {
  if (accountMenu.value) accountMenu.value.open = false;
}

function handleDocumentPointerDown(event: PointerEvent) {
  if (
    accountMenu.value &&
    !accountMenu.value.contains(event.target as Node | null)
  ) {
    closeAccountMenu();
  }
}

function handleDocumentKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && accountMenu.value?.open) {
    closeAccountMenu();
    accountMenu.value.querySelector("summary")?.focus();
  }
}

onMounted(() => {
  document.addEventListener("pointerdown", handleDocumentPointerDown);
  document.addEventListener("keydown", handleDocumentKeydown);
  if (typeof window.matchMedia === "function") {
    systemThemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
    preferences.setSystemTheme(systemThemeQuery.matches);
    systemThemeQuery.addEventListener("change", updateSystemTheme);
  }
});

onBeforeUnmount(() => {
  document.removeEventListener("pointerdown", handleDocumentPointerDown);
  document.removeEventListener("keydown", handleDocumentKeydown);
  systemThemeQuery?.removeEventListener("change", updateSystemTheme);
});
</script>

<style lang="sass">
:root
  --surface-page: #f4f6f8
  --surface-panel: #ffffff
  --surface-subtle: #f1f3f5
  --surface-active: #fff0f2
  --border-subtle: #e8ebef
  --text-primary: #17202a
  --text-muted: #667085
  --text-active: #a92d43
  font-family: Inter, Avenir, Helvetica, Arial, sans-serif
  color: var(--text-primary)
  background: var(--surface-page)

*
  box-sizing: border-box

body
  margin: 0
  min-width: 320px
  min-height: 100vh

button, a
  font: inherit

.app-shell
  display: grid
  grid-template-columns: 72px minmax(0, 1fr)
  min-height: 100vh
  color: var(--text-primary)
  background: var(--surface-page)
  transition: grid-template-columns 180ms ease

  &--expanded
    grid-template-columns: 240px minmax(0, 1fr)

.sidebar
  position: sticky
  top: 0
  z-index: 10
  height: 100vh
  max-width: 72px
  width: 72px
  padding: 18px 12px
  display: flex
  flex-direction: column
  background: var(--surface-panel)
  border-right: 1px solid var(--border-subtle)
  transition: width 180ms ease, max-width 180ms ease

  &--expanded
    width: 240px
    max-width: 240px

.brand
  height: 44px
  display: flex
  align-items: center
  gap: 12px
  padding: 0 8px
  color: var(--text-primary)
  text-decoration: none

.brand-mark
  flex: 0 0 32px
  width: 32px
  height: 32px
  display: grid
  place-items: center
  border-radius: 8px
  color: #fff
  background: #d9485f
  font-weight: 800

.brand-name
  font-weight: 750
  white-space: nowrap
  opacity: 0
  transition: opacity 180ms ease

.sidebar--expanded .brand-name
  opacity: 1

.nav
  display: grid
  gap: 6px
  margin-top: 32px

.nav-item
  height: 44px
  display: flex
  align-items: center
  gap: 14px
  padding: 0 14px
  border-radius: 8px
  color: var(--text-muted)
  text-decoration: none
  white-space: nowrap

  &:hover
    color: var(--text-primary)
    background: var(--surface-subtle)

  &--active
    color: var(--text-active)
    background: var(--surface-active)

.sidebar:not(.sidebar--expanded) .nav-item
  width: 44px
  justify-content: center
  gap: 0
  margin-inline: auto
  padding: 0

.nav-icon
  width: 20px
  display: flex
  justify-content: center
  font-size: 16px

.nav-label
  opacity: 0

.sidebar:not(.sidebar--expanded) .nav-label
  display: none

.sidebar--expanded .nav-label
  opacity: 1

.sidebar-footer
  margin-top: auto

.account-menu
  position: relative

.profile
  width: 100%
  height: 48px
  border: 0
  background: transparent
  display: flex
  align-items: center
  gap: 10px
  padding: 6px
  color: var(--text-primary)
  overflow: hidden
  cursor: pointer
  list-style: none

  &::-webkit-details-marker
    display: none

.avatar
  flex: 0 0 36px
  width: 36px
  height: 36px
  display: grid
  place-items: center
  border-radius: 50%
  background: var(--surface-subtle)
  font-size: 12px
  font-weight: 800

.profile-copy
  display: grid
  text-align: left
  white-space: nowrap
  opacity: 0

  small
    color: var(--text-muted)

.sidebar--expanded .profile-copy
  opacity: 1

.sidebar:not(.sidebar--expanded) .profile-copy,
.sidebar:not(.sidebar--expanded) .profile-chevron
  display: none

.profile-chevron
  width: 12px
  margin-left: auto
  color: var(--text-muted)
  opacity: 0
  transition: transform 160ms ease, opacity 160ms ease

.sidebar--expanded .profile-chevron
  opacity: 1

.account-menu[open] .profile-chevron
  transform: rotate(90deg)

.profile-popover
  position: absolute
  z-index: 30
  left: calc(100% + 12px)
  bottom: 0
  width: 260px
  padding: 10px
  border: 1px solid var(--border-subtle)
  border-radius: 8px
  color: var(--text-primary)
  background: var(--surface-panel)
  box-shadow: 0 12px 32px rgba(18, 26, 34, 0.16)
  animation: pop-in 140ms ease both

  > a
    min-height: 40px
    display: flex
    align-items: center
    gap: 11px
    padding: 0 10px
    border-radius: 6px
    color: inherit
    text-decoration: none

    &:hover
      background: var(--surface-subtle)

.popover-identity
  display: flex
  align-items: center
  gap: 11px
  padding: 8px 7px 13px
  margin-bottom: 5px
  border-bottom: 1px solid var(--border-subtle)

  strong, small
    display: block

  small
    max-width: 180px
    margin-top: 4px
    overflow: hidden
    color: var(--text-muted)
    font-size: 12px
    text-overflow: ellipsis

.popover-theme
  padding: 7px 8px 11px
  margin-bottom: 5px
  border-bottom: 1px solid var(--border-subtle)

  > p
    margin: 0 0 8px
    color: var(--text-muted)
    font-size: 11px
    font-weight: 700
    text-transform: uppercase

.account-plan
  margin: 8px 8px 3px
  color: var(--text-muted)
  font-size: 11px

.workspace
  min-width: 0
  min-height: 100vh
  background: var(--surface-page)

.topbar
  height: 76px
  padding: 16px clamp(20px, 4vw, 48px)
  display: flex
  align-items: center
  justify-content: space-between
  border-bottom: 1px solid var(--border-subtle)
  background: var(--surface-panel)

  h2, p
    margin: 0

  h2
    margin-top: 2px
    font-size: 18px

.eyebrow
  color: var(--text-muted)
  font-size: 12px
  text-transform: uppercase

.account-menu[open] .profile-chevron
  transform: rotate(90deg)

.dark
  --surface-page: #171a1f
  --surface-panel: #1d2026
  --surface-subtle: #292d34
  --surface-active: #38262b
  --border-subtle: #30343b
  --text-primary: #f4f6f8
  --text-muted: #adb5c1
  --text-active: #ff8a9c

.page-enter-active,
.page-leave-active
  transition: opacity 140ms ease, transform 140ms ease

.page-enter-from
  opacity: 0
  transform: translateY(5px)

.page-leave-to
  opacity: 0
  transform: translateY(-3px)

@keyframes pop-in
  from
    opacity: 0
    transform: translateY(4px) scale(0.98)
  to
    opacity: 1
    transform: translateY(0) scale(1)

@media (max-width: 720px)
  .app-shell
    grid-template-columns: 1fr

    &--expanded
      grid-template-columns: 1fr

  .sidebar
    position: fixed
    left: 12px
    right: 12px
    bottom: 12px
    top: auto
    width: auto
    height: 64px
    max-width: none
    padding: 8px
    flex-direction: row
    align-items: center
    border: 1px solid var(--border-subtle)
    border-radius: 10px
    box-shadow: 0 8px 24px rgba(18, 26, 34, 0.14)

  .brand
    display: none

  .nav
    flex: 1
    display: flex
    justify-content: space-around
    gap: 2px
    margin: 0

  .nav-item,
  .sidebar:not(.sidebar--expanded) .nav-item
    width: auto
    max-width: 80px
    height: 48px
    flex: 1
    flex-direction: column
    justify-content: center
    gap: 3px
    padding: 2px 3px
    font-size: 10px

  .nav-icon
    height: 20px
    align-items: center

  .nav-label,
  .sidebar:not(.sidebar--expanded) .nav-label
    display: block
    opacity: 1
    font-size: 10px

  .sidebar-footer
    display: block
    margin: 0

  .profile
    width: 44px
    height: 44px
    justify-content: center
    padding: 4px

  .profile-copy,
  .profile-chevron
    display: none

  .profile-popover
    right: 0
    bottom: calc(100% + 12px)
    left: auto

  .sidebar--expanded
    width: auto
    max-width: none

  .workspace
    padding-bottom: 88px

  .topbar
    height: 68px
    padding-right: 16px
    padding-left: 16px

@media (prefers-reduced-motion: reduce)
  .sidebar,
  .nav-item,
  .profile-popover,
  .page-enter-active,
  .page-leave-active
    animation: none
    transition: none
</style>
