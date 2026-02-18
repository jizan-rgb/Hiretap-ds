import { useState } from "react";
import logo from "./assets/logo.png";

const TABS = ["Primitives", "Tokens", "Typography", "Spacing", "Components"];

// ═══════════════════════════════════════════
// COLOR PRIMITIVES
// ═══════════════════════════════════════════
const primitives = {
  base: { Dark: "#000000", Light: "#FFFFFF" },
  neutral: {
    50: "#FAFAFA", 100: "#F5F5F5", 200: "#EEEEEE", 300: "#E0E0E0", 400: "#BDBDBD",
    500: "#9E9E9E", 600: "#757575", 700: "#616161", 800: "#424242", 900: "#212121",
  },
  blue: {
    50: "#E8F2FF", 100: "#C5DFFF", 200: "#9ECAFF", 300: "#77B5FF", 400: "#50A0FF",
    500: "#0078FF", 600: "#0065DB", 700: "#0052B7", 800: "#003F93", 900: "#002C6F",
  },
  pink: {
    50: "#FFF2F9", 100: "#FFD9ED", 200: "#FFC0E1", 300: "#FFA7D5", 400: "#FF98D6",
    500: "#F070B8", 600: "#D44F9A", 700: "#B8347D", 800: "#9C1F60", 900: "#800F43",
  },
  turquoise: {
    50: "#E6FFF8", 100: "#B3FFEB", 200: "#80FFDF", 300: "#4DFFD2", 400: "#1AFFC6",
    500: "#00DFB6", 600: "#00B896", 700: "#009176", 800: "#006A56", 900: "#004436",
  },
  yellow: {
    50: "#FFFAEB", 100: "#FFF0C2", 200: "#FFE699", 300: "#FFDC70", 400: "#FFD247",
    500: "#FEC600", 600: "#D4A600", 700: "#AA8600", 800: "#806500", 900: "#554400",
  },
  red: {
    50: "#FFF5F5", 100: "#FFDAD9", 200: "#FFB4B2", 300: "#FF8A87", 400: "#FF6560",
    500: "#E53935", 600: "#C62828", 700: "#A71E1E", 800: "#871515", 900: "#650F0F",
  },
  green: {
    50: "#EDFFF6", 100: "#C8FFE5", 200: "#96FFD0", 300: "#5CEBB2", 400: "#2DD496",
    500: "#10B981", 600: "#059669", 700: "#047857", 800: "#065F46", 900: "#064E3B",
  },
};

// ═══════════════════════════════════════════
// COLOR TOKENS (Light / Dark)
// ═══════════════════════════════════════════
const tokens = {
  surface: {
    primary: { light: "#FFFFFF", dark: "#121212", ref_l: "Base/Light", ref_d: "Custom" },
    secondary: { light: "#FAFAFA", dark: "#1E1E1E", ref_l: "Neutral/50", ref_d: "Custom" },
    tertiary: { light: "#F5F5F5", dark: "#2C2C2C", ref_l: "Neutral/100", ref_d: "Custom" },
    quaternary: { light: "#EEEEEE", dark: "#383838", ref_l: "Neutral/200", ref_d: "Custom" },
    quinary: { light: "#E0E0E0", dark: "#444444", ref_l: "Neutral/300", ref_d: "Custom" },
    inverted: { light: "#212121", dark: "#F5F5F5", ref_l: "Neutral/900", ref_d: "Neutral/100" },
    brand: { light: "#0078FF", dark: "#0078FF", ref_l: "Blue/500", ref_d: "Blue/500" },
    "brand-subtle": { light: "#E8F2FF", dark: "#002C6F", ref_l: "Blue/50", ref_d: "Blue/900" },
    overlay: { light: "rgba(0,0,0,0.5)", dark: "rgba(0,0,0,0.7)", ref_l: "Base/Dark 50%", ref_d: "Base/Dark 70%" },
    elevated: { light: "#FFFFFF", dark: "#1E1E1E", ref_l: "Base/Light", ref_d: "Custom" },
    success: { light: "#EDFFF6", dark: "#064E3B", ref_l: "Green/50", ref_d: "Green/900" },
    warning: { light: "#FFFAEB", dark: "#554400", ref_l: "Yellow/50", ref_d: "Yellow/900" },
    danger: { light: "#FFF5F5", dark: "#650F0F", ref_l: "Red/50", ref_d: "Red/900" },
    info: { light: "#E8F2FF", dark: "#002C6F", ref_l: "Blue/50", ref_d: "Blue/900" },
  },
  content: {
    primary: { light: "#212121", dark: "#F5F5F5", ref_l: "Neutral/900", ref_d: "Neutral/100" },
    secondary: { light: "#616161", dark: "#BDBDBD", ref_l: "Neutral/700", ref_d: "Neutral/400" },
    tertiary: { light: "#9E9E9E", dark: "#757575", ref_l: "Neutral/500", ref_d: "Neutral/600" },
    quaternary: { light: "#BDBDBD", dark: "#616161", ref_l: "Neutral/400", ref_d: "Neutral/700" },
    inverted: { light: "#FFFFFF", dark: "#212121", ref_l: "Base/Light", ref_d: "Neutral/900" },
    brand: { light: "#0078FF", dark: "#77B5FF", ref_l: "Blue/500", ref_d: "Blue/300" },
    success: { light: "#059669", dark: "#2DD496", ref_l: "Green/600", ref_d: "Green/400" },
    warning: { light: "#D4A600", dark: "#FFD247", ref_l: "Yellow/600", ref_d: "Yellow/400" },
    danger: { light: "#E53935", dark: "#FF8A87", ref_l: "Red/500", ref_d: "Red/300" },
    info: { light: "#0078FF", dark: "#77B5FF", ref_l: "Blue/500", ref_d: "Blue/300" },
    disabled: { light: "#BDBDBD", dark: "#616161", ref_l: "Neutral/400", ref_d: "Neutral/700" },
    link: { light: "#0078FF", dark: "#9ECAFF", ref_l: "Blue/500", ref_d: "Blue/200" },
    "on-brand": { light: "#FFFFFF", dark: "#FFFFFF", ref_l: "Base/Light", ref_d: "Base/Light" },
  },
  product: {
    blue: { light: "#0078FF", dark: "#50A0FF", ref_l: "Blue/500", ref_d: "Blue/400" },
    pink: { light: "#FF98D6", dark: "#FFC0E1", ref_l: "Pink/400", ref_d: "Pink/200" },
    turquoise: { light: "#00DFB6", dark: "#4DFFD2", ref_l: "Turquoise/500", ref_d: "Turquoise/300" },
    yellow: { light: "#FEC600", dark: "#FFD247", ref_l: "Yellow/500", ref_d: "Yellow/400" },
  },
  button: {
    "primary-default": { light: "#0078FF", dark: "#0078FF", ref_l: "Blue/500", ref_d: "Blue/500" },
    "primary-hover": { light: "#0065DB", dark: "#50A0FF", ref_l: "Blue/600", ref_d: "Blue/400" },
    "primary-active": { light: "#0052B7", dark: "#0065DB", ref_l: "Blue/700", ref_d: "Blue/600" },
    "primary-disabled": { light: "#EEEEEE", dark: "#383838", ref_l: "Neutral/200", ref_d: "Custom" },
    "secondary-default": { light: "#FFFFFF", dark: "#2C2C2C", ref_l: "Base/Light", ref_d: "Custom" },
    "secondary-hover": { light: "#F5F5F5", dark: "#383838", ref_l: "Neutral/100", ref_d: "Custom" },
    "secondary-active": { light: "#EEEEEE", dark: "#444444", ref_l: "Neutral/200", ref_d: "Custom" },
    "danger-default": { light: "#E53935", dark: "#E53935", ref_l: "Red/500", ref_d: "Red/500" },
    "danger-hover": { light: "#C62828", dark: "#FF6560", ref_l: "Red/600", ref_d: "Red/400" },
    "ghost-default": { light: "transparent", dark: "transparent", ref_l: "—", ref_d: "—" },
    "ghost-hover": { light: "#F5F5F5", dark: "#2C2C2C", ref_l: "Neutral/100", ref_d: "Custom" },
  },
  input: {
    bg: { light: "#FFFFFF", dark: "#1E1E1E", ref_l: "Base/Light", ref_d: "Custom" },
    "bg-disabled": { light: "#F5F5F5", dark: "#2C2C2C", ref_l: "Neutral/100", ref_d: "Custom" },
    "border-default": { light: "#E0E0E0", dark: "#444444", ref_l: "Neutral/300", ref_d: "Custom" },
    "border-hover": { light: "#BDBDBD", dark: "#616161", ref_l: "Neutral/400", ref_d: "Neutral/700" },
    "border-focus": { light: "#0078FF", dark: "#77B5FF", ref_l: "Blue/500", ref_d: "Blue/300" },
    "border-error": { light: "#E53935", dark: "#FF8A87", ref_l: "Red/500", ref_d: "Red/300" },
    "border-success": { light: "#10B981", dark: "#2DD496", ref_l: "Green/500", ref_d: "Green/400" },
    placeholder: { light: "#BDBDBD", dark: "#616161", ref_l: "Neutral/400", ref_d: "Neutral/700" },
  },
  border: {
    primary: { light: "#EEEEEE", dark: "#383838", ref_l: "Neutral/200", ref_d: "Custom" },
    secondary: { light: "#E0E0E0", dark: "#444444", ref_l: "Neutral/300", ref_d: "Custom" },
    tertiary: { light: "#F5F5F5", dark: "#2C2C2C", ref_l: "Neutral/100", ref_d: "Custom" },
    brand: { light: "#0078FF", dark: "#77B5FF", ref_l: "Blue/500", ref_d: "Blue/300" },
    focus: { light: "#0078FF", dark: "#77B5FF", ref_l: "Blue/500", ref_d: "Blue/300" },
    error: { light: "#E53935", dark: "#FF8A87", ref_l: "Red/500", ref_d: "Red/300" },
    success: { light: "#10B981", dark: "#2DD496", ref_l: "Green/500", ref_d: "Green/400" },
    warning: { light: "#D4A600", dark: "#FFD247", ref_l: "Yellow/600", ref_d: "Yellow/400" },
    divider: { light: "#EEEEEE", dark: "#2C2C2C", ref_l: "Neutral/200", ref_d: "Custom" },
  },
};

