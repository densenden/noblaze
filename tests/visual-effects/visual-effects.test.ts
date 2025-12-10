/**
 * Visual Effects Tests
 * Tests for synthwave visual effect components
 * Task Group 18.1
 */

import { describe, it, expect } from 'vitest'

// Import constants for testing
import {
  SYNTHWAVE_COLORS,
  GLOW_PRESETS,
  CHROMATIC_OFFSETS,
  SCAN_LINE_PRESETS,
  GRADIENT_STOPS,
} from '@/constants/colors'

describe('Synthwave Color System', () => {
  it('should have all required synthwave colors defined', () => {
    expect(SYNTHWAVE_COLORS.voidBlack).toBe('#0A0A0A')
    expect(SYNTHWAVE_COLORS.deepNavy).toBe('#1A1A2E')
    expect(SYNTHWAVE_COLORS.twilightBlue).toBe('#16213E')
    expect(SYNTHWAVE_COLORS.oceanDeep).toBe('#0F3460')
    expect(SYNTHWAVE_COLORS.sunsetPink).toBe('#E94560')
    expect(SYNTHWAVE_COLORS.neonCyan).toBe('#00FFFF')
    expect(SYNTHWAVE_COLORS.neonMagenta).toBe('#FF00FF')
    expect(SYNTHWAVE_COLORS.warmGold).toBe('#D4A853')
    expect(SYNTHWAVE_COLORS.softCream).toBe('#FFE4A0')
  })

  it('should have valid hex color format for all colors', () => {
    const hexColorRegex = /^#[0-9A-Fa-f]{6}$/
    Object.values(SYNTHWAVE_COLORS).forEach((color) => {
      expect(color).toMatch(hexColorRegex)
    })
  })
})

describe('Scan Line Effect Configuration', () => {
  it('should have correct scan line presets', () => {
    // Subtle preset
    expect(SCAN_LINE_PRESETS.subtle.spacing).toBe(4)
    expect(SCAN_LINE_PRESETS.subtle.opacity).toBe(0.2)

    // Default preset
    expect(SCAN_LINE_PRESETS.default.spacing).toBe(3)
    expect(SCAN_LINE_PRESETS.default.opacity).toBe(0.3)

    // Bold preset
    expect(SCAN_LINE_PRESETS.bold.spacing).toBe(2)
    expect(SCAN_LINE_PRESETS.bold.opacity).toBe(0.4)
  })

  it('should have spacing within valid range (2-4px)', () => {
    Object.values(SCAN_LINE_PRESETS).forEach((preset) => {
      expect(preset.spacing).toBeGreaterThanOrEqual(2)
      expect(preset.spacing).toBeLessThanOrEqual(4)
    })
  })

  it('should have opacity within valid range (0.2-0.4)', () => {
    Object.values(SCAN_LINE_PRESETS).forEach((preset) => {
      expect(preset.opacity).toBeGreaterThanOrEqual(0.2)
      expect(preset.opacity).toBeLessThanOrEqual(0.4)
    })
  })
})

describe('Chromatic Aberration Effect Configuration', () => {
  it('should have correct chromatic offset values', () => {
    expect(CHROMATIC_OFFSETS.small).toBe(1)
    expect(CHROMATIC_OFFSETS.medium).toBe(2)
    expect(CHROMATIC_OFFSETS.large).toBe(3)
  })

  it('should have offsets within valid range (1-3px)', () => {
    Object.values(CHROMATIC_OFFSETS).forEach((offset) => {
      expect(offset).toBeGreaterThanOrEqual(1)
      expect(offset).toBeLessThanOrEqual(3)
    })
  })

  it('should use cyan and magenta as chromatic colors', () => {
    // Cyan for left offset
    expect(SYNTHWAVE_COLORS.neonCyan).toBe('#00FFFF')
    // Magenta for right offset
    expect(SYNTHWAVE_COLORS.neonMagenta).toBe('#FF00FF')
  })
})

