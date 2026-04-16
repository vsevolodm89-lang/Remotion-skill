import React from 'react';
import {Easing, Img} from 'remotion';
import './pochtaUraBumBumFont.css';
import cleverenceLogoRusSrc from '../IMG/Cleverence-logo-rus.png';

// =============================================================================
// Цвета и типографика презентации Cleverence site pres (RU, кейс)
// =============================================================================
export const CLEVERENCE_COLORS = {
  accent: '#FC534F',
  background: '#F0E0DA',
  numberText: '#F8F6F1',
  textHeader: '#101828',
  textBody: '#101828',
  line: '#D8C7C1',
} as const;

export const CLEVERENCE_TYPOGRAPHY = {
  fontFamily: '"Inter", -apple-system, system-ui, sans-serif',
  fontFamilyBody:
    '"Inter 28pt Light", "Inter Light", "Inter", system-ui, sans-serif',
  fontFamilyCalligraphy:
    '"Brush Script MT", "Segoe Print", cursive, system-ui, sans-serif',
  /** 3-я строка заголовка (RU): UraBumBum SP → `fonts/UraBumBumSP.otf` + `pochtaUraBumBumFont.css`. */
  fontFamilyCalligraphyRu:
    '"UraBumBumSP", "Segoe Script", "Brush Script MT", "Segoe Print", cursive, system-ui, sans-serif',
} as const;

export const CLEVERENCE_EASINGS = {
  outExpo: Easing.bezier(0.16, 1, 0.3, 1),
  outBack: Easing.bezier(0.34, 1.56, 0.64, 1),
  linear: Easing.linear,
} as const;

export const CLEVERENCE_SLIDE_PADDING = '80px 60px';

export const CLEVERENCE_INNER_WIDTH_PX = 1080 - 120;

export const CLEVERENCE_BODY_PADDING_RIGHT = '56px';

export function getCalligraphyEffectiveLength(text: string): number {
  let u = 0;
  for (const ch of text.trim()) {
    u += ch === ' ' ? 0.38 : 1;
  }
  return Math.max(u, 1);
}

const CALLIGRAPHY_CHAR_WIDTH_FACTOR = 0.62;
const CALLIGRAPHY_WIDTH_FRACTION = 0.86;
const CALLIGRAPHY_MAX_PX = 118;
const CALLIGRAPHY_MIN_PX = 56;

export function getCalligraphyFontSizePx(thirdLineUpper: string): number {
  const t = thirdLineUpper.trim().toUpperCase();
  const len = getCalligraphyEffectiveLength(t);
  const fit = Math.floor(
    (CLEVERENCE_INNER_WIDTH_PX * CALLIGRAPHY_WIDTH_FRACTION) /
      (len * CALLIGRAPHY_CHAR_WIDTH_FACTOR),
  );
  return Math.max(CALLIGRAPHY_MIN_PX, Math.min(CALLIGRAPHY_MAX_PX, fit));
}

const headlineH2: React.CSSProperties = {
  margin: '0 0 25px 0',
  color: CLEVERENCE_COLORS.textHeader,
};

const headlineLine1: React.CSSProperties = {
  display: 'block',
  fontSize: 100,
  fontWeight: 900,
  fontStyle: 'normal',
  letterSpacing: '-3px',
  lineHeight: 1.02,
  fontFamily: CLEVERENCE_TYPOGRAPHY.fontFamily,
};

const headlineLine2: React.CSSProperties = {
  display: 'block',
  fontSize: 96,
  fontWeight: 900,
  fontStyle: 'italic',
  letterSpacing: '-2px',
  lineHeight: 1.02,
  margin: '-8px 0',
  fontFamily: CLEVERENCE_TYPOGRAPHY.fontFamily,
};

const headlineLine3Base: React.CSSProperties = {
  display: 'block',
  fontWeight: 400,
  letterSpacing: '0px',
  lineHeight: 0.88,
  marginTop: '10px',
  textTransform: 'uppercase',
  opacity: 0.9,
  whiteSpace: 'nowrap',
  maxWidth: CLEVERENCE_INNER_WIDTH_PX,
};

export type CleverenceSlideHeadlineProps = {
  line1: string;
  line2: string;
  line3: string;
  line3FontFamily?: string;
};

export const CleverenceSlideHeadline: React.FC<CleverenceSlideHeadlineProps> = ({
  line1,
  line2,
  line3,
  line3FontFamily,
}) => {
  const l3 = line3.toUpperCase();
  /** С кастомным line3 (UraBumBum и др.) визуально крупнее Inter — чуть уменьшаем относительно расчёта. */
  const line3Scale = line3FontFamily ? 0.82 : 0.92;
  const calligraphyPx = Math.floor(getCalligraphyFontSizePx(l3) * line3Scale);
  const line3Family =
    line3FontFamily ?? CLEVERENCE_TYPOGRAPHY.fontFamilyCalligraphy;
  return (
    <h2 style={headlineH2}>
      <span style={headlineLine1}>{line1.toUpperCase()}</span>
      <span style={headlineLine2}>{line2.toUpperCase()}</span>
      <span
        style={{
          ...headlineLine3Base,
          fontSize: calligraphyPx,
          fontFamily: line3Family,
        }}
      >
        {l3}
      </span>
    </h2>
  );
};

export const CLEVERENCE_BODY_BASE: React.CSSProperties = {
  fontFamily: CLEVERENCE_TYPOGRAPHY.fontFamily,
  fontSize: '46px',
  color: CLEVERENCE_COLORS.textBody,
  margin: 0,
  fontWeight: 300,
  fontSynthesis: 'none',
  lineHeight: 1.55,
  width: '100%',
  maxWidth: '100%',
  overflowWrap: 'break-word',
  paddingRight: CLEVERENCE_BODY_PADDING_RIGHT,
  boxSizing: 'border-box',
};

export const CLEVERENCE_BODY_PRESET_RU_DEFAULT: React.CSSProperties = {
  ...CLEVERENCE_BODY_BASE,
};

export const CLEVERENCE_PILL_OUTER: React.CSSProperties = {
  display: 'inline-block',
  backgroundColor: CLEVERENCE_COLORS.accent,
  borderRadius: '12px',
  padding: '8px 28px',
  marginBottom: '50px',
};

export const CLEVERENCE_PILL_LABEL: React.CSSProperties = {
  color: '#FFF',
  fontWeight: 800,
  fontSize: '26px',
  letterSpacing: '3px',
};

/** Русский логотип: `IMG/Cleverence-logo-rus.png` (раньше имя с кириллической «С» в «Cleverence»). */
export const CLEVERENCE_CORNER_LOGO_RU_STYLE: React.CSSProperties = {
  height: '32px',
  width: 'auto',
  maxWidth: '280px',
  objectFit: 'contain',
  objectPosition: 'right center',
  opacity: 0.92,
  display: 'block',
};

export const CleverenceSlideCornerLogoRu: React.FC = () => (
  <Img src={cleverenceLogoRusSrc} style={CLEVERENCE_CORNER_LOGO_RU_STYLE} />
);
