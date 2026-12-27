export const themeStorageKey = "nexus.theme";

export type ThemeChoice = "system" | "light" | "dark";
export type ThemeScheme = "light" | "dark";

export function oppositeScheme(scheme: ThemeScheme): ThemeScheme {
  return scheme === "dark" ? "light" : "dark";
}

export function nextThemeChoice(
  current: ThemeScheme,
  system: ThemeScheme,
): ThemeChoice {
  const target = oppositeScheme(current);
  return target === system ? "system" : target;
}

const listeners = new Set<() => void>();
let memoryChoice: ThemeChoice | null = null;

function emitThemeChange() {
  for (const listener of listeners) listener();
}

function colorSchemeMeta() {
  return document.querySelector('meta[name="color-scheme"]');
}

function persistableChoice(value: string | null): ThemeChoice {
  if (value === "light" || value === "dark") return value;
  return "system";
}

export const themeBootScript = `(function(){document.documentElement.classList.add("js");try{var t=localStorage.getItem(${JSON.stringify(themeStorageKey)});if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t);document.documentElement.style.colorScheme=t;var m=document.querySelector('meta[name="color-scheme"]');if(m)m.content=t;}}catch(e){}})();`;

export function readPersistedTheme(): ThemeChoice {
  try {
    return persistableChoice(localStorage.getItem(themeStorageKey));
  } catch {
    return memoryChoice ?? "system";
  }
}

export function subscribeTheme(onChange: () => void) {
  listeners.add(onChange);
  const onStorage = (event: StorageEvent) => {
    if (event.key === themeStorageKey || event.key === null) {
      memoryChoice = null;
      applyTheme(readPersistedTheme());
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function readStoredTheme(): ThemeChoice {
  if (memoryChoice) return memoryChoice;
  return readPersistedTheme();
}

export function applyTheme(choice: ThemeChoice) {
  memoryChoice = choice;
  const root = document.documentElement;
  const meta = colorSchemeMeta();
  if (choice === "system") {
    root.removeAttribute("data-theme");
    root.style.colorScheme = "light dark";
    if (meta) meta.setAttribute("content", "light dark");
    try {
      localStorage.removeItem(themeStorageKey);
    } catch {
      /* Storage can be blocked. The page still follows the system. */
    }
    emitThemeChange();
    return;
  }
  root.setAttribute("data-theme", choice);
  root.style.colorScheme = choice;
  if (meta) meta.setAttribute("content", choice);
  try {
    localStorage.setItem(themeStorageKey, choice);
  } catch {
    /* Storage can be blocked. The choice still applies for this page. */
  }
  emitThemeChange();
}
