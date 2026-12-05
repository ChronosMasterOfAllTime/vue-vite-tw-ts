<template>
  <section class="page content-page" aria-labelledby="page-title">
    <header class="page-heading">
      <div>
        <p class="eyebrow">Portfolio</p>
        <h1 id="page-title">Projects</h1>
        <p class="page-description">Keep active work visible and moving.</p>
      </div>
      <button
        data-cy="project-create-toggle"
        class="primary-button"
        type="button"
        @click="showCreate = !showCreate"
      >
        <Plus aria-hidden="true" />
        <span>{{ showCreate ? "Close" : "New project" }}</span>
      </button>
    </header>

    <form v-if="showCreate" class="create-form" @submit.prevent="createProject">
      <label for="project-name">Project name</label>
      <input
        id="project-name"
        data-cy="project-name"
        v-model="draftName"
        autofocus
        maxlength="60"
        placeholder="e.g. Mobile onboarding"
        required
      />
      <button class="primary-button" data-cy="create-project" type="submit">
        Create project
      </button>
    </form>

    <div class="project-toolbar">
      <label class="search-field">
        <Search aria-hidden="true" />
        <input
          v-model="query"
          data-cy="project-search"
          type="search"
          placeholder="Search projects"
          aria-label="Search projects"
        />
      </label>
      <div class="filters" role="group" aria-label="Filter projects">
        <button
          v-for="status in statuses"
          :key="status"
          type="button"
          :class="{ active: selectedStatus === status }"
          :aria-pressed="selectedStatus === status"
          @click="selectedStatus = status"
        >
          {{ status }}
        </button>
      </div>
    </div>

    <div class="project-list" role="table" aria-label="Projects">
      <div class="project-list-heading" role="row">
        <span role="columnheader">Name</span>
        <span role="columnheader">Status</span>
        <span role="columnheader">Updated</span>
      </div>
      <TransitionGroup name="list" tag="div" class="project-rows">
        <article
          v-for="project in visibleProjects"
          :key="project.id"
          class="project-row"
          role="row"
        >
          <div class="project-name" role="cell">
            <span class="project-mark"><Folder aria-hidden="true" /></span>
            <div>
              <strong>{{ project.name }}</strong>
              <small>{{ project.owner }}</small>
            </div>
          </div>
          <span
            class="status-pill"
            :class="`status-${project.status.toLowerCase()}`"
            role="cell"
          >
            {{ project.status }}
          </span>
          <time role="cell">{{ project.updated }}</time>
        </article>
      </TransitionGroup>
      <p v-if="visibleProjects.length === 0" class="empty-state">
        No projects match that search.
      </p>
    </div>
    <p class="result-count" aria-live="polite">
      {{ visibleProjects.length }} projects
    </p>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

type ProjectStatus = "Active" | "Planning" | "Complete";
type ProjectFilter = "All" | ProjectStatus;

const statuses: ProjectFilter[] = ["All", "Active", "Planning", "Complete"];
const projects = ref([
  {
    id: 1,
    name: "Northstar dashboard",
    owner: "Product team",
    status: "Active" as ProjectStatus,
    updated: "Today",
  },
  {
    id: 2,
    name: "Mobile onboarding",
    owner: "Design team",
    status: "Planning" as ProjectStatus,
    updated: "Yesterday",
  },
  {
    id: 3,
    name: "Field notes",
    owner: "Research team",
    status: "Complete" as ProjectStatus,
    updated: "Jun 12",
  },
]);
const query = ref("");
const selectedStatus = ref<ProjectFilter>("All");
const showCreate = ref(false);
const draftName = ref("");

const visibleProjects = computed(() => {
  const search = query.value.trim().toLowerCase();
  return projects.value.filter((project) => {
    const matchesText = project.name.toLowerCase().includes(search);
    const matchesStatus =
      selectedStatus.value === "All" || project.status === selectedStatus.value;
    return matchesText && matchesStatus;
  });
});

function createProject() {
  const name = draftName.value.trim();
  if (!name) return;
  projects.value.unshift({
    id: Date.now(),
    name,
    owner: "You",
    status: "Planning",
    updated: "Just now",
  });
  draftName.value = "";
  selectedStatus.value = "All";
  query.value = "";
  showCreate.value = false;
}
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