// ═══════════════════════════════════════════
// TYPOGRAPHY (Manrope)
// ═══════════════════════════════════════════
const typography = {
  "Display/XL": { size: 56, lineHeight: "64px", weight: 700, tracking: "-0.02em" },
  "Display/LG": { size: 48, lineHeight: "56px", weight: 700, tracking: "-0.02em" },
  "Display/MD": { size: 40, lineHeight: "48px", weight: 700, tracking: "-0.01em" },
  "Display/SM": { size: 32, lineHeight: "40px", weight: 700, tracking: "-0.01em" },
  "Heading/XL": { size: 28, lineHeight: "36px", weight: 600, tracking: "-0.01em" },
  "Heading/LG": { size: 24, lineHeight: "32px", weight: 600, tracking: "-0.005em" },
  "Heading/MD": { size: 20, lineHeight: "28px", weight: 600, tracking: "0em" },
  "Heading/SM": { size: 18, lineHeight: "26px", weight: 600, tracking: "0em" },
  "Heading/XS": { size: 16, lineHeight: "24px", weight: 600, tracking: "0em" },
  "Body/LG": { size: 18, lineHeight: "28px", weight: 400, tracking: "0em" },
  "Body/MD": { size: 16, lineHeight: "24px", weight: 400, tracking: "0em" },
  "Body/SM": { size: 14, lineHeight: "20px", weight: 400, tracking: "0em" },
  "Body/XS": { size: 12, lineHeight: "16px", weight: 400, tracking: "0.01em" },
  "Label/LG": { size: 16, lineHeight: "24px", weight: 500, tracking: "0.005em" },
  "Label/MD": { size: 14, lineHeight: "20px", weight: 500, tracking: "0.005em" },
  "Label/SM": { size: 12, lineHeight: "16px", weight: 500, tracking: "0.01em" },
  "Label/XS": { size: 11, lineHeight: "14px", weight: 500, tracking: "0.02em" },
  "Caption/MD": { size: 12, lineHeight: "16px", weight: 400, tracking: "0.01em" },
  "Caption/SM": { size: 11, lineHeight: "14px", weight: 400, tracking: "0.02em" },
  "Overline": { size: 11, lineHeight: "14px", weight: 600, tracking: "0.08em" },
};

// ═══════════════════════════════════════════
// SPACING
// ═══════════════════════════════════════════
const spacing = [0, 1, 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 128];
const radii = { none: 0, xs: 2, sm: 4, md: 8, lg: 12, xl: 16, "2xl": 20, "3xl": 24, full: 9999 };
const shadows = {
  xs: "0 1px 2px rgba(0,0,0,0.05)",
  sm: "0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)",
  md: "0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.06)",
  lg: "0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)",
  xl: "0 20px 25px rgba(0,0,0,0.1), 0 8px 10px rgba(0,0,0,0.04)",
  "2xl": "0 25px 50px rgba(0,0,0,0.15)",
};

// ═══════════════════════════════════════════
// HELPER: isDark text needed?
// ═══════════════════════════════════════════
function textFor(hex) {
  if (!hex || hex === "transparent" || hex.startsWith("rgba")) return "#212121";
  const c = hex.replace("#", "");
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  return (r * 0.299 + g * 0.587 + b * 0.114) > 150 ? "#212121" : "#FFFFFF";
}

