export const SITE_THEME_KEY = "portfolio-theme";
export const SITE_THEME_COLORS = { dark: "#0a0909", light: "#fffdfa" };

export function applySiteTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", SITE_THEME_COLORS[theme]);
}
