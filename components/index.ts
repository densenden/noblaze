/**
 * Components barrel export
 * Centralized exports for all UI components
 */

// UI Components
export { Button } from './ui/button'
export type { ButtonProps, ButtonVariant, ButtonSize } from './ui/button'

export { Card, AccentCard, ElevatedCard, OutlineCard } from './ui/card'
export type { CardProps, CardVariant } from './ui/card'

export {
  Typography,
  DisplayText,
  Heading1,
  Heading2,
  Heading3,
  BodyText,
  CaptionText,
  SmallText,
} from './ui/typography'
export type {
  TypographyProps,
  TypographyVariant,
  TypographyWeight,
  TypographyColor,
} from './ui/typography'

export { Input } from './ui/input'
export type { InputProps } from './ui/input'

export { Slider } from './ui/slider'
export type { SliderProps } from './ui/slider'

export { PillTabs, PillTab, SegmentedTabs } from './ui/pill-tabs'
export type { PillTabsProps, PillTabProps, TabItem } from './ui/pill-tabs'

// Home screen components
export { SOSButton } from './ui/sos-button'
export { QuickAccessCard } from './ui/quick-access-card'
export type { SessionCategory } from './ui/quick-access-card'

// Explore screen components
export { SessionCard } from './ui/session-card'
export type { SessionCardProps } from './ui/session-card'

// Visual Effects Components
export {
  // Scan Lines
  ScanLines,
  ScanLineOverlay,
  // Chromatic Text
  ChromaticText,
  ChromaticHeadline,
  ChromaticLogo,
  // Neon Glow
  NeonGlow,
  MultiLayerGlow,
  GoldGlow,
  CyanGlow,
  MagentaGlow,
  SunsetGlow,
  getGlowStyle,
  // Gradient Backgrounds
  GradientBackground,
  TwilightSkyGradient,
  RainbowBandGradient,
  SunsetGradient,
  OceanDeepGradient,
  BreathworkInhaleGradient,
  BreathworkExhaleGradient,
  GradientCard,
  GradientBorder,
  // Backdrop
  Backdrop,
  FullBackdrop,
  CompactBackdrop,
  HeroBackdrop,
} from './effects'

export type {
  ScanLinesProps,
  ScanLineOverlayProps,
  ChromaticTextProps,
  ChromaticHeadlineProps,
  ChromaticLogoProps,
  NeonGlowProps,
  MultiLayerGlowProps,
  GradientBackgroundProps,
  GradientCardProps,
  GradientBorderProps,
  BackdropProps,
} from './effects'
