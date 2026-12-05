<template>
  <section class="content-page" aria-labelledby="page-title">
    <header class="page-heading">
      <div>
        <p class="eyebrow">Personalize your space</p>
        <h1 id="page-title">Settings</h1>
        <p class="page-description">
          Manage your profile, workspace, and appearance.
        </p>
      </div>
    </header>

    <div class="settings-layout">
      <nav class="settings-nav" aria-label="Settings sections">
        <a href="#profile">Profile</a>
        <a href="#workspace">Workspace</a>
        <a href="#appearance">Appearance</a>
        <a href="#notifications">Notifications</a>
      </nav>

      <div class="settings-sections">
        <section id="profile" class="settings-section">
          <div class="section-heading">
            <h2>Profile</h2>
            <p>Your name and email are shown to people in your workspace.</p>
          </div>
          <form class="settings-form" @submit.prevent="saveProfile">
            <label>
              Display name
              <input
                v-model="profileName"
                data-cy="profile-name"
                autocomplete="name"
                required
                maxlength="60"
              />
            </label>
            <label>
              Email address
              <input
                v-model="email"
                autocomplete="email"
                type="email"
                required
              />
            </label>
            <button class="primary-button" type="submit">Save profile</button>
          </form>
        </section>

        <section id="workspace" class="settings-section">
          <div class="section-heading">
            <h2>Workspace</h2>
            <p>Give this space a name that makes it easy to recognize.</p>
          </div>
          <form class="settings-form" @submit.prevent="saveWorkspace">
            <label>
              Workspace name
              <input v-model="workspaceName" maxlength="60" required />
            </label>
            <button class="secondary-button" type="submit">
              Save workspace
            </button>
          </form>
        </section>

        <section id="appearance" class="settings-section">
          <div class="section-heading">
            <h2>Appearance</h2>
            <p>Choose a fixed theme or follow your device setting.</p>
          </div>
          <ThemePicker selector-prefix="settings-theme" />
        </section>

        <section id="notifications" class="settings-section">
          <div class="section-heading">
            <h2>Notifications</h2>
            <p>Choose whether to receive workspace updates by email.</p>
          </div>
          <label class="toggle-row">
            <span>
              <strong>Email updates</strong>
              <small>Important changes and activity summaries</small>
            </span>
            <input v-model="emailNotifications" type="checkbox" />
          </label>
        </section>

        <p v-if="savedMessage" class="saved-message" role="status">
          {{ savedMessage }}
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import ThemePicker from "@/components/ThemePicker.vue";
import { usePreferencesStore } from "@/store";

const preferences = usePreferencesStore();
const profileName = ref(preferences.profileName);
const email = ref(preferences.email);
const workspaceName = ref(preferences.workspaceName);
const emailNotifications = computed({
  get: () => preferences.emailNotifications,
  set: (enabled: boolean) => preferences.setEmailNotifications(enabled),
});
const savedMessage = ref("");

function announceSaved(message: string) {
  savedMessage.value = message;
  window.setTimeout(() => (savedMessage.value = ""), 2400);
}

function saveProfile() {
  preferences.updateProfile(profileName.value, email.value);
  announceSaved("Profile saved");
}

function saveWorkspace() {
  preferences.updateWorkspaceName(workspaceName.value);
  announceSaved("Workspace saved");
}
</script>

<style lang="sass" scoped>
.content-page
  max-width: 1180px
  min-height: calc(100vh - 76px)
  margin: 0 auto
  padding: clamp(28px, 5vw, 56px) clamp(20px, 4vw, 48px)

.page-heading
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

.settings-layout
  display: grid
  grid-template-columns: 170px minmax(0, 680px)
  gap: clamp(28px, 6vw, 72px)
  padding-top: 28px

.settings-nav
  position: sticky
  top: 24px
  align-self: start
  display: grid
  gap: 4px

  a
    padding: 9px 10px
    border-radius: 6px
    color: var(--text-muted)
    font-size: 13px
    text-decoration: none

    &:hover
      color: var(--text-primary)
      background: var(--surface-subtle)

.settings-sections
  min-width: 0

.settings-section
  padding: 0 0 30px
  margin-bottom: 28px
  border-bottom: 1px solid var(--border-subtle)
  scroll-margin-top: 24px

.section-heading
  margin-bottom: 20px

  h2
    margin: 0
    font-size: 17px

  p
    margin: 6px 0 0
    color: var(--text-muted)
    font-size: 13px
    line-height: 1.5

.settings-form
  max-width: 460px
  display: grid
  gap: 15px

  label
    display: grid
    gap: 7px
    color: var(--text-primary)
    font-size: 13px
    font-weight: 650

  input
    width: 100%
    height: 40px
    padding: 0 11px
    border: 1px solid var(--border-subtle)
    border-radius: 6px
    color: var(--text-primary)
    background: var(--surface-panel)

    &:focus-visible
      outline: 2px solid #d9485f
      outline-offset: 1px

.primary-button,
.secondary-button
  width: fit-content
  min-height: 38px
  padding: 0 13px
  border: 1px solid transparent
  border-radius: 6px
  font-weight: 650
  cursor: pointer

.primary-button
  color: #fff
  background: #bd394d

.secondary-button
  border-color: var(--border-subtle)
  color: var(--text-primary)
  background: var(--surface-panel)

.toggle-row
  max-width: 460px
  display: flex
  align-items: center
  justify-content: space-between
  gap: 16px

  strong, small
    display: block

  small
    margin-top: 5px
    color: var(--text-muted)

  input
    width: 18px
    height: 18px
    accent-color: #bd394d

.saved-message
  color: #23734b
  font-size: 13px
  animation: reveal 180ms ease both

@keyframes reveal
  from
    opacity: 0
    transform: translateY(4px)
  to
    opacity: 1
    transform: translateY(0)

@media (max-width: 720px)
  .settings-layout
    grid-template-columns: 1fr
    gap: 20px

  .settings-nav
    position: static
    display: flex
    overflow-x: auto
    border-bottom: 1px solid var(--border-subtle)

  .settings-nav a
    white-space: nowrap

@media (prefers-reduced-motion: reduce)
  .saved-message
    animation: none
</style>
