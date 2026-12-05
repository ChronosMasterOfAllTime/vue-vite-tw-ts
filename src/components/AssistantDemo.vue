<template>
  <button
    v-if="!open"
    class="assistant-launcher"
    type="button"
    aria-label="Open assistant demo"
    data-cy="assistant-launcher"
    ref="launcher"
    @click="openAssistant"
  >
    <Comments aria-hidden="true" />
    <span>Assistant demo</span>
  </button>

  <Transition name="assistant-panel">
    <section
      v-if="open"
      class="assistant-panel"
      aria-label="Assistant demo"
      role="dialog"
      aria-modal="false"
      data-cy="assistant-panel"
    >
      <header class="assistant-header">
        <div class="assistant-heading">
          <span class="assistant-mark"><Comments aria-hidden="true" /></span>
          <div>
            <h2>Assistant demo</h2>
            <p>Sample replies · no AI connected</p>
          </div>
        </div>
        <div class="assistant-header-actions">
          <button
            type="button"
            class="icon-button"
            aria-label="Start a new chat"
            title="New chat"
            data-cy="assistant-new-chat"
            @click="startConversation"
          >
            <Plus aria-hidden="true" />
          </button>
          <button
            type="button"
            class="icon-button"
            aria-label="Close assistant demo"
            title="Close"
            data-cy="assistant-close"
            @click="closeAssistant"
          >
            <Close aria-hidden="true" />
          </button>
        </div>
      </header>

      <nav class="conversation-list" aria-label="Sample conversations">
        <button
          v-for="conversation in conversations"
          :key="conversation.id"
          type="button"
          :class="{ active: conversation.id === activeConversationId }"
          :aria-pressed="conversation.id === activeConversationId"
          :data-cy="`assistant-chat-${conversation.id}`"
          :title="conversation.title"
          @click="activeConversationId = conversation.id"
        >
          {{ conversation.title }}
        </button>
      </nav>

      <div ref="messageList" class="message-list" role="log" aria-live="polite">
        <div
          v-for="message in activeConversation.messages"
          :key="message.id"
          class="message-row"
          :class="`message-row--${message.role}`"
        >
          <span v-if="message.role === 'assistant'" class="message-mark">
            <Comments aria-hidden="true" />
          </span>
          <p>{{ message.text }}</p>
        </div>
      </div>

      <form class="composer" @submit.prevent="sendMessage">
        <label class="visually-hidden" for="assistant-message"
          >Message the demo assistant</label
        >
        <textarea
          id="assistant-message"
          ref="messageInput"
          v-model="draft"
          data-cy="assistant-input"
          rows="1"
          maxlength="500"
          placeholder="Ask a sample question..."
          @keydown.enter.exact.prevent="sendMessage"
        ></textarea>
        <button
          type="submit"
          class="send-button"
          aria-label="Send message"
          data-cy="assistant-send"
          :disabled="!draft.trim()"
        >
          <PaperPlane aria-hidden="true" />
        </button>
      </form>
      <p class="assistant-disclaimer">
        Local demo conversation. Messages are not sent anywhere.
      </p>
    </section>
  </Transition>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from "vue";

interface ChatMessage {
  id: number;
  role: "assistant" | "user";
  text: string;
}

interface Conversation {
  id: number;
  title: string;
  messages: ChatMessage[];
}

let nextId = 10;
const open = ref(false);
const draft = ref("");
const messageList = ref<HTMLElement | null>(null);
const launcher = ref<HTMLButtonElement | null>(null);
const messageInput = ref<HTMLTextAreaElement | null>(null);
const conversations = ref<Conversation[]>([
  {
    id: 1,
    title: "Project brief",
    messages: [
      {
        id: 1,
        role: "assistant",
        text: "I can help shape a project brief. Start with the outcome you want to create.",
      },
      {
        id: 2,
        role: "user",
        text: "What should a useful brief include?",
      },
      {
        id: 3,
        role: "assistant",
        text: "Try an outcome, audience, owner, and first milestone. Keep the first draft short enough to review together.",
      },
    ],
  },
  {
    id: 2,
    title: "Sprint retro",
    messages: [
      {
        id: 4,
        role: "assistant",
        text: "A retrospective works best when the team leaves with one specific experiment.",
      },
      {
        id: 5,
        role: "user",
        text: "How do we turn feedback into an action?",
      },
      {
        id: 6,
        role: "assistant",
        text: "Choose one observation, name an owner, and agree when you will check whether the change helped.",
      },
    ],
  },
]);
const activeConversationId = ref(1);
const activeConversation = computed(
  () =>
    conversations.value.find(
      (conversation) => conversation.id === activeConversationId.value,
    ) ?? conversations.value[0],
);

