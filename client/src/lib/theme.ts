// ─────────────────────────────────────────────────────────────
//  ACTIVE THEME — change this one value to switch palettes
//  Options: "navyTeal" | "charcoalAmber" | "slateIndigo"
// ─────────────────────────────────────────────────────────────
export const ACTIVE_THEME = "navyTeal";

// ─────────────────────────────────────────────────────────────

interface ThemeConfig {
  navbar: string;         // navbar + footer background
  primary: string;        // accent colour (buttons, links, icons, skill bars)
  primaryHover: string;   // hover state for primary
  primaryLight: string;   // light tint for badges / tag backgrounds
  primaryLightText: string; // text colour on primaryLight bg
  heroBg: string;         // hero section background
  sectionAltBg: string;   // alternate section background (skills tag bg etc.)
  skillBarAlt: string;    // second skill bar colour (supporting skills)
  eduDot: string;         // education timeline dot
  eduBadgeBg: string;     // education period badge background
  eduBadgeText: string;   // education period badge text
}

const themes: Record<string, ThemeConfig> = {
  navyTeal: {
    navbar:           "#0f1f3d",
    primary:          "#0d9488",
    primaryHover:     "#0f766e",
    primaryLight:     "#ccfbf1",
    primaryLightText: "#0d9488",
    heroBg:           "#f0f9ff",
    sectionAltBg:     "#f8fafc",
    skillBarAlt:      "#0d9488",
    eduDot:           "#0d9488",
    eduBadgeBg:       "#ccfbf1",
    eduBadgeText:     "#0d9488",
  },
  charcoalAmber: {
    navbar:           "#1c1c2e",
    primary:          "#f59e0b",
    primaryHover:     "#d97706",
    primaryLight:     "#fef3c7",
    primaryLightText: "#d97706",
    heroBg:           "#f9fafb",
    sectionAltBg:     "#f9fafb",
    skillBarAlt:      "#f59e0b",
    eduDot:           "#f59e0b",
    eduBadgeBg:       "#fef3c7",
    eduBadgeText:     "#d97706",
  },
  slateIndigo: {
    navbar:           "#1e293b",
    primary:          "#6366f1",
    primaryHover:     "#4f46e5",
    primaryLight:     "#e0e7ff",
    primaryLightText: "#4f46e5",
    heroBg:           "#f8fafc",
    sectionAltBg:     "#f8fafc",
    skillBarAlt:      "#6366f1",
    eduDot:           "#6366f1",
    eduBadgeBg:       "#e0e7ff",
    eduBadgeText:     "#4f46e5",
  },
};

export const theme = themes[ACTIVE_THEME];
