<template>
  <div
    class="theme-picker"
    :class="{ 'theme-picker--compact': props.compact }"
    role="group"
    aria-label="Color theme"
  >
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      :data-cy="`${props.selectorPrefix}-${option.value}`"
      :title="option.label"
      :aria-label="option.label"
      :class="{ 'is-active': preferences.themePreference === option.value }"
      :aria-pressed="preferences.themePreference === option.value"
      @click="preferences.setThemePreference(option.value)"
    >
      <component :is="option.icon" aria-hidden="true" />
      <span>{{ option.label }}</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import type { ThemePreference } from "@/store";
import { usePreferencesStore } from "@/store";

const props = withDefaults(
  defineProps<{ selectorPrefix?: string; compact?: boolean }>(),
  { selectorPrefix: "theme", compact: false },
);

const preferences = usePreferencesStore();

const options: Array<{
  value: ThemePreference;
  label: string;
  icon: string;
}> = [
  { value: "light", label: "Light", icon: "Sun" },
  { value: "system", label: "System", icon: "Desktop" },
  { value: "dark", label: "Dark", icon: "Moon" },
];
</script>

<style lang="sass" scoped>
.theme-picker
  display: inline-flex
  gap: 3px
  padding: 3px
  border: 1px solid var(--border-subtle)
  border-radius: 8px
  background: var(--surface-subtle)

  button
    min-height: 34px
    display: inline-flex
    align-items: center
    justify-content: center
    gap: 7px
    padding: 0 10px
    border: 0
    border-radius: 6px
    color: var(--text-muted)
    background: transparent
    cursor: pointer
    transition: color 160ms ease, background 160ms ease, box-shadow 160ms ease

    &:hover
      color: var(--text-primary)

    &:focus-visible
      outline: 2px solid #d9485f
      outline-offset: 2px

    &.is-active
      color: var(--text-primary)
      background: var(--surface-panel)
      box-shadow: 0 1px 3px rgba(20, 28, 36, 0.14)

@media (max-width: 520px)
  .theme-picker button
    width: 36px
    padding: 0

    span
      position: absolute
      width: 1px
      height: 1px
      overflow: hidden
      clip: rect(0, 0, 0, 0)
      white-space: nowrap

@media (prefers-reduced-motion: reduce)
  .theme-picker button
    transition: none

.theme-picker--compact
  width: fit-content
  padding: 2px

  button
    width: 34px
    min-height: 32px
    padding: 0

    span
      position: absolute
      width: 1px
      height: 1px
      overflow: hidden
      clip: rect(0, 0, 0, 0)
      white-space: nowrap
</style>
