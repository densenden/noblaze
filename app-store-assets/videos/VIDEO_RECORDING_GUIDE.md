# NoBlaze - Screen Recording Guide

## Required Videos (6 Total)

### Technical Specifications

| Spec | Value |
|------|-------|
| Resolution | 1080p minimum (1920x1080), 4K preferred |
| Frame Rate | 60fps for smooth animations |
| Format | MP4 (H.264 codec) or MOV |
| Aspect Ratio | 9:16 (portrait) for iPhone |
| Audio | Optional - add calm/ambient music in post |

---

## Video List

### 1. SOS Flow Complete
- [ ] **File:** `01-sos-flow.mp4`
- **Duration:** 15-20 seconds
- **Content:**
  - Tap SOS button on Home
  - Mood selection (choose "stressed")
  - Time selection (choose "10 min")
  - View 3 recommendations
  - Tap to start one session

**Recording Script:**
```
0:00 - Start on Home screen
0:02 - Tap SOS button
0:04 - Mood selection appears
0:06 - Tap "stressed" mood
0:08 - Time selection appears
0:10 - Tap "10 min"
0:12 - Recommendations load
0:15 - Tap first recommendation
0:18 - Session player starts loading
0:20 - End
```

---

### 2. Breathwork Animation
- [ ] **File:** `02-breathwork.mp4`
- **Duration:** 20-30 seconds
- **Content:**
  - Navigate to Breathwork screen
  - Show pattern selection (Box Breathing)
  - Start session
  - Show full breath cycle: Inhale -> Hold -> Exhale -> Rest
  - Highlight WebGL animation quality

**Recording Script:**
```
0:00 - Start on Breathwork screen
0:03 - Show pattern options briefly
0:05 - Tap "Start" or select Box Breathing
0:08 - Animation begins (Inhale phase)
0:12 - Circle expands, glow intensifies
0:14 - Hold phase (gentle pulse)
0:18 - Exhale phase (circle contracts)
0:22 - Rest phase
0:25 - Show timer and phase text
0:28 - End
```

---

### 3. App Overview Tour
- [ ] **File:** `03-app-overview.mp4`
- **Duration:** 30-45 seconds
- **Content:**
  - Quick tour through all main screens
  - Home -> SOS (brief) -> Explore -> Journey -> Settings
  - Show key features in each

**Recording Script:**
```
0:00 - Start on Home screen
0:05 - Briefly tap SOS (show modal, dismiss)
0:10 - Navigate to Explore tab
0:15 - Scroll through session cards
0:18 - Tap a category tab
0:22 - Navigate to Journey tab
0:26 - Show weekly stats
0:30 - Navigate to Settings
0:35 - Show language/theme toggles
0:40 - End
```

---

### 4. Onboarding Flow
- [ ] **File:** `04-onboarding.mp4`
- **Duration:** 15-20 seconds
- **Content:**
  - Welcome screen
  - Situation selection
  - Consumption times selection
  - Priorities selection
  - Transition to Home

**Recording Script:**
```
0:00 - Welcome screen appears
0:03 - Tap "Get Started"
0:05 - Situation screen, select "quit"
0:08 - Tap "Next"
0:10 - Times screen, tap "evening" and "night"
0:13 - Tap "Next"
0:15 - Priorities screen, tap "focus" and "sleep"
0:18 - Tap "Complete" / "Finish"
0:20 - Home screen appears
```

---

### 5. Theme Toggle
- [ ] **File:** `05-theme-toggle.mp4` or `05-theme-toggle.gif`
- **Duration:** 5-10 seconds
- **Content:**
  - Settings screen visible
  - Toggle from Dark to Light mode
  - Show smooth transition
  - Toggle back to Dark

**Recording Script:**
```
0:00 - Settings screen (Dark mode)
0:02 - Tap "Light" theme option
0:04 - UI transitions to light theme
0:06 - Pause to show light mode
0:08 - Tap "Dark" theme option
0:10 - UI transitions back to dark
```

