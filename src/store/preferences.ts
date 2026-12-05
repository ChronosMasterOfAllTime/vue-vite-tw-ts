import { defineStore } from "pinia";

export type ThemePreference = "light" | "system" | "dark";

function readStoredString(key: string, fallback: string): string {
  if (typeof localStorage === "undefined") return fallback;
  return localStorage.getItem(key)?.trim() || fallback;
}

function readStoredBoolean(key: string, fallback: boolean): boolean {
  if (typeof localStorage === "undefined") return fallback;
  const saved = localStorage.getItem(key);
  return saved === null ? fallback : saved === "true";
}

function readThemePreference(): ThemePreference {
  if (typeof localStorage === "undefined") return "system";

  const saved = localStorage.getItem("themePreference");
  if (saved === "light" || saved === "system" || saved === "dark") {
    return saved;
  }

  const legacyDark = localStorage.getItem("dark");
  if (legacyDark !== null) return legacyDark === "true" ? "dark" : "light";

  return "system";
}

function readSystemTheme(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

export const usePreferencesStore = defineStore("preferences", {
  state: () => ({
    themePreference: readThemePreference(),
    systemPrefersDark: readSystemTheme(),
    workspaceName: readStoredString("workspaceName", "Chronos workspace"),
    profileName: readStoredString("profileName", "Explorer"),
    email: readStoredString("profileEmail", "explorer@example.com"),
    emailNotifications: readStoredBoolean("emailNotifications", true),
  }),
  getters: {
    isDark: (state) =>
      state.themePreference === "dark" ||
      (state.themePreference === "system" && state.systemPrefersDark),
  },
  actions: {
    setThemePreference(preference: ThemePreference) {
      this.themePreference = preference;
      if (typeof localStorage !== "undefined") {
        localStorage.setItem("themePreference", preference);
      }
    },
    setSystemTheme(isDark: boolean) {
      this.systemPrefersDark = isDark;
    },
    updateProfile(name: string, email: string) {
      this.profileName = name.trim() || "Explorer";
      this.email = email.trim();
      if (typeof localStorage !== "undefined") {
        localStorage.setItem("profileName", this.profileName);
        localStorage.setItem("profileEmail", this.email);
      }
    },
    updateWorkspaceName(name: string) {
      this.workspaceName = name.trim() || "Chronos workspace";
      if (typeof localStorage !== "undefined") {
        localStorage.setItem("workspaceName", this.workspaceName);
      }
    },
    setEmailNotifications(enabled: boolean) {
      this.emailNotifications = enabled;
      if (typeof localStorage !== "undefined") {
        localStorage.setItem("emailNotifications", `${enabled}`);
      }
    },
  },
});