function sampleReply(text: string) {
  if (/project|brief|milestone/i.test(text)) {
    return "A useful next step is to write down the outcome, the owner, and one milestone you can review.";
  }
  if (/team|retro|feedback/i.test(text)) {
    return "Turn one observation into a small experiment, assign an owner, and pick a date to review it.";
  }
  return "This is a canned sample reply. Connect your own assistant service to make this conversation dynamic.";
}

function sendMessage() {
  const text = draft.value.trim();
  if (!text) return;

  activeConversation.value.messages.push({ id: nextId++, role: "user", text });
  activeConversation.value.messages.push({
    id: nextId++,
    role: "assistant",
    text: sampleReply(text),
  });
  draft.value = "";
}

function startConversation() {
  const id = nextId++;
  conversations.value.unshift({
    id,
    title: "New conversation",
    messages: [
      {
        id: nextId++,
        role: "assistant",
        text: "This is a local sample thread. Add a prompt to try the canned reply examples.",
      },
    ],
  });
  activeConversationId.value = id;
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && open.value) closeAssistant();
}

async function openAssistant() {
  open.value = true;
  document.addEventListener("keydown", handleKeydown);
  await nextTick();
  messageInput.value?.focus();
}

function closeAssistant() {
  open.value = false;
  document.removeEventListener("keydown", handleKeydown);
  void nextTick(() => launcher.value?.focus());
}

watch(
  () => activeConversation.value.messages.length,
  async () => {
    await nextTick();
    if (messageList.value) {
      messageList.value.scrollTop = messageList.value.scrollHeight;
    }
  },
);

onBeforeUnmount(() => document.removeEventListener("keydown", handleKeydown));
</script>

<style lang="sass" scoped>
.assistant-launcher
  position: fixed
  right: 24px
  bottom: 24px
  z-index: 45
  min-height: 48px
  display: inline-flex
  align-items: center
  gap: 10px
  padding: 0 16px
  border: 0
  border-radius: 999px
  color: #fff
  background: #bd394d
  box-shadow: 0 8px 26px rgba(62, 24, 31, 0.24)
  font-weight: 700
  cursor: pointer
  isolation: isolate
  transition: background 160ms ease, transform 160ms ease, box-shadow 160ms ease

  &::before
    position: absolute
    z-index: -1
    inset: -3px
    padding: 3px
    border-radius: inherit
    background: linear-gradient(
      110deg,
      #62d3bd,
      #d3dd78,
      #f2b36f,
      #e78483
    )
    content: ''
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)
    -webkit-mask-composite: xor
    mask-composite: exclude

  &:hover
    background: #a92d43
    box-shadow: 0 10px 30px rgba(62, 24, 31, 0.3)
    transform: translateY(-2px)

  &:focus-visible
    outline: 2px solid #d9485f
    outline-offset: 3px

.assistant-panel
  position: fixed
  right: 24px
  bottom: 24px
  z-index: 50
  width: min(390px, calc(100vw - 32px))
  height: min(590px, calc(100dvh - 48px))
  display: grid
  grid-template-rows: auto auto minmax(0, 1fr) auto auto
  overflow: hidden
  border: 1px solid var(--border-subtle)
  border-radius: 12px
  color: var(--text-primary)
  background: var(--surface-panel)
  box-shadow: 0 20px 60px rgba(17, 24, 31, 0.22)

.assistant-header
  display: flex
  align-items: center
  justify-content: space-between
  gap: 12px
  padding: 16px
  border-bottom: 1px solid var(--border-subtle)

.assistant-heading
  min-width: 0
  display: flex
  align-items: center
  gap: 11px

  h2
    margin: 0
    font-size: 15px

  p
    margin: 4px 0 0
    color: var(--text-muted)
    font-size: 11px

