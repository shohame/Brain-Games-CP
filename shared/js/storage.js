export const SETTINGS_KEY = "brain-games:v1:settings";
export const FAVORITES_KEY = "brain-games:v1:favorites";

export function safeRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function safeWrite(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function getGameKey(id) {
  return `brain-games:v1:game:${id}`;
}
