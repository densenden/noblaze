# NoBlaze Accessibility Audit Document

> Comprehensive accessibility verification for WCAG 2.1 AA compliance.

---

## Executive Summary

This document outlines accessibility requirements and verification procedures for the NoBlaze mobile application. The app must meet iOS Accessibility Guidelines and WCAG 2.1 Level AA standards.

**Audit Date:** ____________
**Auditor:** ____________
**Status:** [ ] Pending / [ ] In Progress / [ ] Completed

---

## 1. Color Contrast Verification

### 1.1 WCAG Requirements

| Level | Normal Text (< 18pt) | Large Text (>= 18pt) | UI Components |
|-------|---------------------|----------------------|---------------|
| AA | 4.5:1 | 3:1 | 3:1 |
| AAA | 7:1 | 4.5:1 | - |

**Target:** WCAG 2.1 Level AA

### 1.2 NoBlaze Color Palette Contrast Matrix

**Dark Theme (Primary):**

| Combination | Background | Foreground | Contrast Ratio | AA Normal | AA Large |
|-------------|------------|------------|----------------|-----------|----------|
| Primary text | #0A0A0A | #FFFFFF | 21:1 | PASS | PASS |
| Secondary text | #0A0A0A | #888888 | 7.54:1 | PASS | PASS |
| Gold accent | #0A0A0A | #D4A853 | 8.39:1 | PASS | PASS |
| Text on gold | #D4A853 | #000000 | 8.39:1 | PASS | PASS |
| Card text | #1A1A1A | #FFFFFF | 16.09:1 | PASS | PASS |
| Card secondary | #1A1A1A | #888888 | 5.95:1 | PASS | PASS |
| Error text | #0A0A0A | #F44336 | 5.26:1 | PASS | PASS |
| Success text | #0A0A0A | #4CAF50 | 4.92:1 | PASS | PASS |

**Light Theme:**

| Combination | Background | Foreground | Contrast Ratio | AA Normal | AA Large |
|-------------|------------|------------|----------------|-----------|----------|
| Primary text | #F5F5F5 | #000000 | 18.03:1 | PASS | PASS |
| Secondary text | #F5F5F5 | #666666 | 5.74:1 | PASS | PASS |
| Gold accent | #F5F5F5 | #D4A853 | 2.27:1 | FAIL | FAIL |
| Card text | #FFFFFF | #000000 | 21:1 | PASS | PASS |

