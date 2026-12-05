<template>
  <section class="page">
    <div class="hero">
      <div class="hero-copy">
        <p class="status"><span></span> Template ready</p>
        <h1>Build something remarkable.</h1>
        <p class="lede">
          A focused Vue 3 workspace with routing, state, components, testing,
          and a polished starting point.
        </p>
        <div class="actions">
          <NButton
            data-cy="click-me"
            :type="variant"
            :disabled="variant === 'error'"
            size="large"
            @click="incrementCounter(1)"
          >
            {{ message }}
          </NButton>
          <a class="secondary-action" href="https://vuejs.org" target="_blank">
            Explore Vue
          </a>
        </div>
      </div>
      <div class="hero-visual" aria-label="Chronos starter artwork">
        <div class="orbit orbit--one">
          <span class="orbit-marker"></span>
        </div>
        <div class="orbit orbit--two"></div>
        <div class="logo-frame">
          <img
            data-cy="chronos-logo"
            alt="Chronos logo"
            src="@/assets/chronos.jpg"
          />
        </div>
      </div>
    </div>

    <div class="metrics">
      <article>
        <p>Progress</p>
        <strong>{{ Math.round(progress) }}%</strong>
        <div class="progress">
          <span :style="{ width: `${progress}%` }"></span>
        </div>
      </article>
      <article>
        <p>Stack</p>
        <strong>Vue 3</strong>
        <span>TypeScript + Vite</span>
      </article>
      <article>
        <p>Testing</p>
        <strong>BDD</strong>
        <span>Vitest + Playwright</span>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useMainStore } from "@/store";

const main = useMainStore();
const { incrementCounter } = main;
const progress = computed(() => Math.min((main.count / 60) * 100, 100));

const message = computed(() => {
  if (main.count >= 60) return "It's Broken!";
  if (main.count > 50) return "Uh-oh";
  if (main.count > 30) return "Slow Down..";
  if (main.count > 10) return "Great Job!";
  return "Click Me";
});

const variant = computed(() => {
  if (main.count >= 60) return "error";
  if (main.count > 10) return "success";
  return "primary";
});
</script>

<style lang="sass" scoped>
.page
  max-width: 1180px
  margin: 0 auto
  padding: clamp(32px, 6vw, 72px) clamp(20px, 5vw, 64px)

.hero
  min-height: 430px
  display: grid
  grid-template-columns: minmax(0, 1.15fr) minmax(280px, 0.85fr)
  align-items: center
  gap: clamp(24px, 6vw, 72px)

.hero-copy
  max-width: 620px

.status
  width: fit-content
  display: flex
  align-items: center
  gap: 8px
  margin: 0 0 18px
  color: var(--text-muted)
  font-size: 13px
  font-weight: 700

  span
    width: 8px
    height: 8px
    border-radius: 50%
    background: #36ad6a
    box-shadow: 0 0 0 5px #e8f6ee

h1
  max-width: 720px
  margin: 0
  font-family: Georgia, 'Times New Roman', serif
  font-size: clamp(48px, 7vw, 82px)
  line-height: 0.96
  font-weight: 600
  letter-spacing: 0

.lede
  max-width: 540px
  margin: 24px 0 0
  color: var(--text-muted)
  font-size: clamp(17px, 2vw, 20px)
  line-height: 1.65

.actions
  display: flex
  align-items: center
  gap: 14px
  margin-top: 30px

.secondary-action
  height: 40px
  display: inline-flex
  align-items: center
  padding: 0 16px
  border: 1px solid var(--border-subtle)
  border-radius: 8px
  color: var(--text-primary)
  text-decoration: none
  font-weight: 700

.hero-visual
  position: relative
  min-height: 380px
  display: grid
  place-items: center
  overflow: hidden
  border: 1px solid var(--border-subtle)
  border-radius: 8px
  background: var(--surface-subtle)

.logo-frame
  position: relative
  z-index: 2
  width: min(62%, 260px)
  aspect-ratio: 1
  display: grid
  place-items: center
  overflow: hidden
  border: 10px solid rgba(255, 255, 255, 0.85)
  border-radius: 50%
  box-shadow: 0 24px 60px rgba(23, 32, 42, 0.18)

  img
    width: 100%
    height: 100%
    object-fit: cover

.orbit
  position: absolute
  border: 1px solid var(--border-subtle)
  border-radius: 50%

  &--one
    width: 76%
    aspect-ratio: 1
    animation: orbit-turn 36s linear infinite

  &--two
    width: 112%
    aspect-ratio: 1

.orbit-marker
  position: absolute
  top: 50%
  left: -4px
  width: 8px
  height: 8px
  border-radius: 50%
  background: #d9485f
  box-shadow: 0 0 0 4px rgba(217, 72, 95, 0.12)
  transform: translateY(-50%)

@keyframes orbit-turn
  to
    transform: rotate(360deg)

.metrics
  display: grid
  grid-template-columns: repeat(3, minmax(0, 1fr))
  margin-top: 24px
  border-top: 1px solid var(--border-subtle)
  border-bottom: 1px solid var(--border-subtle)

.metrics article
  min-height: 138px
  display: grid
  align-content: center
  padding: 24px 28px
  border-right: 1px solid var(--border-subtle)

  &:last-child
    border-right: 0

  p
    margin: 0 0 8px
    color: var(--text-muted)
    font-size: 13px

  strong
    font-size: 25px

  > span
    margin-top: 5px
    color: var(--text-muted)

.progress
  height: 4px
  margin-top: 14px
  overflow: hidden
  border-radius: 4px
  background: var(--surface-subtle)

  span
    height: 100%
    display: block
    margin: 0
    background: #d9485f
    transition: width 180ms ease

@media (max-width: 860px)
  .hero
    grid-template-columns: 1fr

  .hero-visual
    min-height: 300px

  .metrics
    grid-template-columns: 1fr

  .metrics article
    border-right: 0
    border-bottom: 1px solid var(--border-subtle)

    &:last-child
      border-bottom: 0

@media (max-width: 520px)
  h1
    font-size: 46px

  .actions
    align-items: stretch
    flex-direction: column

  .secondary-action
    justify-content: center

@media (prefers-reduced-motion: reduce)
  .orbit--one
    animation: none
</style>
