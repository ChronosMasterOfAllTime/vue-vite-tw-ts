import { mountComponent } from "@test/unit/testhelper";
import { VueWrapper } from "@vue/test-utils";
import { ComponentPublicInstance } from "vue";
import App from "@/App.vue";
import router from "@/router";
import { usePreferencesStore } from "@/store";
import HelloWorld from "@/views/HelloWorld.vue";

describe("App.vue", () => {
  let wrapper: VueWrapper<ComponentPublicInstance<typeof App>>;
  beforeEach(() => {
    wrapper = mountComponent<typeof App>(App, {}, { stubActions: false }, true);
    usePreferencesStore().setThemePreference("light");
  });

  afterEach(() => {
    wrapper?.unmount();
  });

  test("should mount", async () => {
    expect(wrapper.exists()).toBe(true);

    router.push({ name: "overview" });
    await router.isReady();

    expect(wrapper.findComponent(HelloWorld).exists()).toBe(true);
  });

  test("should switch to dark mode", async () => {
    const accountMenu = wrapper.find('[data-cy="user-menu-trigger"]');
    await accountMenu.trigger("click");

    const button = wrapper.find('[data-cy="menu-theme-dark"]');

    expect(button.exists()).toBe(true);

    await button.trigger("click");

    await wrapper.vm.$nextTick();

    expect(usePreferencesStore().isDark).toBe(true);
    expect(wrapper.find('[data-cy="app"]').classes()).toContain("dark");
  });

  test("should expand the sidebar on hover and collapse on leave", async () => {
    const sidebar = wrapper.find('[data-cy="sidebar"]');

    expect(sidebar.exists()).toBe(true);

    await sidebar.trigger("mouseenter");
    expect(sidebar.classes()).toContain("sidebar--expanded");

    await sidebar.trigger("mouseleave");
    expect(sidebar.classes()).not.toContain("sidebar--expanded");
  });
});