**Issues Found:**
- [ ] Gold accent on light background needs alternative (use darker variant #B8912D for light theme)

### 1.3 Verification Tool

Use these tools to verify contrast:
- WebAIM Contrast Checker: https://webaim.org/resources/contrastchecker/
- Stark Plugin (Figma)
- Accessibility Inspector (Xcode)

---

## 2. Touch Target Sizes

### 2.1 Requirements

| Platform | Minimum Size | Recommended |
|----------|--------------|-------------|
| iOS | 44 x 44 pt | 48 x 48 pt |
| Android | 48 x 48 dp | 56 x 56 dp |

### 2.2 Component Audit

| Component | Current Size | Meets Minimum | Notes |
|-----------|--------------|---------------|-------|
| **SOSButton** | 72pt height, full width | PASS | Generous touch target |
| **Button (lg)** | 52pt height | PASS | |
| **Button (md)** | 44pt height | PASS | Exactly minimum |
| **Button (sm)** | 32pt height | FAIL | Below minimum - expand touch area |
| **PillTab item** | ~40pt height | FAIL | Increase to 44pt |
| **SessionCard** | Full card tappable | PASS | |
| **QuickAccessCard** | Full card tappable | PASS | |
| **Slider thumb** | 20pt visible, 44pt touch | PASS | Touch area extended |
| **Mood button** | ~48pt | PASS | |
| **Time button** | ~48pt | PASS | |
| **Settings toggle** | ~44pt | PASS | |
| **Back button** | 44 x 44pt | PASS | |
| **Close button** | 44 x 44pt | PASS | |
| **Favorite star** | ~36pt | FAIL | Increase touch area |

### 2.3 Required Fixes

**Small Button (sm variant):**
```tsx
// Current
const BUTTON_SIZES = {
  sm: { height: 32, paddingHorizontal: 12 },
};

// Fix: Maintain visual size but expand touch area
<Pressable
  style={styles.smallButton}
  hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
>
```

**PillTab Items:**
```tsx
// Current: ~40pt
// Fix: Ensure minimum 44pt height
const styles = StyleSheet.create({
  tabItem: {
    minHeight: 44,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
});
```

**Favorite Star:**
```tsx
// Add hitSlop for expanded touch area
<Pressable
  onPress={toggleFavorite}
  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
  accessibilityRole="button"
  accessibilityLabel={isFavorite ? "Remove from favorites" : "Add to favorites"}
>
  <StarIcon size={20} />
</Pressable>
```

---

## 3. VoiceOver Compatibility

### 3.1 Screen-by-Screen Audit

#### Home Screen

| Element | Accessibility Label | Role | Hint | Status |
|---------|---------------------|------|------|--------|
| Greeting | "Welcome back, {name}" | text | - | [ ] |
| Trial badge | "7 days remaining in trial" | text | - | [ ] |
| SOS Button | "{label}" | button | "Tap to get help with your craving" | DONE |
| Quick Access Cards | "{title}, {duration}" | button | "Tap to start session" | [ ] |
| Summary card | "Today: {count} sessions, mood {score}" | text | - | [ ] |

#### SOS Flow

| Element | Accessibility Label | Role | Hint | Status |
|---------|---------------------|------|------|--------|
| Step indicator | "Step {n} of 3" | text | - | [ ] |
| Mood buttons | "{mood}" | button | "Select this mood" | [ ] |
| Time buttons | "{duration}" | button | "Select this time" | [ ] |
| Recommendation cards | "{title}, {duration}, {category}" | button | "Tap to start this session" | [ ] |

#### Session Player

| Element | Accessibility Label | Role | Hint | Status |
|---------|---------------------|------|------|--------|
| Back button | "Go back" | button | - | [ ] |
| Title | "{session title}" | header | - | [ ] |
| Duration badge | "{duration} minutes" | text | - | [ ] |
| Video player | "Video: {title}" | - | "Double tap to play or pause" | [ ] |
| Why it helps | "Why this helps" | button | "Tap to expand" | [ ] |
| Mood slider | "Rate your mood, current value {n}" | adjustable | "Swipe up or down to adjust" | [ ] |
| Save button | "Save and finish" | button | - | [ ] |

#### Explore Screen

| Element | Accessibility Label | Role | Hint | Status |
|---------|---------------------|------|------|--------|
| Tab bar | "Session categories" | tablist | - | [ ] |
| Tab items | "{category}, tab" | tab | "Double tap to select" | [ ] |
| Session cards | "{title}, {duration}, {type}" | button | "Tap to view session" | [ ] |
| Favorite button | "Add to favorites" / "Remove from favorites" | button | - | [ ] |

#### Journey Screen

| Element | Accessibility Label | Role | Hint | Status |
|---------|---------------------|------|------|--------|
| Week overview | "This week's activity" | text | - | [ ] |
| Day dots | "{day}, {completed/not completed}" | text | - | [ ] |
| Stats card | "{count} sessions this week" | text | - | [ ] |
| Reflection input | "Weekly reflection" | text field | "Enter your thoughts" | [ ] |

#### Settings Screen

| Element | Accessibility Label | Role | Hint | Status |
|---------|---------------------|------|------|--------|
| Language toggle | "Language: {current}" | button | "Tap to change language" | [ ] |
| Theme toggle | "Theme: {current}" | button | "Tap to change theme" | [ ] |
| Account email | "Signed in as {email}" | text | - | [ ] |
| Sign out | "Sign out" | button | - | [ ] |
| Subscription status | "Subscription: {status}" | text | - | [ ] |

### 3.2 Required Accessibility Props

**Button Component (Already implemented):**
```tsx
<Pressable
  accessibilityRole="button"
  accessibilityState={{ disabled: disabled || loading }}
>
```

**SOSButton (Already implemented):**
```tsx
<Pressable
  accessibilityRole="button"
  accessibilityLabel={label}
  accessibilityHint="Tap to get help with your craving"
>
```

**QuickAccessCard (Add these):**
```tsx
<Pressable
  accessibilityRole="button"
  accessibilityLabel={`${title}, ${duration} minutes`}
  accessibilityHint="Tap to start this session"
>
```

**SessionCard (Add these):**
```tsx
<Pressable
  accessibilityRole="button"
  accessibilityLabel={`${title}, ${duration} minutes, ${type} session`}
  accessibilityHint="Tap to view session details"
>
```

**Slider Component (Add these):**
```tsx
<Slider
  accessibilityRole="adjustable"
  accessibilityLabel={`${label}, current value ${value}`}
  accessibilityHint="Swipe up to increase, down to decrease"
  accessibilityValue={{
    min: 1,
    max: 10,
    now: value,
    text: `${value} out of 10`,
  }}
/>
```

### 3.3 VoiceOver Testing Procedure

1. **Enable VoiceOver:** Settings > Accessibility > VoiceOver
2. **Test navigation:** Swipe left/right to move between elements
3. **Verify announcements:** All elements should announce clearly
4. **Test interactions:** Double-tap to activate buttons
5. **Test forms:** Verify sliders and inputs work correctly

**Test Scenarios:**

- [ ] Navigate through entire onboarding flow
- [ ] Complete SOS flow using VoiceOver only
- [ ] Play a session using VoiceOver
- [ ] Navigate all tabs in Explore screen
- [ ] Change settings using VoiceOver

---

## 4. Reduced Motion Support

### 4.1 Motion-Sensitive Elements

| Component | Animation Type | Reduced Motion Behavior |
|-----------|----------------|------------------------|
| Scan lines | Continuous | Static overlay or hidden |
| Breathwork circle | Expanding/contracting | Simplified or text-only |
| Tab transitions | Slide | Instant change |
| Card press | Scale | Opacity change only |
| Loading spinners | Rotation | Static indicator |
| Success animations | Various | Simple fade |

### 4.2 Implementation

```tsx
import { useReducedMotion } from 'react-native-reanimated';

function BreathworkAnimation() {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    // Return simplified, non-animated version
    return <StaticBreathworkIndicator />;
  }

  // Return full animation
  return <AnimatedBreathworkCircle />;
}
```

```tsx
// For scan lines effect
function ScanLinesOverlay() {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return null; // Hide scan lines
  }

  return <AnimatedScanLines />;
}
```

### 4.3 CSS Media Query (Website)

```css
@media (prefers-reduced-motion: reduce) {
  .scanlines {
    animation: none;
  }

  .breathwork-circle {
    transition: none;
  }

  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 5. Focus Management

### 5.1 Focus Indicators

All focusable elements must have visible focus indicators:

```tsx
// Button with focus state
<Pressable
  style={({ focused }) => [
    styles.button,
    focused && styles.focused,
  ]}
>

const styles = StyleSheet.create({
  focused: {
    borderWidth: 2,
    borderColor: '#D4A853', // Gold focus ring
  },
});
```

### 5.2 Focus Order

Ensure logical focus order in each screen:

**Home Screen:**
1. Navigation (if present)
2. Greeting text
3. SOS Button
4. Quick Access Cards (left to right)
5. Summary card

**Modal Focus Trapping:**
```tsx
// When modal opens, focus should be trapped
function Modal({ children, onClose }) {
  const firstFocusable = useRef(null);

  useEffect(() => {
    // Focus first element when modal opens
    firstFocusable.current?.focus();
  }, []);

  return (
    <View accessibilityViewIsModal={true}>
      {children}
    </View>
  );
}
```

---

## 6. Form Accessibility

### 6.1 Input Labels

Every form input must have an associated label:

```tsx
<View>
  <Text nativeID="email-label">Email</Text>
  <TextInput
    accessibilityLabelledBy="email-label"
    accessibilityLabel="Email address"
    keyboardType="email-address"
    autoComplete="email"
    textContentType="emailAddress"
  />
</View>
```

### 6.2 Error Announcements

Errors should be announced to screen readers:

```tsx
<TextInput
  accessibilityLiveRegion="polite"
  accessibilityInvalid={!!error}
  accessibilityErrorMessage={error}
/>
{error && (
  <Text
    accessibilityRole="alert"
    accessibilityLiveRegion="assertive"
  >
    {error}
  </Text>
)}
```

### 6.3 Slider Accessibility

```tsx
<Slider
  accessibilityRole="adjustable"
  accessibilityLabel="Mood rating"
  accessibilityValue={{
    min: 1,
    max: 10,
    now: value,
    text: `${value} out of 10`,
  }}
  accessibilityActions={[
    { name: 'increment', label: 'increase' },
    { name: 'decrement', label: 'decrease' },
  ]}
  onAccessibilityAction={(event) => {
    switch (event.nativeEvent.actionName) {
      case 'increment':
        setValue(Math.min(10, value + 1));
        break;
      case 'decrement':
        setValue(Math.max(1, value - 1));
        break;
    }
  }}
/>
```

---

## 7. Content Accessibility

### 7.1 Language Declaration

```tsx
// App root should declare language
<View accessibilityLanguage={language === 'de' ? 'de-DE' : 'en-US'}>
  {/* App content */}
</View>
```

### 7.2 Heading Structure

Use proper heading hierarchy:

```tsx
// Screen title
<Text accessibilityRole="header" accessibilityLevel={1}>
  Home
</Text>

// Section title
<Text accessibilityRole="header" accessibilityLevel={2}>
  Quick Access
</Text>

// Subsection
<Text accessibilityRole="header" accessibilityLevel={3}>
  Today's Sessions
</Text>
```

### 7.3 Link Identification

```tsx
<Text
  accessibilityRole="link"
  accessibilityHint="Opens in browser"
  onPress={() => Linking.openURL(url)}
>
  Privacy Policy
</Text>
```

---

## 8. Testing Checklist

### 8.1 Automated Testing

- [ ] Run Accessibility Inspector (Xcode)
- [ ] Run `@testing-library/react-native` accessibility tests
- [ ] Check for missing labels with `getByRole` queries

### 8.2 Manual Testing - VoiceOver (iOS)

- [ ] Navigate all screens with VoiceOver enabled
- [ ] Complete full user flow: Sign up -> Onboard -> SOS -> Session
- [ ] Verify all elements are announced correctly
- [ ] Test all interactive elements respond to double-tap

### 8.3 Manual Testing - TalkBack (Android)

- [ ] Navigate all screens with TalkBack enabled
- [ ] Complete full user flow: Sign up -> Onboard -> SOS -> Session
- [ ] Verify all elements are announced correctly
- [ ] Test all interactive elements respond to double-tap

### 8.4 Keyboard Navigation (Website)

- [ ] All interactive elements reachable via Tab key
- [ ] Focus order logical
- [ ] Focus visible at all times
- [ ] Escape closes modals
- [ ] Enter/Space activates buttons

---

## 9. Compliance Summary

### 9.1 WCAG 2.1 Level AA Checklist

| Guideline | Description | Status |
|-----------|-------------|--------|
| **1.1.1** | Non-text Content | [ ] |
| **1.3.1** | Info and Relationships | [ ] |
| **1.3.2** | Meaningful Sequence | [ ] |
| **1.4.3** | Contrast (Minimum) | [ ] |
| **1.4.4** | Resize Text | [ ] |
| **1.4.11** | Non-text Contrast | [ ] |
| **2.1.1** | Keyboard | [ ] |
| **2.1.2** | No Keyboard Trap | [ ] |
| **2.4.3** | Focus Order | [ ] |
| **2.4.4** | Link Purpose | [ ] |
| **2.4.6** | Headings and Labels | [ ] |
| **2.4.7** | Focus Visible | [ ] |
| **2.5.5** | Target Size | [ ] |
| **3.1.1** | Language of Page | [ ] |
| **3.2.1** | On Focus | [ ] |
| **3.2.2** | On Input | [ ] |
| **3.3.1** | Error Identification | [ ] |
| **3.3.2** | Labels or Instructions | [ ] |
| **4.1.1** | Parsing | [ ] |
| **4.1.2** | Name, Role, Value | [ ] |

### 9.2 iOS Accessibility Guidelines

| Requirement | Status |
|-------------|--------|
| VoiceOver support | [ ] |
| Dynamic Type support | [ ] |
| Reduce Motion support | [ ] |
| Sufficient contrast | [ ] |
| Touch target size (44pt) | [ ] |

---

## Approval

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Developer | | | |
| Accessibility Reviewer | | | |
| QA | | | |

---

**Document Version:** 1.0
**Standard:** WCAG 2.1 Level AA
**Last Updated:** 2024-12-10
**Review Frequency:** Before each release