---

### 6. Language Toggle
- [ ] **File:** `06-language-toggle.mp4` or `06-language-toggle.gif`
- **Duration:** 5-10 seconds
- **Content:**
  - Settings screen visible
  - Toggle from DE to EN
  - Show text changing
  - Visible UI label changes

**Recording Script:**
```
0:00 - Settings screen (German UI)
0:02 - Show German labels visible
0:04 - Tap "English" language option
0:06 - UI text changes to English
0:08 - Pause to show English labels
0:10 - End
```

---

## Recording Setup

### On Physical Device (Recommended)

1. **Connect iPhone to Mac**
2. **Open QuickTime Player**
3. **File -> New Movie Recording**
4. **Click dropdown next to record button**
5. **Select your iPhone as camera/screen source**
6. **Record at highest quality**

### On iOS Simulator

1. **Open Simulator with iPhone 15 Pro Max**
2. **Xcode -> Window -> Devices and Simulators**
3. **Take Screen Recording option**
4. **Or use QuickTime with Simulator window**

### Recording Tips

- **Clear notifications** before recording
- **Enable Do Not Disturb**
- **Use airplane mode** (for physical device)
- **Ensure full battery** (or plugged in)
- **Remove personal data** from visible areas
- **Use demo/test account** with clean data

---

## Post-Production Checklist

### Device Frames
- [ ] Add iPhone device frame to all videos
- [ ] Use Apple's official device images
- [ ] Ensure frame matches content device

### Background
- [ ] Add dark gradient background behind device
- [ ] Match brand colors (#0A0A0A base)
- [ ] Optional: Add subtle animation to background

### Audio (Optional)
- [ ] Add royalty-free ambient music
- [ ] Keep volume low (background level)
- [ ] Ensure music doesn't distract from content
- [ ] **Recommended:** Lo-fi beats, calm ambient, minimal electronic

### Trimming
- [ ] Remove dead time at start/end
- [ ] Ensure smooth transitions
- [ ] Match specified duration targets

### Export Settings
- [ ] MP4 format (H.264)
- [ ] 60fps maintained
- [ ] 1080p minimum, 4K preferred
- [ ] Optimize for web (fast start)

---

## Tools Recommended

### Recording
- **QuickTime Player** (Mac, free)
- **OBS Studio** (cross-platform, free)
- **iOS Screen Recording** (device, built-in)

### Post-Production
- **Rotato** (device frames + animation)
- **Final Cut Pro** (Mac)
- **DaVinci Resolve** (free, cross-platform)
- **Adobe Premiere Pro**

### GIF Creation
- **Gifski** (Mac, high quality GIFs)
- **EZGIF** (online tool)

---

## App Store Video Requirements

### App Preview Specifications (Apple)

| Device | Resolution | Duration |
|--------|------------|----------|
| iPhone 6.7" | 1290 x 2796 | 15-30 sec |
| iPhone 6.5" | 1242 x 2688 | 15-30 sec |
| iPhone 5.5" | 1242 x 2208 | 15-30 sec |

### Important Notes

- **No device frames in App Store preview** (Apple adds them)
- Use raw screen recordings for App Store
- Keep device-framed versions for website/marketing
- Videos auto-play muted in App Store
- First frame should be compelling (acts as thumbnail)

---

## Localization

Create two sets of recordings:
- `/videos/de/` - German UI recordings
- `/videos/en/` - English UI recordings

Note: You may be able to use English recordings with localized captions for the German App Store, but native recordings are preferred.

---

## Final Checklist

Before uploading to App Store Connect:

- [ ] All 6 videos recorded
- [ ] Duration within 15-30 second limit
- [ ] Resolution meets requirements
- [ ] Audio is optional but clean if included
- [ ] First frame is visually compelling
- [ ] No personal data visible
- [ ] App name/branding consistent
- [ ] Exported in correct format (MP4)
