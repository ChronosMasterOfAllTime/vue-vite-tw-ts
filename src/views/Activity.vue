<template>
  <section class="content-page" aria-labelledby="page-title">
    <header class="page-heading">
      <div>
        <p class="eyebrow">Workspace history</p>
        <h1 id="page-title">Activity</h1>
        <p class="page-description">
          A clear trail of recent changes and decisions.
        </p>
      </div>
      <span class="date-label">Last 30 days</span>
    </header>

    <div class="activity-controls" role="group" aria-label="Filter activity">
      <button
        v-for="filter in filters"
        :key="filter"
        type="button"
        :class="{ active: selectedFilter === filter }"
        :aria-pressed="selectedFilter === filter"
        @click="selectedFilter = filter"
      >
        {{ filter }}
      </button>
    </div>

    <ol class="activity-list">
      <li v-for="item in visibleActivity" :key="item.id" class="activity-row">
        <span class="activity-icon" :class="`kind-${item.kind.toLowerCase()}`">
          <component :is="item.icon" aria-hidden="true" />
        </span>
        <div class="activity-copy">
          <p>
            <strong>{{ item.actor }}</strong> {{ item.action }}
            <RouterLink v-if="item.subject" :to="{ name: 'projects' }">
              {{ item.subject }}
            </RouterLink>
          </p>
          <small>{{ item.detail }}</small>
        </div>
        <time :datetime="item.datetime">{{ item.when }}</time>
      </li>
      <li v-if="visibleActivity.length === 0" class="empty-state">
        No activity in this category yet.
      </li>
    </ol>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

type ActivityKind = "Project" | "Account" | "Workspace";
type ActivityFilter = "All activity" | ActivityKind;

const filters: ActivityFilter[] = [
  "All activity",
  "Project",
  "Account",
  "Workspace",
];
const selectedFilter = ref<ActivityFilter>("All activity");
const activity = [
  {
    id: 1,
    kind: "Project" as ActivityKind,
    icon: "Check",
    actor: "You",
    action: "completed",
    subject: "Discovery interviews",
    detail: "Northstar dashboard · Product research",
    when: "Today, 10:42 AM",
    datetime: "2026-12-05T10:42:00",
  },
  {
    id: 2,
    kind: "Workspace" as ActivityKind,
    icon: "User",
    actor: "You",
    action: "updated your profile",
    subject: "",
    detail: "Account settings",
    when: "Yesterday",
    datetime: "2026-12-04T15:18:00",
  },
  {
    id: 3,
    kind: "Project" as ActivityKind,
    icon: "Folder",
    actor: "You",
    action: "created",
    subject: "Mobile onboarding",
    detail: "Project · Planning",
    when: "Dec 3",
    datetime: "2026-12-03T09:30:00",
  },
  {
    id: 4,
    kind: "Account" as ActivityKind,
    icon: "Bell",
    actor: "You",
    action: "changed notification preferences",
    subject: "",
    detail: "Email updates enabled",
    when: "Dec 2",
    datetime: "2026-12-02T13:06:00",
  },
  {
    id: 5,
    kind: "Project" as ActivityKind,
    icon: "ChartLine",
    actor: "You",
    action: "moved a milestone in",
    subject: "Northstar dashboard",
    detail: "Milestone · Design review",
    when: "Dec 1",
    datetime: "2026-12-01T11:24:00",
  },
];

const visibleActivity = computed(() =>
  selectedFilter.value === "All activity"
    ? activity
    : activity.filter((item) => item.kind === selectedFilter.value),
);
</script>

<style lang="sass" scoped>
.content-page
  max-width: 1180px
  min-height: calc(100vh - 76px)
  margin: 0 auto
  padding: clamp(28px, 5vw, 56px) clamp(20px, 4vw, 48px)

.page-heading
  display: flex
  align-items: flex-end
  justify-content: space-between
  gap: 24px
  padding-bottom: 28px
  border-bottom: 1px solid var(--border-subtle)

  h1
    margin: 8px 0 0
    font-family: Georgia, 'Times New Roman', serif
    font-size: 42px
    font-weight: 500
    letter-spacing: 0

.eyebrow
  margin: 0
  color: var(--text-muted)
  font-size: 12px
  font-weight: 700
  text-transform: uppercase

.page-description
  margin: 10px 0 0
  color: var(--text-muted)

.date-label
  padding-bottom: 3px
  color: var(--text-muted)
  font-size: 13px

.activity-controls
  display: flex
  gap: 3px
  padding: 18px 0
  border-bottom: 1px solid var(--border-subtle)

  button
    min-height: 34px
    padding: 0 12px
    border: 0
    border-radius: 6px
    color: var(--text-muted)
    background: transparent
    cursor: pointer

    &:hover, &.active
      color: var(--text-primary)
      background: var(--surface-subtle)

    &.active
      font-weight: 700

.activity-list
  margin: 0
  padding: 0
  list-style: none

.activity-row
  min-height: 82px
  display: grid
  grid-template-columns: 38px minmax(0, 1fr) auto
  align-items: center
  gap: 15px
  border-bottom: 1px solid var(--border-subtle)
  animation: reveal 260ms ease both

.activity-icon
  width: 36px
  height: 36px
  display: grid
  place-items: center
  border: 1px solid var(--border-subtle)
  border-radius: 8px
  color: #bd394d
  background: var(--surface-panel)

  &.kind-account
    color: #256d9b

  &.kind-workspace
    color: #477a5e

.activity-copy
  min-width: 0

  p
    margin: 0
    line-height: 1.5

  strong
    font-weight: 700

  a
    color: inherit
    font-weight: 700
    text-decoration-color: #bd394d
    text-underline-offset: 3px

  small
    display: block
    margin-top: 5px
    color: var(--text-muted)

.activity-row time
  color: var(--text-muted)
  font-size: 12px
  white-space: nowrap

.empty-state
  padding: 32px 0
  color: var(--text-muted)
  text-align: center

@keyframes reveal
  from
    opacity: 0
    transform: translateY(6px)
  to
    opacity: 1
    transform: translateY(0)

@media (max-width: 620px)
  .page-heading
    align-items: flex-start
    flex-direction: column

  .activity-row
    grid-template-columns: 38px minmax(0, 1fr)

  .activity-row time
    grid-column: 2
    margin-top: -12px

@media (prefers-reduced-motion: reduce)
  .activity-row
    animation: none
</style>
