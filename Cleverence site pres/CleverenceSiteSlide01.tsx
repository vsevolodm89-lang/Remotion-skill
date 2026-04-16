import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  AbsoluteFill,
} from 'remotion';
import {
  CLEVERENCE_COLORS,
  CLEVERENCE_EASINGS,
  CLEVERENCE_TYPOGRAPHY,
  CLEVERENCE_SLIDE_PADDING,
  CleverenceSlideHeadline,
  CLEVERENCE_BODY_PRESET_RU_DEFAULT,
  CLEVERENCE_PILL_OUTER,
  CLEVERENCE_PILL_LABEL,
  CleverenceSlideCornerLogoRu,
} from './cleverenceSitePresStyles';

// =============================================================================
// COMPOSITION CONFIG
// =============================================================================
export const compositionConfig = {
  id: 'PochtaRuCaseSlide01',
  durationInSeconds: 6,
  fps: 30,
  width: 1080,
  height: 1920,
};

// =============================================================================
// Слайд 01 — кейс: Почта России (вход в историю)
// =============================================================================
const CleverenceSiteSlide01: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const plateWidth = interpolate(frame, [0, 15], [0, 520], {
    easing: CLEVERENCE_EASINGS.outExpo,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const numberOpacity = interpolate(frame, [10, 20], [0, 1], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });

  const numberScale = interpolate(frame, [10, 25], [0.85, 1], {
    easing: CLEVERENCE_EASINGS.outBack,
    extrapolateRight: 'clamp',
  });

  const textDelay = 20;
  const contentFade = interpolate(frame, [textDelay, textDelay + 12], [0, 1], {
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });
  const textSlide = interpolate(frame, [textDelay, textDelay + 15], [30, 0], {
    easing: CLEVERENCE_EASINGS.outExpo,
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
  });

  const bottomProgress = interpolate(frame, [0, durationInFrames], [0, 100], {
    easing: CLEVERENCE_EASINGS.linear,
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: CLEVERENCE_COLORS.background,
        fontFamily: CLEVERENCE_TYPOGRAPHY.fontFamily,
        padding: CLEVERENCE_SLIDE_PADDING,
      }}
    >
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;900&display=swap');`}
      </style>
      <div style={{ display: 'flex', gap: '12px', marginBottom: '80px' }}>
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: '6px',
              backgroundColor:
                i === 0 ? CLEVERENCE_COLORS.textHeader : CLEVERENCE_COLORS.line,
              borderRadius: '3px',
            }}
          />
        ))}
      </div>

      <div
        style={{
          position: 'relative',
          width: '520px',
          height: '380px',
          marginBottom: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
        }}
      >
        <div
          style={{
            width: plateWidth,
            height: '380px',
            backgroundColor: CLEVERENCE_COLORS.accent,
            borderRadius: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            paddingTop: '25px',
          }}
        >
          <h1
            style={{
              fontSize: '340px',
              fontWeight: 900,
              color: CLEVERENCE_COLORS.numberText,
              margin: 0,
              lineHeight: 1,
              letterSpacing: '-15px',
              opacity: numberOpacity,
              transform: `scale(${numberScale}) translateX(-10px)`,
              textAlign: 'center',
            }}
          >
            01
          </h1>
        </div>
      </div>

      <div
        style={{
          opacity: contentFade,
          transform: `translateY(${textSlide}px)`,
          width: '100%',
          maxWidth: '100%',
          boxSizing: 'border-box',
          overflow: 'visible',
        }}
      >
        <div style={CLEVERENCE_PILL_OUTER}>
          <span style={CLEVERENCE_PILL_LABEL}>КЕЙС</span>
        </div>

        <CleverenceSlideHeadline
          line1="Автоматизация"
          line2="инвентаризаций"
          line3="ПОЧТА РОССИИ"
          line3FontFamily={CLEVERENCE_TYPOGRAPHY.fontFamilyCalligraphyRu}
        />

        <div
          style={{
            width: '120px',
            height: '8px',
            backgroundColor: CLEVERENCE_COLORS.accent,
            marginBottom: '45px',
          }}
        />

        <p style={CLEVERENCE_BODY_PRESET_RU_DEFAULT}>
          У «Почты России» — десятки тысяч отделений и сотни товарных позиций в каждом. Пересчёт нужен регулярно, но раньше его вели вручную: бумажные списки, потом ввод в 1С за компьютером.
        </p>
      </div>

      <div style={{ position: 'absolute', bottom: '80px', left: '60px', right: '60px' }}>
        <div
          style={{
            fontSize: '32px',
            fontWeight: 700,
            color: CLEVERENCE_COLORS.textHeader,
            marginBottom: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span>01 / 05</span>
          <CleverenceSlideCornerLogoRu />
        </div>

        <div
          style={{
            width: '100%',
            height: '8px',
            backgroundColor: CLEVERENCE_COLORS.line,
            borderRadius: '4px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${bottomProgress}%`,
              height: '100%',
              backgroundColor: CLEVERENCE_COLORS.accent,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export default CleverenceSiteSlide01;