.assistant-mark
  width: 36px
  height: 36px
  flex: 0 0 36px
  display: grid
  place-items: center
  border-radius: 9px
  color: #bd394d
  background: var(--surface-active)

.assistant-header-actions
  display: flex
  gap: 4px

.icon-button
  width: 34px
  height: 34px
  display: grid
  place-items: center
  border: 0
  border-radius: 6px
  color: var(--text-muted)
  background: transparent
  cursor: pointer

  &:hover
    color: var(--text-primary)
    background: var(--surface-subtle)

  &:focus-visible
    outline: 2px solid #d9485f
    outline-offset: 2px

.conversation-list
  display: flex
  gap: 6px
  padding: 10px 12px
  overflow-x: auto
  border-bottom: 1px solid var(--border-subtle)

  button
    max-width: 140px
    min-height: 30px
    overflow: hidden
    padding: 0 10px
    border: 1px solid transparent
    border-radius: 999px
    color: var(--text-muted)
    background: transparent
    font-size: 12px
    text-overflow: ellipsis
    white-space: nowrap
    cursor: pointer

    &:hover
      background: var(--surface-subtle)

    &.active
      border-color: var(--border-subtle)
      color: var(--text-primary)
      background: var(--surface-subtle)

.message-list
  display: flex
  flex-direction: column
  gap: 14px
  padding: 16px
  overflow-y: auto
  overscroll-behavior: contain

.message-row
  display: flex
  align-items: flex-start
  gap: 8px
  animation: message-in 180ms ease both

  p
    max-width: 84%
    margin: 0
    padding: 10px 12px
    border: 1px solid var(--border-subtle)
    border-radius: 10px
    background: var(--surface-subtle)
    font-size: 13px
    line-height: 1.5

.message-row--user
  justify-content: flex-end

  p
    border-color: transparent
    color: #fff
    background: #bd394d

.message-mark
  width: 24px
  height: 24px
  flex: 0 0 24px
  display: grid
  place-items: center
  border-radius: 50%
  color: #bd394d
  background: var(--surface-active)
  font-size: 11px

.composer
  display: flex
  align-items: flex-end
  gap: 8px
  padding: 12px
  border-top: 1px solid var(--border-subtle)

  textarea
    min-height: 42px
    max-height: 100px
    flex: 1
    resize: none
    padding: 11px 12px
    border: 1px solid var(--border-subtle)
    border-radius: 8px
    color: var(--text-primary)
    background: var(--surface-panel)
    font: inherit
    font-size: 13px

    &:focus-visible
      outline: 2px solid rgba(217, 72, 95, 0.45)
      outline-offset: 1px

.send-button
  width: 40px
  height: 40px
  flex: 0 0 40px
  display: grid
  place-items: center
  border: 0
  border-radius: 8px
  color: #fff
  background: #bd394d
  cursor: pointer

  &:disabled
    color: var(--text-muted)
    background: var(--surface-subtle)
    cursor: not-allowed

.assistant-disclaimer
  margin: 0
  padding: 0 12px 12px
  color: var(--text-muted)
  font-size: 10px
  text-align: center

.assistant-panel-enter-active,
.assistant-panel-leave-active
  transition: opacity 160ms ease, transform 160ms ease

.assistant-panel-enter-from,
.assistant-panel-leave-to
  opacity: 0
  transform: translateY(8px) scale(0.99)

@keyframes message-in
  from
    opacity: 0
    transform: translateY(4px)
  to
    opacity: 1
    transform: translateY(0)

.visually-hidden
  position: absolute
  width: 1px
  height: 1px
  overflow: hidden
  clip: rect(0, 0, 0, 0)
  white-space: nowrap

@media (max-width: 720px)
  .assistant-launcher
    right: 14px
    bottom: 88px

  .assistant-panel
    left: 12px
    right: 12px
    bottom: 82px
    width: auto
    max-width: 390px
    height: min(590px, calc(100dvh - 106px))

@media (prefers-reduced-motion: reduce)
  .assistant-launcher,
  .assistant-panel-enter-active,
  .assistant-panel-leave-active,
  .message-row
    animation: none
    transition: none
</style>