// ═══════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════
export default function HireTapDS() {
  const [tab, setTab] = useState(0);
  const [mode, setMode] = useState("light");
  const isDark = mode === "dark";
  const bg = isDark ? "#0F0F0F" : "#FFFFFF";
  const fg = isDark ? "#F5F5F5" : "#212121";
  const fg2 = isDark ? "#BDBDBD" : "#616161";
  const fg3 = isDark ? "#757575" : "#9E9E9E";
  const brd = isDark ? "#2C2C2C" : "#EEEEEE";
  const surf2 = isDark ? "#1A1A1A" : "#FAFAFA";
  const surf3 = isDark ? "#242424" : "#F5F5F5";
  const blue = "#0078FF";

  return (
    <div className={isDark ? "dark" : ""} style={{ fontFamily: "'Manrope', sans-serif", background: bg, color: fg, minHeight: "100vh", transition: "all 0.3s" }}>

      {/* HEADER */}
      <div style={{ borderBottom: "none", padding: "20px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#3130D0", zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <img src={logo} alt="HireTap Logo" height="40" style={{ objectFit: 'contain' }} />
            <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.05em", background: "#0078FF", color: "#FFF", borderRadius: 4, padding: "2px 6px" }}>DESIGN SYSTEM</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button onClick={() => setMode(isDark ? "light" : "dark")} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 8, padding: "6px 14px", fontSize: 13, fontWeight: 500, cursor: "pointer", color: "#FFFFFF", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6 }}>
            {isDark ? "☀️" : "🌙"} {mode}
          </button>
        </div>
      </div>

      {/* TABS */}
      <div style={{ borderBottom: `1px solid ${brd}`, padding: "0 32px", display: "flex", gap: 0, overflowX: "auto", position: "sticky", top: 0, background: bg, zIndex: 100 }}>
        {TABS.map((t, i) => (
          <button key={t} onClick={() => setTab(i)} style={{
            padding: "14px 20px", fontSize: 13, fontWeight: tab === i ? 600 : 400, cursor: "pointer",
            border: "none", borderBottom: tab === i ? `2px solid ${blue}` : "2px solid transparent",
            background: "none", color: tab === i ? blue : fg2, fontFamily: "inherit", whiteSpace: "nowrap",
          }}>{t}</button>
        ))}
      </div>

      {/* CONTENT */}
      <div style={{ padding: "32px", maxWidth: 1280, margin: "0 auto" }}>
        {tab === 0 && <PrimitivesTab fg={fg} fg2={fg2} fg3={fg3} brd={brd} surf2={surf2} surf3={surf3} isDark={isDark} />}
        {tab === 1 && <TokensTab fg={fg} fg2={fg2} fg3={fg3} brd={brd} surf2={surf2} surf3={surf3} isDark={isDark} mode={mode} />}
        {tab === 2 && <TypographyTab fg={fg} fg2={fg2} fg3={fg3} brd={brd} surf2={surf2} isDark={isDark} />}
        {tab === 3 && <SpacingTab fg={fg} fg2={fg2} fg3={fg3} brd={brd} surf2={surf2} surf3={surf3} isDark={isDark} />}
        {tab === 4 && <ComponentsTab fg={fg} fg2={fg2} fg3={fg3} brd={brd} surf2={surf2} surf3={surf3} isDark={isDark} mode={mode} />}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
// TAB: PRIMITIVES
// ═══════════════════════════════════════════
function PrimitivesTab({ fg, fg2, fg3, brd, surf2, isDark }) {
  const Section = ({ title, colors, subtitle }) => (
    <div style={{ marginBottom: 40 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 4 }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>{title}</h3>
        {subtitle && <span style={{ fontSize: 12, color: fg3 }}>{subtitle}</span>}
      </div>
      <p style={{ fontSize: 12, color: fg3, margin: "4px 0 16px" }}>Collection: Color Primitives</p>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {Object.entries(colors).map(([k, v]) => (
          <div key={k} style={{ width: 96, textAlign: "center" }}>
            <div style={{ width: 96, height: 64, borderRadius: 8, background: v, border: `1px solid ${brd}`, marginBottom: 6 }} />
            <div style={{ fontSize: 11, fontWeight: 500, color: fg }}>{k}</div>
            <div style={{ fontSize: 10, color: fg3, fontFamily: "monospace" }}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div>
      <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>🎨 Color Primitives</h2>
      <p style={{ fontSize: 14, color: fg2, marginBottom: 32 }}>Raw color values organized by hue. These are the foundation — tokens reference these values.</p>
      <Section title="Base" colors={primitives.base} subtitle="Black & White" />
      <Section title="Neutral" colors={primitives.neutral} subtitle="Grays for UI chrome" />
      <Section title="Blue" colors={primitives.blue} subtitle="Primary brand — #0078FF" />
      <Section title="Turquoise" colors={primitives.turquoise} subtitle="Brand accent — #00DFB6" />
      <Section title="Pink" colors={primitives.pink} subtitle="Brand accent — #FF98D6" />
      <Section title="Yellow" colors={primitives.yellow} subtitle="Brand accent — #FEC600" />
      <Section title="Red" colors={primitives.red} subtitle="Semantic — Error / Danger" />
      <Section title="Green" colors={primitives.green} subtitle="Semantic — Success" />
    </div>
  );
}

// ═══════════════════════════════════════════
// TAB: TOKENS
// ═══════════════════════════════════════════
function TokensTab({ fg, fg2, fg3, brd, surf2, surf3, isDark, mode }) {
  const categories = Object.entries(tokens);
  const [cat, setCat] = useState(0);
  const activeCat = categories[cat];

  return (
    <div>
      <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>🪙 Color Tokens</h2>
      <p style={{ fontSize: 14, color: fg2, marginBottom: 24 }}>Semantic color assignments. Toggle light/dark to see both modes. Tokens reference primitives.</p>

      <div style={{ display: "flex", gap: 6, marginBottom: 24, flexWrap: "wrap" }}>
        {categories.map(([name], i) => (
          <button key={name} onClick={() => setCat(i)} style={{
            padding: "6px 14px", borderRadius: 6, fontSize: 12, fontWeight: cat === i ? 600 : 400,
            border: cat === i ? "1.5px solid #0078FF" : `1px solid ${brd}`, background: cat === i ? (isDark ? "#002C6F" : "#E8F2FF") : "transparent",
            color: cat === i ? "#0078FF" : fg2, cursor: "pointer", fontFamily: "inherit", textTransform: "capitalize",
          }}>{name}</button>
        ))}
      </div>

      <div style={{ background: surf2, borderRadius: 12, border: `1px solid ${brd}`, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "200px 1fr 100px 180px", padding: "12px 20px", borderBottom: `1px solid ${brd}`, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", color: fg3 }}>
          <span>Name</span><span>Value ({mode})</span><span>Hex</span><span>References</span>
        </div>
        {Object.entries(activeCat[1]).map(([name, val]) => {
          const hex = isDark ? val.dark : val.light;
          const ref = isDark ? val.ref_d : val.ref_l;
          return (
            <div key={name} style={{ display: "grid", gridTemplateColumns: "200px 1fr 100px 180px", padding: "10px 20px", borderBottom: `1px solid ${brd}`, alignItems: "center", fontSize: 13 }}>
              <span style={{ fontWeight: 500 }}>{name}</span>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 24, borderRadius: 4, background: hex, border: `1px solid ${brd}` }} />
              </div>
              <span style={{ fontFamily: "monospace", fontSize: 11, color: fg2 }}>{hex?.length > 9 ? "—" : hex}</span>
              <span style={{ fontSize: 11, color: fg3 }}>{ref}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
// TAB: TYPOGRAPHY
// ═══════════════════════════════════════════
function TypographyTab({ fg, fg2, fg3, brd, surf2, isDark }) {
  return (
    <div>
      <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Aa Typography</h2>
      <p style={{ fontSize: 14, color: fg2, marginBottom: 8 }}>Font: <strong>Manrope</strong> — A modern geometric sans-serif with excellent legibility.</p>
      <p style={{ fontSize: 13, color: fg3, marginBottom: 32 }}>Collection: Typography Tokens</p>

      <div style={{ background: surf2, borderRadius: 12, border: `1px solid ${brd}`, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "140px 1fr 60px 80px 60px 80px", padding: "12px 20px", borderBottom: `1px solid ${brd}`, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", color: fg3, gap: 8 }}>
          <span>Token</span><span>Preview</span><span>Size</span><span>Line H</span><span>Weight</span><span>Tracking</span>
        </div>
        {Object.entries(typography).map(([name, t]) => (
          <div key={name} style={{ display: "grid", gridTemplateColumns: "140px 1fr 60px 80px 60px 80px", padding: "12px 20px", borderBottom: `1px solid ${brd}`, alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 500, color: fg2 }}>{name}</span>
            <span style={{ fontSize: Math.min(t.size, 32), fontWeight: t.weight, lineHeight: t.size > 32 ? "1.2" : t.lineHeight, letterSpacing: t.tracking, fontFamily: "'Manrope', sans-serif", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              HireTap Design
            </span>
            <span style={{ fontSize: 12, fontFamily: "monospace", color: fg3 }}>{t.size}</span>
            <span style={{ fontSize: 12, fontFamily: "monospace", color: fg3 }}>{t.lineHeight}</span>
            <span style={{ fontSize: 12, fontFamily: "monospace", color: fg3 }}>{t.weight}</span>
            <span style={{ fontSize: 12, fontFamily: "monospace", color: fg3 }}>{t.tracking}</span>
          </div>
        ))}
      </div>

      <h3 style={{ fontSize: 16, fontWeight: 600, marginTop: 40, marginBottom: 16 }}>Font Weights Available</h3>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        {[{ w: 300, l: "Light" }, { w: 400, l: "Regular" }, { w: 500, l: "Medium" }, { w: 600, l: "SemiBold" }, { w: 700, l: "Bold" }, { w: 800, l: "ExtraBold" }].map(f => (
          <div key={f.w} style={{ background: surf2, border: `1px solid ${brd}`, borderRadius: 10, padding: "16px 24px", minWidth: 140 }}>
            <div style={{ fontSize: 28, fontWeight: f.w, fontFamily: "'Manrope', sans-serif", marginBottom: 8 }}>Ag</div>
            <div style={{ fontSize: 12, fontWeight: 500 }}>{f.l}</div>
            <div style={{ fontSize: 11, color: fg3 }}>{f.w}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
// TAB: SPACING
// ═══════════════════════════════════════════
function SpacingTab({ fg, fg2, fg3, brd, surf2, surf3, isDark }) {
  return (
    <div>
      <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>📐 Spacing & Sizing</h2>
      <p style={{ fontSize: 14, color: fg2, marginBottom: 32 }}>Consistent spacing scale, border radii, and elevation tokens.</p>

      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Space Scale</h3>
      <p style={{ fontSize: 12, color: fg3, marginBottom: 16 }}>Collection: Space Values</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 40 }}>
        {spacing.map(s => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 12, fontFamily: "monospace", width: 40, textAlign: "right", color: fg2 }}>{s}</span>
            <div style={{ width: Math.max(s * 2, 2), height: 16, borderRadius: 3, background: "#0078FF", opacity: 0.7 }} />
            <span style={{ fontSize: 11, color: fg3 }}>{s}px</span>
          </div>
        ))}
      </div>

      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Border Radius</h3>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 40 }}>
        {Object.entries(radii).map(([name, val]) => (
          <div key={name} style={{ textAlign: "center" }}>
            <div style={{ width: 56, height: 56, borderRadius: val, background: isDark ? "#2C2C2C" : "#E8F2FF", border: `2px solid #0078FF`, marginBottom: 6 }} />
            <div style={{ fontSize: 11, fontWeight: 500 }}>{name}</div>
            <div style={{ fontSize: 10, color: fg3 }}>{val}px</div>
          </div>
        ))}
      </div>

      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Elevation / Shadows</h3>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        {Object.entries(shadows).map(([name, val]) => {
          const layers = val.split(/,(?=\s*\d)/).map(l => l.trim());
          return (
            <div key={name} style={{ textAlign: "center", width: 200 }}>
              <div style={{ width: "100%", height: 64, borderRadius: 10, background: isDark ? "#1E1E1E" : "#FFFFFF", boxShadow: val, border: isDark ? "1px solid #2C2C2C" : "none", marginBottom: 8 }} />
              <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4 }}>{name}</div>
              <div style={{ background: surf3, borderRadius: 6, padding: "8px 10px", textAlign: "left" }}>
                {layers.map((layer, i) => {
                  const parts = layer.match(/^([\d-]+)px\s+([\d-]+)px\s+([\d-]+)px\s+(.+)$/);
                  if (!parts) return <div key={i} style={{ fontSize: 10, fontFamily: "monospace", color: fg3 }}>{layer}</div>;
                  return (
                    <div key={i} style={{ fontSize: 10, fontFamily: "monospace", color: fg2, marginBottom: i < layers.length - 1 ? 4 : 0 }}>
                      <span style={{ color: fg3 }}>X:</span> {parts[1]} <span style={{ color: fg3 }}>Y:</span> {parts[2]} <span style={{ color: fg3 }}>B:</span> {parts[3]} <span style={{ color: fg3 }}>C:</span> {parts[4]}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}




// TAB: COMPONENTS
// ═══════════════════════════════════════════

function ComponentsTab({ fg, fg2, fg3, brd, surf2, surf3, isDark }) {
  const [btnVariant, setBtnVariant] = useState("primary");
  const [btnSize, setBtnSize] = useState("md");
  const [activeSection, setActiveSection] = useState("buttons");
  const [toggleOn, setToggleOn] = useState(false);
  const [checkStates, setCheckStates] = useState({ a: false, b: true, c: false });
  const [inputVal, setInputVal] = useState("");
  const [progress, setProgress] = useState(68);

  // Design tokens
  const glass = isDark
    ? "rgba(255,255,255,0.04)"
    : "rgba(255,255,255,0.7)";
  const glassBorder = isDark
    ? "1px solid rgba(255,255,255,0.08)"
    : "1px solid rgba(0,0,0,0.06)";
  const glow = "0 0 24px rgba(0,120,255,0.18), 0 2px 8px rgba(0,0,0,0.12)";
  const glowGreen = "0 0 20px rgba(0,223,182,0.2)";
  const glowPink = "0 0 20px rgba(255,152,214,0.2)";
  const cardBg = isDark ? "#111827" : "#FFFFFF";
  const accentBg = isDark ? "#0F172A" : "#F0F6FF";

  const sections = [
    { id: "buttons", label: "Buttons", icon: "⬡" },
    { id: "inputs", label: "Inputs", icon: "◈" },
    { id: "badges", label: "Badges", icon: "◉" },
    { id: "toggles", label: "Toggles", icon: "⊙" },
    { id: "cards", label: "Cards", icon: "▣" },
    { id: "alerts", label: "Alerts", icon: "◬" },
    { id: "progress", label: "Progress", icon: "◐" },
    { id: "avatars", label: "Avatars", icon: "◎" },
  ];

  const btnStyles = {
    primary: {
      background: "linear-gradient(135deg, #0078FF 0%, #0052B7 100%)",
      color: "#FFF",
      border: "none",
      boxShadow: "0 0 20px rgba(0,120,255,0.4), inset 0 1px 0 rgba(255,255,255,0.15)",
    },
    secondary: {
      background: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)",
      color: fg,
      border: glassBorder,
      boxShadow: "none",
    },
    ghost: {
      background: "transparent",
      color: "#0078FF",
      border: "1px solid rgba(0,120,255,0.4)",
      boxShadow: "0 0 12px rgba(0,120,255,0.1)",
    },
    destructive: {
      background: "linear-gradient(135deg, #E53935 0%, #A71E1E 100%)",
      color: "#FFF",
      border: "none",
      boxShadow: "0 0 20px rgba(229,57,53,0.35)",
    },
    ai: {
      background: "linear-gradient(135deg, #6366F1 0%, #00DFB6 100%)",
      color: "#FFF",
      border: "none",
      boxShadow: "0 0 24px rgba(99,102,241,0.4), inset 0 1px 0 rgba(255,255,255,0.2)",
    },
  };

  const sizeStyles = {
    sm: { padding: "6px 14px", fontSize: 12, borderRadius: 8, height: 32 },
    md: { padding: "9px 20px", fontSize: 14, borderRadius: 10, height: 40 },
    lg: { padding: "12px 28px", fontSize: 15, borderRadius: 12, height: 48 },
  };

  const SectionCard = ({ title, children, accent }) => (
    <div style={{
      background: cardBg,
      borderRadius: 20,
      border: glassBorder,
      overflow: "hidden",
      boxShadow: isDark ? "0 4px 32px rgba(0,0,0,0.4)" : "0 4px 24px rgba(0,0,0,0.06)",
      position: "relative",
    }}>
      {accent && (
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 2,
          background: accent,
        }} />
      )}
      <div style={{ padding: 28 }}>{children}</div>
    </div>
  );

  const Label = ({ children }) => (
    <div style={{
      fontSize: 11, fontWeight: 700, letterSpacing: "0.1em",
      textTransform: "uppercase", color: fg3, marginBottom: 16,
      display: "flex", alignItems: "center", gap: 8,
    }}>
      <div style={{ width: 16, height: 1, background: fg3, opacity: 0.4 }} />
      {children}
      <div style={{ flex: 1, height: 1, background: fg3, opacity: 0.1 }} />
    </div>
  );

  const Token = ({ label, value }) => (
    <div style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "7px 0", borderBottom: `1px solid ${isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)"}`,
    }}>
      <span style={{ fontSize: 12, color: fg3 }}>{label}</span>
      <span style={{
        fontSize: 11, fontFamily: "'Courier New', monospace", fontWeight: 600,
        color: "#0078FF", background: isDark ? "rgba(0,120,255,0.1)" : "#E8F2FF",
        padding: "2px 8px", borderRadius: 4,
      }}>{value}</span>
    </div>
  );

  return (
    <div>
      <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
        @keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
        @keyframes pulse-glow { 0%,100% { opacity:0.6; } 50% { opacity:1; } }
        @keyframes ai-scan { 0% { transform: translateY(-100%); } 100% { transform: translateY(400%); } }
        .ht-comp-btn:hover { filter: brightness(1.1); transform: translateY(-1px); transition: all 0.15s; }
        .ht-comp-btn:active { transform: translateY(0); filter: brightness(0.95); }
        .ht-nav-pill:hover { background: rgba(0,120,255,0.12) !important; color: #0078FF !important; }
      `}</style>

      {/* Header */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "linear-gradient(135deg, #0078FF, #00DFB6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: glow, fontSize: 16,
          }}>🧩</div>
          <div>
            <h2 style={{ fontSize: 26, fontWeight: 800, margin: 0, letterSpacing: "-0.02em" }}>
              <span style={{ background: "linear-gradient(135deg, #0078FF, #00DFB6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Component Library
              </span>
            </h2>
          </div>
        </div>
        <p style={{ fontSize: 14, color: fg3, margin: 0, maxWidth: 500 }}>
          Futuristic UI components crafted for AI-powered hiring products. Each component is precision-engineered for clarity, speed, and delight.
        </p>
      </div>

      {/* Section Nav Pills */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 40 }}>
        {sections.map(s => (
          <button
            key={s.id}
            className="ht-nav-pill"
            onClick={() => setActiveSection(s.id)}
            style={{
              padding: "8px 16px", borderRadius: 100, fontSize: 13, fontWeight: 500,
              cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s",
              border: activeSection === s.id ? "1px solid #0078FF" : glassBorder,
              background: activeSection === s.id ? "rgba(0,120,255,0.12)" : glass,
              color: activeSection === s.id ? "#0078FF" : fg2,
              boxShadow: activeSection === s.id ? "0 0 12px rgba(0,120,255,0.2)" : "none",
              display: "flex", alignItems: "center", gap: 6,
            }}
          >
            <span style={{ fontSize: 11 }}>{s.icon}</span> {s.label}
          </button>
        ))}
      </div>

      {/* ── BUTTONS ── */}
      {activeSection === "buttons" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {/* Variants */}
          <SectionCard title="Variants" accent="linear-gradient(90deg, #0078FF, #00DFB6)">
            <Label>Variants</Label>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {Object.entries(btnStyles).map(([variant, style]) => (
                <div key={variant} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 12, color: fg3, width: 90, textTransform: "capitalize" }}>{variant}</span>
                  <button
                    className="ht-comp-btn"
                    style={{
                      ...style, ...sizeStyles[btnSize],
                      fontFamily: "inherit", fontWeight: 600, cursor: "pointer",
                      display: "flex", alignItems: "center", gap: 6,
                    }}
                  >
                    {variant === "ai" && <span style={{ fontSize: 12 }}>✦</span>}
                    {variant.charAt(0).toUpperCase() + variant.slice(1)}
                  </button>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20, display: "flex", gap: 8 }}>
              {["sm", "md", "lg"].map(s => (
                <button key={s} onClick={() => setBtnSize(s)} style={{
                  flex: 1, padding: "6px 0", borderRadius: 8, border: glassBorder,
                  background: btnSize === s ? "rgba(0,120,255,0.12)" : "transparent",
                  color: btnSize === s ? "#0078FF" : fg3,
                  fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
                  textTransform: "uppercase", letterSpacing: "0.05em",
                }}>{s}</button>
              ))}
            </div>
          </SectionCard>

          {/* Specs + States */}
          <SectionCard accent="linear-gradient(90deg, #6366F1, #FF98D6)">
            <Label>Token Specs — {btnSize.toUpperCase()}</Label>
            <Token label="Height" value={{ sm: "32px", md: "40px", lg: "48px" }[btnSize]} />
            <Token label="Padding" value={{ sm: "6px 14px", md: "9px 20px", lg: "12px 28px" }[btnSize]} />
            <Token label="Font Size" value={{ sm: "12px", md: "14px", lg: "15px" }[btnSize]} />
            <Token label="Border Radius" value={{ sm: "8px", md: "10px", lg: "12px" }[btnSize]} />
            <Token label="Font Weight" value="600 (SemiBold)" />
            <div style={{ marginTop: 20 }}>
              <Label>States</Label>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {[
                  { label: "Default", style: { background: "linear-gradient(135deg,#0078FF,#0052B7)", color: "#FFF", boxShadow: "0 0 16px rgba(0,120,255,0.35)" } },
                  { label: "Hover", style: { background: "linear-gradient(135deg,#50A0FF,#0078FF)", color: "#FFF", boxShadow: "0 0 20px rgba(0,120,255,0.5)" } },
                  { label: "Disabled", style: { background: isDark ? "#2C2C2C" : "#EEEEEE", color: fg3, cursor: "not-allowed", opacity: 0.6 } },
                  { label: "Loading", style: { background: "linear-gradient(135deg,#0078FF,#0052B7)", color: "#FFF" } },
                ].map(s => (
                  <div key={s.label} style={{ textAlign: "center" }}>
                    <button style={{
                      ...s.style, padding: "7px 14px", borderRadius: 10, border: "none",
                      fontSize: 12, fontWeight: 600, fontFamily: "inherit", cursor: "pointer",
                      display: "flex", alignItems: "center", gap: 5,
                    }}>
                      {s.label === "Loading" && (
                        <span style={{ width: 10, height: 10, border: "2px solid rgba(255,255,255,0.4)", borderTopColor: "#FFF", borderRadius: "50%", animation: "spin 0.8s linear infinite", display: "inline-block" }} />
                      )}
                      {s.label}
                    </button>
                    <div style={{ fontSize: 10, color: fg3, marginTop: 4 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>

          {/* AI Button Showcase */}
          <div style={{
            gridColumn: "1 / -1",
            background: isDark ? "linear-gradient(135deg, #0F172A, #1E1B4B)" : "linear-gradient(135deg, #EEF2FF, #E0F2FE)",
            borderRadius: 20, padding: 32, border: glassBorder,
            display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20,
          }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6366F1", marginBottom: 8 }}>✦ AI-Powered Action</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: fg, marginBottom: 4 }}>Intelligent Button States</div>
              <div style={{ fontSize: 14, color: fg2 }}>Buttons that adapt to AI processing states with animated feedback.</div>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button className="ht-comp-btn" style={{ padding: "10px 22px", borderRadius: 12, border: "none", background: "linear-gradient(135deg, #6366F1, #00DFB6)", color: "#FFF", fontSize: 14, fontWeight: 600, fontFamily: "inherit", cursor: "pointer", boxShadow: "0 0 24px rgba(99,102,241,0.4)", display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 14 }}>✦</span> Analyze Resume
              </button>
              <button className="ht-comp-btn" style={{ padding: "10px 22px", borderRadius: 12, border: "1px solid rgba(99,102,241,0.4)", background: "rgba(99,102,241,0.08)", color: "#6366F1", fontSize: 14, fontWeight: 600, fontFamily: "inherit", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 10, height: 10, border: "2px solid rgba(99,102,241,0.3)", borderTopColor: "#6366F1", borderRadius: "50%", animation: "spin 0.8s linear infinite", display: "inline-block" }} />
                Processing...
              </button>
              <button className="ht-comp-btn" style={{ padding: "10px 22px", borderRadius: 12, border: "none", background: "linear-gradient(135deg, #10B981, #00DFB6)", color: "#FFF", fontSize: 14, fontWeight: 600, fontFamily: "inherit", cursor: "pointer", boxShadow: "0 0 20px rgba(16,185,129,0.35)", display: "flex", alignItems: "center", gap: 8 }}>
                ✓ Match Found
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── INPUTS ── */}
      {activeSection === "inputs" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <SectionCard accent="linear-gradient(90deg, #0078FF, #6366F1)">
            <Label>Input States</Label>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[
                { label: "Default", border: isDark ? "rgba(255,255,255,0.1)" : "#E0E0E0", glow: "none", placeholder: "Search candidates..." },
                { label: "Focus", border: "#0078FF", glow: "0 0 0 3px rgba(0,120,255,0.15)", placeholder: "Type to search..." },
                { label: "Success", border: "#10B981", glow: "0 0 0 3px rgba(16,185,129,0.12)", placeholder: "john@company.com" },
                { label: "Error", border: "#E53935", glow: "0 0 0 3px rgba(229,57,53,0.12)", placeholder: "Invalid format" },
                { label: "Disabled", border: isDark ? "rgba(255,255,255,0.05)" : "#EEEEEE", glow: "none", placeholder: "Disabled input", disabled: true },
              ].map(inp => (
                <div key={inp.label}>
                  <div style={{ fontSize: 11, color: fg3, marginBottom: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{inp.label}</div>
                  <div style={{ position: "relative" }}>
                    <input
                      placeholder={inp.placeholder}
                      disabled={inp.disabled}
                      style={{
                        width: "100%", boxSizing: "border-box",
                        padding: "10px 14px 10px 38px",
                        borderRadius: 10, border: `1.5px solid ${inp.border}`,
                        background: inp.disabled ? (isDark ? "#1A1A1A" : "#F5F5F5") : (isDark ? "#111827" : "#FFF"),
                        color: inp.disabled ? fg3 : fg,
                        fontSize: 14, fontFamily: "inherit",
                        boxShadow: inp.glow,
                        outline: "none", opacity: inp.disabled ? 0.5 : 1,
                      }}
                    />
                    <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 14, opacity: 0.4 }}>
                      {inp.label === "Success" ? "✓" : inp.label === "Error" ? "!" : "⌕"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <SectionCard accent="linear-gradient(90deg, #00DFB6, #0078FF)">
              <Label>AI Search Input</Label>
              <div style={{
                borderRadius: 12, border: "1.5px solid rgba(0,120,255,0.3)",
                background: isDark ? "#0F172A" : "#F0F6FF",
                padding: "12px 16px", display: "flex", alignItems: "center", gap: 10,
                boxShadow: "0 0 20px rgba(0,120,255,0.1)",
              }}>
                <span style={{ fontSize: 16, background: "linear-gradient(135deg,#0078FF,#00DFB6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontWeight: 700 }}>✦</span>
                <input
                  value={inputVal}
                  onChange={e => setInputVal(e.target.value)}
                  placeholder="Ask AI: Find senior React engineers..."
                  style={{ flex: 1, border: "none", background: "transparent", color: fg, fontSize: 14, fontFamily: "inherit", outline: "none" }}
                />
                <button style={{ padding: "6px 14px", borderRadius: 8, border: "none", background: "linear-gradient(135deg,#0078FF,#00DFB6)", color: "#FFF", fontSize: 12, fontWeight: 600, fontFamily: "inherit", cursor: "pointer" }}>Search</button>
              </div>
              <div style={{ marginTop: 12, display: "flex", gap: 6, flexWrap: "wrap" }}>
                {["React", "Remote", "5+ years", "Series B"].map(tag => (
                  <span key={tag} style={{ padding: "4px 10px", borderRadius: 100, fontSize: 11, fontWeight: 500, background: isDark ? "rgba(0,120,255,0.1)" : "#E8F2FF", color: "#0078FF", cursor: "pointer" }}>{tag}</span>
                ))}
              </div>
            </SectionCard>

            <SectionCard accent="linear-gradient(90deg, #6366F1, #FF98D6)">
              <Label>Token Specs</Label>
              <Token label="Height (SM)" value="32px" />
              <Token label="Height (MD)" value="40px" />
              <Token label="Height (LG)" value="48px" />
              <Token label="Padding" value="10px 14px" />
              <Token label="Border Radius" value="10px" />
              <Token label="Border Width" value="1.5px" />
              <Token label="Focus Ring" value="3px offset" />
            </SectionCard>
          </div>
        </div>
      )}

      {/* ── BADGES ── */}
      {activeSection === "badges" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <SectionCard accent="linear-gradient(90deg, #FEC600, #FF98D6)">
            <Label>Status Badges</Label>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 24 }}>
              {[
                { label: "Active", bg: "rgba(16,185,129,0.12)", color: "#10B981", border: "rgba(16,185,129,0.3)" },
                { label: "Pending", bg: "rgba(254,198,0,0.12)", color: "#D4A600", border: "rgba(254,198,0,0.3)" },
                { label: "Error", bg: "rgba(229,57,53,0.12)", color: "#E53935", border: "rgba(229,57,53,0.3)" },
                { label: "AI Match", bg: "rgba(99,102,241,0.12)", color: "#6366F1", border: "rgba(99,102,241,0.3)" },
                { label: "New", bg: "rgba(0,120,255,0.12)", color: "#0078FF", border: "rgba(0,120,255,0.3)" },
              ].map(b => (
                <span key={b.label} style={{
                  padding: "5px 14px", borderRadius: 100, fontSize: 12, fontWeight: 600,
                  background: b.bg, color: b.color, border: `1px solid ${b.border}`,
                  display: "inline-flex", alignItems: "center", gap: 6,
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: b.color, boxShadow: `0 0 6px ${b.color}`, animation: b.label === "Active" ? "pulse-glow 2s infinite" : "none" }} />
                  {b.label}
                </span>
              ))}
            </div>
            <Label>Count Badges</Label>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              {[3, 12, 99, "99+"].map(n => (
                <span key={n} style={{
                  minWidth: 24, height: 24, borderRadius: 100, fontSize: 11, fontWeight: 700,
                  background: "linear-gradient(135deg, #E53935, #FF6560)",
                  color: "#FFF", display: "inline-flex", alignItems: "center", justifyContent: "center",
                  padding: "0 7px", boxShadow: "0 0 10px rgba(229,57,53,0.4)",
                }}>{n}</span>
              ))}
            </div>
          </SectionCard>

          <SectionCard accent="linear-gradient(90deg, #00DFB6, #6366F1)">
            <Label>AI Confidence Badges</Label>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { label: "98% Match", color: "#10B981", bg: "rgba(16,185,129,0.1)", icon: "✦" },
                { label: "72% Match", color: "#D4A600", bg: "rgba(254,198,0,0.1)", icon: "◈" },
                { label: "41% Match", color: "#E53935", bg: "rgba(229,57,53,0.1)", icon: "◬" },
              ].map(b => (
                <div key={b.label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{
                    padding: "6px 14px", borderRadius: 100, fontSize: 12, fontWeight: 700,
                    background: b.bg, color: b.color, display: "flex", alignItems: "center", gap: 6,
                  }}>
                    <span>{b.icon}</span> {b.label}
                  </span>
                  <div style={{ flex: 1, height: 4, borderRadius: 2, background: isDark ? "#2C2C2C" : "#EEEEEE", overflow: "hidden" }}>
                    <div style={{ width: b.label, height: "100%", borderRadius: 2, background: b.color, width: b.label.split("%")[0] + "%" }} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20 }}>
              <Token label="Radius" value="100px (pill)" />
              <Token label="Padding" value="5px 14px" />
              <Token label="Font" value="12px / 600" />
              <Token label="Dot Size" value="6px" />
            </div>
          </SectionCard>
        </div>
      )}

      {/* ── TOGGLES ── */}
      {activeSection === "toggles" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <SectionCard accent="linear-gradient(90deg, #0078FF, #00DFB6)">
            <Label>Toggle Switches</Label>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[
                { label: "AI Screening", checked: toggleOn, onChange: () => setToggleOn(!toggleOn), color: "#0078FF" },
                { label: "Auto-Schedule", checked: true, color: "#10B981" },
                { label: "Email Alerts", checked: false, color: "#0078FF" },
                { label: "Disabled", checked: false, disabled: true, color: "#0078FF" },
              ].map((t, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 14, color: t.disabled ? fg3 : fg, fontWeight: 500 }}>{t.label}</span>
                  <div
                    onClick={t.disabled ? undefined : t.onChange}
                    style={{
                      width: 48, height: 26, borderRadius: 100, cursor: t.disabled ? "not-allowed" : "pointer",
                      background: t.checked ? `linear-gradient(135deg, ${t.color}, ${t.color}CC)` : (isDark ? "#2C2C2C" : "#E0E0E0"),
                      position: "relative", transition: "all 0.25s",
                      boxShadow: t.checked ? `0 0 12px ${t.color}55` : "none",
                      opacity: t.disabled ? 0.4 : 1,
                    }}
                  >
                    <div style={{
                      position: "absolute", top: 3, left: t.checked ? 25 : 3,
                      width: 20, height: 20, borderRadius: "50%", background: "#FFF",
                      transition: "left 0.25s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard accent="linear-gradient(90deg, #FF98D6, #FEC600)">
            <Label>Checkboxes</Label>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {Object.entries(checkStates).map(([key, checked], i) => (
                <div key={key} style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}
                  onClick={() => setCheckStates(s => ({ ...s, [key]: !s[key] }))}>
                  <div style={{
                    width: 20, height: 20, borderRadius: 6, border: checked ? "none" : `2px solid ${isDark ? "#444" : "#BDBDBD"}`,
                    background: checked ? "linear-gradient(135deg, #0078FF, #00DFB6)" : "transparent",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    boxShadow: checked ? "0 0 10px rgba(0,120,255,0.35)" : "none",
                    transition: "all 0.2s", flexShrink: 0,
                  }}>
                    {checked && <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                  </div>
                  <span style={{ fontSize: 14, color: fg }}>
                    {["Send interview invite", "Add to shortlist", "Schedule follow-up"][i]}
                  </span>
                </div>
              ))}
              <div style={{ display: "flex", alignItems: "center", gap: 12, opacity: 0.4 }}>
                <div style={{ width: 20, height: 20, borderRadius: 6, border: `2px solid ${isDark ? "#444" : "#BDBDBD"}`, flexShrink: 0 }} />
                <span style={{ fontSize: 14, color: fg }}>Disabled option</span>
              </div>
            </div>
            <div style={{ marginTop: 20 }}>
              <Token label="Size" value="20px × 20px" />
              <Token label="Radius" value="6px" />
              <Token label="Border" value="2px" />
              <Token label="Check Color" value="White" />
            </div>
          </SectionCard>
        </div>
      )}

      {/* ── CARDS ── */}
      {activeSection === "cards" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
          {/* Candidate Card */}
          <div style={{ background: cardBg, borderRadius: 20, border: glassBorder, overflow: "hidden", boxShadow: isDark ? "0 4px 32px rgba(0,0,0,0.4)" : "0 4px 24px rgba(0,0,0,0.06)" }}>
            <div style={{ height: 4, background: "linear-gradient(90deg, #0078FF, #00DFB6)" }} />
            <div style={{ padding: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: "linear-gradient(135deg, #0078FF, #6366F1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 700, color: "#FFF", boxShadow: glow }}>JD</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: fg }}>Jane Doe</div>
                  <div style={{ fontSize: 12, color: fg3 }}>Senior Engineer · Remote</div>
                </div>
                <span style={{ marginLeft: "auto", padding: "4px 10px", borderRadius: 100, fontSize: 11, fontWeight: 700, background: "rgba(16,185,129,0.12)", color: "#10B981", border: "1px solid rgba(16,185,129,0.25)" }}>98%</span>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
                {["React", "TypeScript", "Node.js"].map(t => (
                  <span key={t} style={{ padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 500, background: isDark ? "rgba(0,120,255,0.1)" : "#E8F2FF", color: "#0078FF" }}>{t}</span>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button style={{ flex: 1, padding: "8px 0", borderRadius: 10, border: "none", background: "linear-gradient(135deg,#0078FF,#0052B7)", color: "#FFF", fontSize: 13, fontWeight: 600, fontFamily: "inherit", cursor: "pointer" }}>Invite</button>
                <button style={{ padding: "8px 14px", borderRadius: 10, border: glassBorder, background: "transparent", color: fg2, fontSize: 13, fontWeight: 500, fontFamily: "inherit", cursor: "pointer" }}>View</button>
              </div>
            </div>
          </div>

          {/* Stat Card */}
          <div style={{ background: cardBg, borderRadius: 20, border: glassBorder, padding: 24, boxShadow: isDark ? "0 4px 32px rgba(0,0,0,0.4)" : "0 4px 24px rgba(0,0,0,0.06)" }}>
            <div style={{ height: 4, background: "linear-gradient(90deg, #6366F1, #FF98D6)", borderRadius: "4px 4px 0 0", margin: "-24px -24px 20px -24px" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(99,102,241,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>✦</div>
              <span style={{ padding: "4px 10px", borderRadius: 100, fontSize: 11, fontWeight: 600, background: "rgba(16,185,129,0.12)", color: "#10B981" }}>+24%</span>
            </div>
            <div style={{ fontSize: 32, fontWeight: 800, color: fg, letterSpacing: "-0.02em", marginBottom: 4 }}>1,284</div>
            <div style={{ fontSize: 13, color: fg3, marginBottom: 16 }}>AI-Screened Candidates</div>
            <div style={{ height: 4, borderRadius: 2, background: isDark ? "#2C2C2C" : "#EEEEEE" }}>
              <div style={{ width: "72%", height: "100%", borderRadius: 2, background: "linear-gradient(90deg, #6366F1, #00DFB6)" }} />
            </div>
          </div>

          {/* Job Card */}
          <div style={{ background: cardBg, borderRadius: 20, border: glassBorder, overflow: "hidden", boxShadow: isDark ? "0 4px 32px rgba(0,0,0,0.4)" : "0 4px 24px rgba(0,0,0,0.06)" }}>
            <div style={{ height: 4, background: "linear-gradient(90deg, #FEC600, #FF98D6)" }} />
            <div style={{ padding: 24 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#FEC600", marginBottom: 8 }}>Open Role</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: fg, marginBottom: 4 }}>Product Designer</div>
              <div style={{ fontSize: 13, color: fg3, marginBottom: 16 }}>Full-time · San Francisco · $120–160k</div>
              <div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
                {[{ n: "48", l: "Applied" }, { n: "12", l: "Screened" }, { n: "4", l: "Interview" }].map(s => (
                  <div key={s.l} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 20, fontWeight: 800, color: fg }}>{s.n}</div>
                    <div style={{ fontSize: 11, color: fg3 }}>{s.l}</div>
                  </div>
                ))}
              </div>
              <button style={{ width: "100%", padding: "9px 0", borderRadius: 10, border: "none", background: "linear-gradient(135deg,#FEC600,#FF98D6)", color: "#1A1A1A", fontSize: 13, fontWeight: 700, fontFamily: "inherit", cursor: "pointer" }}>View Pipeline</button>
            </div>
          </div>
        </div>
      )}

      {/* ── ALERTS ── */}
      {activeSection === "alerts" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { type: "AI Insight", icon: "✦", bg: isDark ? "rgba(99,102,241,0.08)" : "#EEF2FF", border: isDark ? "rgba(99,102,241,0.25)" : "#C7D2FE", color: "#6366F1", msg: "98% of shortlisted candidates match your ideal profile. Consider expanding to 50 more." },
              { type: "Success", icon: "✓", bg: isDark ? "rgba(16,185,129,0.08)" : "#EDFFF6", border: isDark ? "rgba(16,185,129,0.25)" : "#96FFD0", color: "#10B981", msg: "Interview scheduled with Jane Doe for Thursday at 2:00 PM." },
              { type: "Warning", icon: "⚠", bg: isDark ? "rgba(254,198,0,0.08)" : "#FFFAEB", border: isDark ? "rgba(254,198,0,0.25)" : "#FFE699", color: "#D4A600", msg: "Your job posting expires in 3 days. Renew to keep receiving applications." },
              { type: "Error", icon: "✕", bg: isDark ? "rgba(229,57,53,0.08)" : "#FFF5F5", border: isDark ? "rgba(229,57,53,0.25)" : "#FFB4B2", color: "#E53935", msg: "Failed to sync with your ATS. Check your API credentials and try again." },
            ].map(a => (
              <div key={a.type} style={{
                display: "flex", gap: 14, padding: "16px 20px", borderRadius: 14,
                background: a.bg, border: `1px solid ${a.border}`, alignItems: "flex-start",
              }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: a.color, color: "#FFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, flexShrink: 0, boxShadow: `0 0 12px ${a.color}55` }}>{a.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: a.color, marginBottom: 3 }}>{a.type}</div>
                  <div style={{ fontSize: 13, color: fg2, lineHeight: 1.6 }}>{a.msg}</div>
                </div>
                <span style={{ fontSize: 18, color: a.color, cursor: "pointer", opacity: 0.6, lineHeight: 1, flexShrink: 0 }}>×</span>
              </div>
            ))}
          </div>
          <SectionCard accent="linear-gradient(90deg, #6366F1, #00DFB6)">
            <Label>Token Specs</Label>
            <Token label="Padding" value="16px 20px" />
            <Token label="Radius" value="14px" />
            <Token label="Border" value="1px" />
            <Token label="Icon Size" value="28px" />
            <Token label="Icon Radius" value="8px" />
            <Token label="Title Font" value="13px / 700" />
            <Token label="Body Font" value="13px / 400" />
            <Token label="Line Height" value="1.6" />
          </SectionCard>
        </div>
      )}

      {/* ── PROGRESS ── */}
      {activeSection === "progress" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <SectionCard accent="linear-gradient(90deg, #0078FF, #6366F1)">
            <Label>Progress Bars</Label>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[
                { label: "AI Screening", pct: 85, color: "linear-gradient(90deg, #6366F1, #00DFB6)" },
                { label: "Profile Match", pct: progress, color: "linear-gradient(90deg, #0078FF, #6366F1)" },
                { label: "Interview Score", pct: 62, color: "linear-gradient(90deg, #10B981, #00DFB6)" },
                { label: "Offer Accepted", pct: 30, color: "linear-gradient(90deg, #FEC600, #FF98D6)" },
              ].map(p => (
                <div key={p.label}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 500, color: fg }}>{p.label}</span>
                    <span style={{ fontSize: 12, fontWeight: 700, color: fg2 }}>{p.pct}%</span>
                  </div>
                  <div style={{ height: 8, borderRadius: 4, background: isDark ? "#2C2C2C" : "#EEEEEE", overflow: "hidden" }}>
                    <div style={{ width: `${p.pct}%`, height: "100%", borderRadius: 4, background: p.color, transition: "width 0.6s ease", boxShadow: "0 0 8px rgba(0,120,255,0.3)" }} />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20, display: "flex", gap: 8, alignItems: "center" }}>
              <button onClick={() => setProgress(Math.max(0, progress - 10))} style={{ padding: "6px 14px", borderRadius: 8, border: glassBorder, background: "transparent", color: fg, fontSize: 13, fontFamily: "inherit", cursor: "pointer" }}>−</button>
              <span style={{ fontSize: 13, color: fg2, flex: 1, textAlign: "center" }}>Profile Match: {progress}%</span>
              <button onClick={() => setProgress(Math.min(100, progress + 10))} style={{ padding: "6px 14px", borderRadius: 8, border: glassBorder, background: "transparent", color: fg, fontSize: 13, fontFamily: "inherit", cursor: "pointer" }}>+</button>
            </div>
          </SectionCard>

          <SectionCard accent="linear-gradient(90deg, #00DFB6, #FEC600)">
            <Label>Spinners & Loaders</Label>
            <div style={{ display: "flex", gap: 24, alignItems: "flex-end", marginBottom: 28 }}>
              {[
                { size: 16, bw: 2, label: "SM", color: "#0078FF" },
                { size: 24, bw: 3, label: "MD", color: "#6366F1" },
                { size: 36, bw: 3, label: "LG", color: "#00DFB6" },
                { size: 48, bw: 4, label: "XL", color: "transparent", gradient: true },
              ].map(s => (
                <div key={s.label} style={{ textAlign: "center" }}>
                  <div style={{
                    width: s.size, height: s.size,
                    border: `${s.bw}px solid ${isDark ? "#2C2C2C" : "#EEEEEE"}`,
                    borderTopColor: s.gradient ? "#0078FF" : s.color,
                    borderRadius: "50%", animation: "spin 0.9s linear infinite",
                    marginBottom: 8, boxShadow: `0 0 10px ${s.gradient ? "#0078FF" : s.color}44`,
                  }} />
                  <div style={{ fontSize: 10, color: fg3, fontWeight: 600 }}>{s.label}</div>
                </div>
              ))}
            </div>
            <Label>Skeleton</Label>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", background: `linear-gradient(90deg, ${isDark ? "#2C2C2C" : "#EEEEEE"} 25%, ${isDark ? "#383838" : "#E0E0E0"} 50%, ${isDark ? "#2C2C2C" : "#EEEEEE"} 75%)`, backgroundSize: "200% 100%", animation: "shimmer 1.5s infinite" }} />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ height: 14, borderRadius: 6, width: "65%", background: `linear-gradient(90deg, ${isDark ? "#2C2C2C" : "#EEEEEE"} 25%, ${isDark ? "#383838" : "#E0E0E0"} 50%, ${isDark ? "#2C2C2C" : "#EEEEEE"} 75%)`, backgroundSize: "200% 100%", animation: "shimmer 1.5s infinite" }} />
                <div style={{ height: 10, borderRadius: 6, width: "85%", background: `linear-gradient(90deg, ${isDark ? "#2C2C2C" : "#EEEEEE"} 25%, ${isDark ? "#383838" : "#E0E0E0"} 50%, ${isDark ? "#2C2C2C" : "#EEEEEE"} 75%)`, backgroundSize: "200% 100%", animation: "shimmer 1.5s infinite" }} />
              </div>
            </div>
            <div style={{ marginTop: 20 }}>
              <Token label="Track H." value="8px" />
              <Token label="Radius" value="4px" />
              <Token label="Animation" value="shimmer 1.5s" />
            </div>
          </SectionCard>
        </div>
      )}

      {/* ── AVATARS ── */}
      {activeSection === "avatars" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <SectionCard accent="linear-gradient(90deg, #FF98D6, #FEC600)">
            <Label>Sizes</Label>
            <div style={{ display: "flex", gap: 16, alignItems: "flex-end", marginBottom: 28 }}>
              {[
                { size: 24, fs: 9, label: "XS", gradient: "linear-gradient(135deg,#0078FF,#00DFB6)" },
                { size: 32, fs: 11, label: "SM", gradient: "linear-gradient(135deg,#6366F1,#FF98D6)" },
                { size: 40, fs: 13, label: "MD", gradient: "linear-gradient(135deg,#0078FF,#6366F1)" },
                { size: 48, fs: 15, label: "LG", gradient: "linear-gradient(135deg,#00DFB6,#0078FF)" },
                { size: 56, fs: 17, label: "XL", gradient: "linear-gradient(135deg,#FEC600,#FF98D6)" },
                { size: 72, fs: 22, label: "2XL", gradient: "linear-gradient(135deg,#0078FF,#00DFB6)" },
              ].map(a => (
                <div key={a.label} style={{ textAlign: "center" }}>
                  <div style={{ width: a.size, height: a.size, borderRadius: "50%", background: a.gradient, display: "flex", alignItems: "center", justifyContent: "center", fontSize: a.fs, fontWeight: 700, color: "#FFF", marginBottom: 6, boxShadow: "0 0 12px rgba(0,120,255,0.25)" }}>JZ</div>
                  <div style={{ fontSize: 10, fontWeight: 600, color: fg3 }}>{a.label}</div>
                </div>
              ))}
            </div>
            <Label>Variants</Label>
            <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
              {[
                { label: "Circle", style: { borderRadius: "50%", background: "linear-gradient(135deg,#0078FF,#6366F1)" } },
                { label: "Rounded", style: { borderRadius: 12, background: "linear-gradient(135deg,#FF98D6,#FEC600)" } },
                { label: "Online", status: "#10B981", style: { borderRadius: "50%", background: "linear-gradient(135deg,#00DFB6,#0078FF)" } },
                { label: "Away", status: "#D4A600", style: { borderRadius: "50%", background: "linear-gradient(135deg,#FEC600,#FF98D6)" } },
              ].map(a => (
                <div key={a.label} style={{ textAlign: "center" }}>
                  <div style={{ position: "relative", width: 48, height: 48, marginBottom: 6 }}>
                    <div style={{ width: 48, height: 48, ...a.style, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700, color: "#FFF" }}>AB</div>
                    {a.status && <div style={{ position: "absolute", bottom: 0, right: 0, width: 13, height: 13, borderRadius: "50%", background: a.status, border: `2px solid ${isDark ? "#111827" : "#FFF"}`, boxShadow: `0 0 6px ${a.status}` }} />}
                  </div>
                  <div style={{ fontSize: 10, color: fg3 }}>{a.label}</div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard accent="linear-gradient(90deg, #6366F1, #0078FF)">
            <Label>Avatar Group</Label>
            <div style={{ display: "flex", marginBottom: 24 }}>
              {["linear-gradient(135deg,#0078FF,#6366F1)", "linear-gradient(135deg,#00DFB6,#0078FF)", "linear-gradient(135deg,#FF98D6,#FEC600)", "linear-gradient(135deg,#FEC600,#FF98D6)", "linear-gradient(135deg,#E53935,#FF6560)"].map((g, i) => (
                <div key={i} style={{ width: 44, height: 44, borderRadius: "50%", background: g, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: "#FFF", border: `2.5px solid ${isDark ? "#111827" : "#FFF"}`, marginLeft: i > 0 ? -12 : 0, zIndex: 5 - i, boxShadow: "0 0 10px rgba(0,0,0,0.2)" }}>{String.fromCharCode(65 + i)}</div>
              ))}
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: isDark ? "#2C2C2C" : "#EEEEEE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: fg2, border: `2.5px solid ${isDark ? "#111827" : "#FFF"}`, marginLeft: -12 }}>+8</div>
            </div>
            <Token label="XS" value="24px / 9px" />
            <Token label="SM" value="32px / 11px" />
            <Token label="MD" value="40px / 13px" />
            <Token label="LG" value="48px / 15px" />
            <Token label="XL" value="56px / 17px" />
            <Token label="2XL" value="72px / 22px" />
            <div style={{ marginTop: 8 }}>
              <Token label="Group Offset" value="-12px" />
              <Token label="Border" value="2.5px (surface)" />
              <Token label="Status Dot" value="13px" />
            </div>
          </SectionCard>
        </div>
      )}
    </div>
  );
}
