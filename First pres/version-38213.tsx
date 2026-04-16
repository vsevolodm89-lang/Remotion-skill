import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
  AbsoluteFill,
} from 'remotion';

// =============================================================================
// COMPOSITION CONFIG
// =============================================================================
export const compositionConfig = {
  id: 'CleverenceFinalCTASlideSmooth',
  durationInSeconds: 5,
  fps: 30,
  width: 1080,
  height: 1920,
};

// =============================================================================
// STYLE CONSTANTS
// =============================================================================
const COLORS = {
  accent: '#FC534F',      
  background: '#F0E0DA',  
  numberText: '#F8F6F1',  
  textHeader: '#1A1A1A',  
  textBody: '#1A1A1A',    
  line: '#D8C7C1',
} as const;

const EASINGS = {
  outExpo: Easing.bezier(0.16, 1, 0.3, 1),
  outBack: Easing.bezier(0.34, 1.56, 0.64, 1),
  linear: Easing.linear,
};

const TYPOGRAPHY = {
  fontFamily: '"Inter", -apple-system, system-ui, sans-serif',
  fontFamilyCalligraphy: '"Brush Script MT", cursive, system-ui, sans-serif',
} as const;

// =============================================================================
// MAIN COMPONENT - SLIDE 05 (FIXED SMOOTH ANIMATION)
// =============================================================================
const CleverenceFinalCTASlide: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // 1. Анимации плашки (Полностью как в 04)
  const plateWidth = interpolate(frame, [0, 15], [0, 520], { 
    easing: EASINGS.outExpo, 
    extrapolateLeft: 'clamp', 
    extrapolateRight: 'clamp' 
  });
  
  // 2. Анимация номера (Убрал лишние скачки scale, сделал мягче)
  const numberOpacity = interpolate(frame, [10, 20], [0, 1], { 
    extrapolateRight: 'clamp', 
    extrapolateLeft: 'clamp' 
  });
  
  const numberScale = interpolate(frame, [10, 25], [0.85, 1], { 
    easing: EASINGS.outBack, 
    extrapolateRight: 'clamp' 
  });

  // 3. Анимация контента
  const textDelay = 20;
  const contentFade = interpolate(frame, [textDelay, textDelay + 12], [0, 1], { 
    extrapolateRight: 'clamp', 
    extrapolateLeft: 'clamp' 
  });
  const textSlide = interpolate(frame, [textDelay, textDelay + 15], [30, 0], { 
    easing: EASINGS.outExpo, 
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp'
  });
  
  const bottomProgress = interpolate(frame, [0, durationInFrames], [0, 100], {
    easing: EASINGS.linear,
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ 
      backgroundColor: COLORS.background, 
      fontFamily: TYPOGRAPHY.fontFamily, 
      padding: '80px 60px' 
    }}>
      
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;900&display=swap');`}
      </style>
      
      {/* Top Progress */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '80px' }}>
        {[...Array(5)].map((_, i) => (
          <div key={i} style={{ 
            flex: 1, 
            height: '6px', 
            backgroundColor: COLORS.textHeader, 
            borderRadius: '3px',
          }} />
        ))}
      </div>

      {/* Number Plate Section */}
      <div style={{ 
        position: 'relative', 
        width: '520px', 
        height: '380px',
        marginBottom: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start'
      }}>
        <div style={{
          width: plateWidth,
          height: '380px',
          backgroundColor: COLORS.accent,
          borderRadius: '40px', 
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center', 
          overflow: 'hidden',
          paddingTop: '25px' 
        }}>
          <h1 style={{ 
            fontSize: '340px', 
            fontWeight: 900, 
            color: COLORS.numberText, 
            margin: 0, 
            lineHeight: 1, // Вернул к 1 для стабильности
            letterSpacing: '-15px',
            opacity: numberOpacity,
            transform: `scale(${numberScale}) translateX(-10px)`,
            textAlign: 'center'
          }}>
            05
          </h1>
        </div>
      </div>

      {/* Группа контента */}
      <div style={{ opacity: contentFade, transform: `translateY(${textSlide}px)` }}>
        
        <div style={{
          display: 'inline-block',
          backgroundColor: COLORS.accent,
          borderRadius: '12px', 
          padding: '8px 28px',
          marginBottom: '50px'
        }}>
          <span style={{ color: '#FFF', fontWeight: 800, fontSize: '26px', letterSpacing: '3px' }}>
            NEXT STEP
          </span>
        </div>

        <h2 style={{ 
          fontSize: '110px', 
          fontWeight: 900, 
          color: COLORS.textHeader, 
          margin: '0 0 25px 0',
          textTransform: 'uppercase'
        }}>
          <span style={{ display: 'block', letterSpacing: '-3px', lineHeight: 1 }}>
            TRANSFORM
          </span>
          <span style={{ display: 'block', fontStyle: 'italic', letterSpacing: '-3px', lineHeight: 1, margin: '-10px 0' }}>
            YOUR WORK
          </span>
          <span style={{ 
            display: 'block', 
            fontFamily: TYPOGRAPHY.fontFamilyCalligraphy,
            fontWeight: 400, 
            fontSize: '145px', 
            letterSpacing: '0px',
            lineHeight: 0.85,
            marginTop: '10px',
            textTransform: 'uppercase', 
            opacity: 0.9
          }}>
            today
          </span>
        </h2>

        <div style={{ width: '120px', height: '8px', backgroundColor: COLORS.accent, marginBottom: '45px' }} />

        <p style={{ 
          fontSize: '46px',
          color: COLORS.textBody, 
          margin: 0, 
          fontWeight: 300, 
          lineHeight: 1.55, 
          maxWidth: '98%'
        }}>
          Don't let cognitive load drain your profits. Join the industry leaders who have already automated their process control with Cleverence.
        </p>
      </div>

      {/* Footer */}
      <div style={{ position: 'absolute', bottom: '80px', left: '60px', right: '60px' }}>
        <div style={{ 
          fontSize: '32px', 
          fontWeight: 700, 
          color: COLORS.textHeader, 
          marginBottom: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span>05 / 05</span>
          <span style={{ fontSize: '24px', opacity: 0.5 }}>CLEVERENCE</span>
        </div>

        <div style={{ width: '100%', height: '8px', backgroundColor: COLORS.line, borderRadius: '4px', overflow: 'hidden' }}>
          <div style={{ 
            width: `${bottomProgress}%`, 
            height: '100%', 
            backgroundColor: COLORS.accent 
          }} />
        </div>
      </div>

    </AbsoluteFill>
  );
};

export default CleverenceFinalCTASlide;