.primary-button
  min-height: 40px
  display: inline-flex
  align-items: center
  justify-content: center
  gap: 9px
  padding: 0 14px
  border: 0
  border-radius: 7px
  color: #fff
  background: #bd394d
  font-weight: 650
  cursor: pointer
  transition: background 150ms ease, transform 150ms ease

  &:hover
    background: #a92d43
    transform: translateY(-1px)

  &:focus-visible
    outline: 2px solid #d9485f
    outline-offset: 3px

.create-form
  display: flex
  align-items: center
  gap: 12px
  padding: 18px 0
  border-bottom: 1px solid var(--border-subtle)

  label
    color: var(--text-muted)
    font-size: 13px
    font-weight: 650

  input
    flex: 1
    min-width: 100px
    height: 40px
    padding: 0 12px
    border: 1px solid var(--border-subtle)
    border-radius: 6px
    color: var(--text-primary)
    background: var(--surface-panel)

.project-toolbar
  display: flex
  align-items: center
  justify-content: space-between
  gap: 18px
  padding: 22px 0

.search-field
  width: min(100%, 340px)
  height: 40px
  display: flex
  align-items: center
  gap: 10px
  padding: 0 12px
  border: 1px solid var(--border-subtle)
  border-radius: 6px
  color: var(--text-muted)
  background: var(--surface-panel)

  input
    width: 100%
    border: 0
    outline: 0
    color: var(--text-primary)
    background: transparent

.filters
  display: flex
  gap: 3px

  button
    min-height: 34px
    padding: 0 11px
    border: 0
    border-radius: 6px
    color: var(--text-muted)
    background: transparent
    cursor: pointer

    &:hover
      color: var(--text-primary)
      background: var(--surface-subtle)

    &.active
      color: var(--text-primary)
      background: var(--surface-subtle)
      font-weight: 700

.project-list-heading,
.project-row
  display: grid
  grid-template-columns: minmax(220px, 1fr) 150px 120px
  align-items: center
  gap: 20px

.project-list-heading
  min-height: 40px
  border-bottom: 1px solid var(--border-subtle)
  color: var(--text-muted)
  font-size: 12px
  font-weight: 700
  text-transform: uppercase

.project-row
  min-height: 76px
  border-bottom: 1px solid var(--border-subtle)

.project-name
  display: flex
  align-items: center
  gap: 13px

  strong, small
    display: block

  strong
    font-size: 14px

  small
    margin-top: 5px
    color: var(--text-muted)
    font-size: 12px

.project-mark
  width: 36px
  height: 36px
  display: grid
  place-items: center
  border: 1px solid var(--border-subtle)
  border-radius: 7px
  color: #bd394d
  background: var(--surface-panel)

.status-pill
  width: fit-content
  padding: 5px 9px
  border-radius: 999px
  font-size: 12px
  font-weight: 650

.status-active
  color: #23734b
  background: #e8f4ec

.status-planning
  color: #8a5a17
  background: #fbf1dc

.status-complete
  color: #596675
  background: #edf0f3

.project-row time
  color: var(--text-muted)
  font-size: 13px

.empty-state,
.result-count
  color: var(--text-muted)
  font-size: 13px

.empty-state
  padding: 32px 0
  text-align: center

.result-count
  margin: 16px 0 0

.list-enter-active,
.list-leave-active,
.list-move
  transition: opacity 180ms ease, transform 180ms ease

.list-enter-from,
.list-leave-to
  opacity: 0
  transform: translateY(6px)

.list-leave-active
  position: absolute

@media (max-width: 680px)
  .page-heading
    align-items: flex-start
    flex-direction: column

  .project-toolbar
    align-items: stretch
    flex-direction: column

  .search-field
    width: 100%

  .filters
    overflow-x: auto

  .project-list-heading,
  .project-row
    grid-template-columns: minmax(0, 1fr) auto
    gap: 10px

  .project-list-heading [role="columnheader"]:last-child,
  .project-row time
    display: none

  .create-form
    align-items: stretch
    flex-direction: column

@media (prefers-reduced-motion: reduce)
  .primary-button,
  .list-enter-active,
  .list-leave-active,
  .list-move
    transition: none
</style>
