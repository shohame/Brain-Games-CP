export const translations = {
  en: {
    language: "Language", theme: "Theme", themeSystem: "System", themeLight: "Light", themeDark: "Dark",
    eyebrow: "Classic thinking games", title: "Choose a brain workout",
    intro: "Play original, accessible strategy and logic games in English or Hebrew.",
    search: "Search", searchPlaceholder: "Search games", category: "Category", allCategories: "All categories",
    favorites: "Favorites", completed: "completed games"
  },
  he: {
    language: "שפה", theme: "ערכת נושא", themeSystem: "מערכת", themeLight: "בהיר", themeDark: "כהה",
    eyebrow: "משחקי חשיבה קלאסיים", title: "בחרו אתגר מנטלי",
    intro: "שחקו במשחקי אסטרטגיה והיגיון מקוריים ונגישים באנגלית או בעברית.",
    search: "חיפוש", searchPlaceholder: "חפשו משחקים", category: "קטגוריה", allCategories: "כל הקטגוריות",
    favorites: "מועדפים", completed: "משחקים מושלמים"
  }
};

export function t(language, key) {
  return translations[language]?.[key] ?? translations.en[key] ?? key;
}
