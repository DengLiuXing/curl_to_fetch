import { ref, watch } from 'vue';

const STORAGE_KEY = 'curl-to-fetch-theme';
const themes = ['default', 'light', 'warm', 'green'];

export function useTheme() {
  const currentTheme = ref(localStorage.getItem(STORAGE_KEY) || 'default');

  function applyTheme(theme) {
    if (theme === 'default') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', theme);
    }
  }

  function setTheme(theme) {
    if (!themes.includes(theme)) return;
    currentTheme.value = theme;
  }

  watch(currentTheme, (theme) => {
    applyTheme(theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }, { immediate: true });

  return {
    themes,
    currentTheme,
    setTheme
  };
}