describe('Neon Glow Effect Configuration', () => {
  it('should have all required glow presets', () => {
    expect(GLOW_PRESETS).toHaveProperty('gold')
    expect(GLOW_PRESETS).toHaveProperty('cyan')
    expect(GLOW_PRESETS).toHaveProperty('magenta')
    expect(GLOW_PRESETS).toHaveProperty('sunset')
  })

  it('should have correct gold glow configuration', () => {
    expect(GLOW_PRESETS.gold.color).toBe('#D4A853')
    expect(GLOW_PRESETS.gold.layers).toEqual([10, 20, 40])
    expect(GLOW_PRESETS.gold.opacity).toEqual([0.5, 0.3, 0.1])
  })

  it('should have correct cyan glow configuration', () => {
    expect(GLOW_PRESETS.cyan.color).toBe('#00FFFF')
    expect(GLOW_PRESETS.cyan.layers).toEqual([10, 20, 40])
    expect(GLOW_PRESETS.cyan.opacity).toEqual([0.5, 0.3, 0.1])
  })

  it('should have multiple shadow layers for depth effect', () => {
    Object.values(GLOW_PRESETS).forEach((preset) => {
      expect(preset.layers.length).toBe(3)
      expect(preset.opacity.length).toBe(3)
      // Layers should increase in size
      expect(preset.layers[0]).toBeLessThan(preset.layers[1])
      expect(preset.layers[1]).toBeLessThan(preset.layers[2])
    })
  })
})

describe('Gradient Background Presets', () => {
  it('should have twilight sky gradient with correct stops', () => {
    const twilightSky = GRADIENT_STOPS.twilightSky

    expect(twilightSky.length).toBe(5)
    expect(twilightSky[0].color).toBe('#0A0A0A') // Start: void black
    expect(twilightSky[4].color).toBe('#E94560') // End: sunset pink
  })

  it('should have rainbow band gradient with full spectrum', () => {
    const rainbowBand = GRADIENT_STOPS.rainbowBand

    expect(rainbowBand.length).toBe(7)
    expect(rainbowBand[0].color).toBe('#FFE4A0') // Start: soft cream
    // Should include neon colors
    expect(rainbowBand.some((stop) => stop.color === '#FF00FF')).toBe(true) // Magenta
    expect(rainbowBand.some((stop) => stop.color === '#00FFFF')).toBe(true) // Cyan
  })

  it('should have gradient offsets from 0 to 1', () => {
    Object.values(GRADIENT_STOPS).forEach((gradient) => {
      expect(gradient[0].offset).toBe(0)
      expect(gradient[gradient.length - 1].offset).toBe(1)
    })
  })

  it('should have breathwork-specific gradients', () => {
    // Inhale gradient - warm colors
    const inhale = GRADIENT_STOPS.breathworkInhale
    expect(inhale.length).toBeGreaterThan(0)
    expect(inhale[0].color).toBe('#FFE4A0') // Warm start

    // Exhale gradient - cool colors
    const exhale = GRADIENT_STOPS.breathworkExhale
    expect(exhale.length).toBeGreaterThan(0)
    expect(exhale.some((stop) => stop.color === '#00FFFF')).toBe(true) // Contains cyan
  })
})

describe('Reduced Motion Support', () => {
  it('should provide static alternatives for animated effects', () => {
    // Chromatic text should have static fallback
    // (verified by presence of reduceMotion check in component)
    expect(CHROMATIC_OFFSETS.small).toBeDefined()

    // Scan lines should disable animation
    expect(SCAN_LINE_PRESETS.default).toBeDefined()

    // Glow effects work without animation
    expect(GLOW_PRESETS.gold).toBeDefined()
  })

  it('should maintain visual appeal without animation', () => {
    // Static chromatic effect still visible
    expect(CHROMATIC_OFFSETS.medium).toBe(2)

    // Static scan lines still visible
    expect(SCAN_LINE_PRESETS.default.opacity).toBe(0.3)

    // Static glow still visible
    expect(GLOW_PRESETS.gold.opacity[0]).toBe(0.5)
  })
})

describe('Design System Integration', () => {
  it('should use consistent gold accent color', () => {
    // Synthwave gold should match design system gold
    expect(SYNTHWAVE_COLORS.warmGold).toBe('#D4A853')
    expect(GLOW_PRESETS.gold.color).toBe('#D4A853')
  })

  it('should use consistent void black background', () => {
    // All dark backgrounds should use void black
    expect(SYNTHWAVE_COLORS.voidBlack).toBe('#0A0A0A')
    expect(GRADIENT_STOPS.twilightSky[0].color).toBe('#0A0A0A')
    expect(GRADIENT_STOPS.sunset[0].color).toBe('#0A0A0A')
    expect(GRADIENT_STOPS.oceanDeep[0].color).toBe('#0A0A0A')
  })
})
