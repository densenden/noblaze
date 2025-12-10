# NoBlaze Performance Audit Document

> Performance benchmarks and optimization verification for launch readiness.

---

## Executive Summary

This document outlines performance requirements, benchmarks, and verification procedures for the NoBlaze mobile application.

**Audit Date:** ____________
**Auditor:** ____________
**Status:** [ ] Pending / [ ] In Progress / [ ] Completed

---

## 1. Performance Targets

### 1.1 Core Metrics

| Metric | Target | Critical | Measured |
|--------|--------|----------|----------|
| **App Launch (Cold Start)** | < 3s | < 5s | _____ s |
| **App Launch (Warm Start)** | < 1s | < 2s | _____ s |
| **Time to Interactive** | < 4s | < 6s | _____ s |
| **Frame Rate (Animations)** | 60fps | 30fps | _____ fps |
| **JavaScript Thread** | < 16ms/frame | < 32ms | _____ ms |
| **Memory Usage (Idle)** | < 100MB | < 150MB | _____ MB |
| **Memory Usage (Active)** | < 200MB | < 300MB | _____ MB |
| **Bundle Size (JS)** | < 2MB | < 5MB | _____ MB |
| **Total App Size** | < 50MB | < 100MB | _____ MB |

### 1.2 Target Devices

| Device | iOS Version | Status |
|--------|-------------|--------|
| iPhone 15 Pro Max | iOS 17+ | [ ] Tested |
| iPhone 14 | iOS 16+ | [ ] Tested |
| iPhone 12 | iOS 15+ | [ ] Tested |
| iPhone SE (3rd gen) | iOS 15+ | [ ] Tested |
| iPhone 8 | iOS 14+ | [ ] Tested (Minimum) |

---

## 2. App Startup Performance

### 2.1 Cold Start Breakdown

| Phase | Target | Measured | Status |
|-------|--------|----------|--------|
| **Native Initialization** | < 500ms | _____ ms | [ ] |
| **JS Bundle Load** | < 1000ms | _____ ms | [ ] |
| **React Root Render** | < 500ms | _____ ms | [ ] |
| **Home Screen Ready** | < 1000ms | _____ ms | [ ] |
| **Total Cold Start** | < 3000ms | _____ ms | [ ] |

### 2.2 Startup Optimization Checklist

- [ ] **Hermes Engine Enabled**
  ```json
  // app.json
  {
    "expo": {
      "jsEngine": "hermes"
    }
  }
  ```

- [ ] **Metro Bundle Optimization**
  ```javascript
  // metro.config.js
  module.exports = {
    transformer: {
      minifierConfig: {
        keep_classnames: false,
        keep_fnames: false,
        mangle: true,
      },
    },
  };
  ```

- [ ] **Lazy Loading for Heavy Screens**
  ```tsx
  // Defer loading of breathwork WebGL
  const BreathworkScreen = lazy(() => import('./breathwork'));
  ```

- [ ] **Splash Screen Optimization**
  - Splash screen covers initialization
  - Transition smooth to home screen
  - No visible white flash

### 2.3 Measurement Tools

**React Native Performance Monitor:**
```bash
# Enable in development
# Shake device -> "Show Perf Monitor"
```

**Flipper Performance Plugin:**
- Install Flipper desktop app
- Connect device
- Monitor JS thread, frames

**Xcode Instruments:**
- Time Profiler
- Memory Allocations
- Core Animation FPS

---

## 3. Animation Performance

### 3.1 Animation Benchmarks

| Animation | Target FPS | Location | Status |
|-----------|------------|----------|--------|
| Tab navigation | 60fps | App-wide | [ ] |
| Card press feedback | 60fps | All cards | [ ] |
| SOS button press | 60fps | Home | [ ] |
| Mood selection | 60fps | SOS flow | [ ] |
| Breathwork circle | 60fps | Breathwork | [ ] |
| Scan lines | 60fps | Various | [ ] |
| Pull-to-refresh | 60fps | Home | [ ] |
| Scroll lists | 60fps | Explore | [ ] |

### 3.2 Animation Optimization Techniques

**Use Native Driver:**
```tsx
// Always use native driver for transforms and opacity
Animated.timing(animatedValue, {
  toValue: 1,
  duration: 300,
  useNativeDriver: true, // CRITICAL
}).start();
```

**Use Reanimated for Complex Animations:**
```tsx
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

function AnimatedCard() {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={animatedStyle}>
      {/* Content */}
    </Animated.View>
  );
}
```

**Avoid Layout Animations:**
```tsx
// BAD - triggers layout recalculation
style={{ width: animatedValue }}

// GOOD - GPU accelerated
style={{ transform: [{ scaleX: animatedValue }] }}
```

### 3.3 Breathwork WebGL Performance

| Metric | Target | Measured | Status |
|--------|--------|----------|--------|
| Frame rate | 60fps | _____ fps | [ ] |
| GPU memory | < 50MB | _____ MB | [ ] |
| Draw calls | < 100/frame | _____ | [ ] |
| Triangle count | < 10k | _____ | [ ] |

**WebGL Optimization:**
- [ ] Use instanced rendering for particles
- [ ] Implement object pooling for particles
- [ ] Limit shader complexity
- [ ] Use appropriate texture sizes
- [ ] Dispose resources on unmount

---

## 4. Memory Management

### 4.1 Memory Benchmarks

| Screen | Target | Measured | Status |
|--------|--------|----------|--------|
| Home | < 80MB | _____ MB | [ ] |
| SOS Flow | < 100MB | _____ MB | [ ] |
| Session Player | < 120MB | _____ MB | [ ] |
| Breathwork | < 150MB | _____ MB | [ ] |
| Explore | < 100MB | _____ MB | [ ] |
| Journey | < 80MB | _____ MB | [ ] |

### 4.2 Memory Leak Detection

**Test Procedure:**
1. Navigate through all screens 10 times
2. Return to home screen
3. Check memory hasn't increased significantly

**Expected:** Memory should return to baseline (+/- 10%)

**Tools:**
```bash
# Xcode Memory Graph Debugger
# Product -> Debug -> Debug Workflow -> Capture Memory Graph
```

### 4.3 Memory Optimization Checklist

- [ ] **Image Caching**
  ```tsx
  // Use FastImage for better caching
  import FastImage from 'react-native-fast-image';

  <FastImage
    source={{ uri: imageUrl, priority: FastImage.priority.normal }}
    resizeMode={FastImage.resizeMode.cover}
  />
  ```

- [ ] **Component Cleanup**
  ```tsx
  useEffect(() => {
    const subscription = someEmitter.addListener(handler);

    return () => {
      subscription.remove(); // Cleanup on unmount
    };
  }, []);
  ```

- [ ] **WebGL Resource Cleanup**
  ```tsx
  useEffect(() => {
    return () => {
      // Dispose Three.js resources
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) object.material.dispose();
      });
      renderer.dispose();
    };
  }, []);
  ```

- [ ] **List Virtualization**
  ```tsx
  // Use FlatList or FlashList for long lists
  import { FlashList } from '@shopify/flash-list';

  <FlashList
    data={sessions}
    renderItem={renderSession}
    estimatedItemSize={120}
  />
  ```

---

## 5. Network Performance

### 5.1 API Response Times

| Endpoint | Target | Measured | Status |
|----------|--------|----------|--------|
| GET /sessions | < 200ms | _____ ms | [ ] |
| GET /user | < 100ms | _____ ms | [ ] |
| POST /user-sessions | < 150ms | _____ ms | [ ] |
| GET /recommendations | < 300ms | _____ ms | [ ] |

### 5.2 Data Loading Optimization

- [ ] **Implement Data Caching**
  ```tsx
  // TanStack Query with caching
  const { data } = useQuery({
    queryKey: ['sessions'],
    queryFn: fetchSessions,
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 30 * 60 * 1000, // 30 minutes
  });
  ```

- [ ] **Prefetch Critical Data**
  ```tsx
  // Prefetch on app launch
  queryClient.prefetchQuery({
    queryKey: ['sessions'],
    queryFn: fetchSessions,
  });
  ```

- [ ] **Optimistic Updates**
  ```tsx
  // Update UI immediately, sync in background
  const mutation = useMutation({
    mutationFn: saveSession,
    onMutate: async (newSession) => {
      await queryClient.cancelQueries(['sessions']);
      const previous = queryClient.getQueryData(['sessions']);
      queryClient.setQueryData(['sessions'], (old) => [...old, newSession]);
      return { previous };
    },
    onError: (err, newSession, context) => {
      queryClient.setQueryData(['sessions'], context.previous);
    },
  });
  ```

### 5.3 Image Loading

| Asset Type | Format | Max Size | Status |
|------------|--------|----------|--------|
| Session thumbnails | WebP | 100KB | [ ] |
| Profile avatars | WebP | 50KB | [ ] |
| Icons | SVG/PNG | 10KB | [ ] |
| Backgrounds | WebP | 200KB | [ ] |

---

## 6. Bundle Size Analysis

### 6.1 Bundle Composition

```bash
# Generate bundle stats
npx expo export --platform ios --dump-sourcemap

# Analyze bundle
npx react-native-bundle-visualizer
```

**Expected Bundle Breakdown:**
| Module | Target % | Actual % | Status |
|--------|----------|----------|--------|
| React Native | < 30% | _____ % | [ ] |
| Three.js / WebGL | < 20% | _____ % | [ ] |
| UI Components | < 15% | _____ % | [ ] |
| Animations (Reanimated) | < 10% | _____ % | [ ] |
| i18n Translations | < 5% | _____ % | [ ] |
| Other Dependencies | < 20% | _____ % | [ ] |

### 6.2 Size Optimization Checklist

- [ ] **Tree Shaking Enabled**
  - Unused code eliminated
  - Import only needed modules

- [ ] **Large Dependencies Audited**
  ```bash
  # Find large dependencies
  npx depcheck
  npm ls --prod --depth=0
  ```

- [ ] **Code Splitting (Web)**
  ```tsx
  // Dynamic imports for large features
  const Breathwork = dynamic(() => import('@/app/breathwork'), {
    loading: () => <LoadingSpinner />,
  });
  ```

- [ ] **Asset Optimization**
  - Images compressed
  - Fonts subsetted
  - Unused assets removed

---

## 7. Render Performance

### 7.1 Component Re-render Analysis

**Tools:**
- React DevTools Profiler
- `why-did-you-render` library

**Common Issues to Check:**
- [ ] Unnecessary re-renders in lists
- [ ] Context providers causing broad re-renders
- [ ] Inline functions/objects in props
- [ ] Missing `memo()` on expensive components

### 7.2 Optimization Patterns

**Memoize Expensive Components:**
```tsx
const SessionCard = memo(function SessionCard({ session }) {
  return (
    <Card>
      {/* Session content */}
    </Card>
  );
}, (prevProps, nextProps) => {
  return prevProps.session.id === nextProps.session.id;
});
```

**Use Callbacks for Event Handlers:**
```tsx
const handlePress = useCallback((id) => {
  navigation.navigate('Session', { id });
}, [navigation]);
```

**Memoize Computed Values:**
```tsx
const filteredSessions = useMemo(() => {
  return sessions.filter(s => s.category === selectedCategory);
}, [sessions, selectedCategory]);
```

### 7.3 List Performance

| List | Virtualized | Item Height | Status |
|------|-------------|-------------|--------|
| Session list | FlatList | Fixed 120px | [ ] |
| Quick access | ScrollView | N/A (3 items) | [ ] |
| Mood options | View | N/A (6 items) | [ ] |
| Recommendations | FlatList | Fixed 100px | [ ] |

---

## 8. Performance Testing Procedure

### 8.1 Automated Performance Tests

```typescript
// tests/performance/startup.test.ts
import { performance } from 'perf_hooks';

describe('App Startup', () => {
  it('should launch within 3 seconds', async () => {
    const start = performance.now();

    // Simulate app launch
    await launchApp();

    const end = performance.now();
    const duration = end - start;

    expect(duration).toBeLessThan(3000);
  });
});
```

### 8.2 Manual Testing Checklist

**Test on Each Target Device:**

- [ ] **iPhone 15 Pro Max**
  - Cold start time: _____ s
  - Animation smoothness: [ ] 60fps
  - Memory usage: _____ MB

- [ ] **iPhone 12**
  - Cold start time: _____ s
  - Animation smoothness: [ ] 60fps
  - Memory usage: _____ MB

- [ ] **iPhone 8 (Minimum)**
  - Cold start time: _____ s
  - Animation smoothness: [ ] 30fps+
  - Memory usage: _____ MB

### 8.3 Stress Testing

- [ ] **Extended Use Test (30 min)**
  - Memory stable: [ ]
  - No crashes: [ ]
  - Responsiveness maintained: [ ]

- [ ] **Rapid Navigation Test**
  - Switch tabs 50 times
  - No lag or freezes: [ ]

- [ ] **Breathwork Session Test**
  - 20-minute session
  - Smooth animation: [ ]
  - No memory leak: [ ]

---

## 9. Performance Monitoring (Production)

### 9.1 Metrics to Track

| Metric | Tool | Alert Threshold |
|--------|------|-----------------|
| App launch time | Sentry | > 5s |
| Screen render time | Sentry | > 2s |
| API latency | Sentry | > 500ms |
| Crash rate | Sentry | > 0.1% |
| ANR rate | Sentry | > 0.05% |

### 9.2 Sentry Performance Setup

```typescript
// In app entry point
import * as Sentry from '@sentry/react-native';

Sentry.init({
  dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 0.2, // 20% of transactions
  profilesSampleRate: 0.1, // 10% of transactions
  enableAutoPerformanceTracing: true,
});
```

### 9.3 Custom Performance Spans

```typescript
// Track specific operations
const transaction = Sentry.startTransaction({
  name: 'load-home-screen',
  op: 'navigation',
});

// After data loads
transaction.finish();
```

---

## 10. Optimization Roadmap

### 10.1 Pre-Launch (Required)

| Task | Priority | Status |
|------|----------|--------|
| Hermes engine enabled | Critical | [ ] |
| Images optimized to WebP | High | [ ] |
| List virtualization | High | [ ] |
| Bundle analyzed | High | [ ] |
| Memory leaks fixed | High | [ ] |

### 10.2 Post-Launch (Nice to Have)

| Task | Priority | Status |
|------|----------|--------|
| Implement offline caching | Medium | [ ] |
| Add service worker (web) | Medium | [ ] |
| Optimize WebGL shaders | Low | [ ] |
| Implement code splitting | Low | [ ] |

---

## Approval

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Developer | | | |
| QA | | | |
| Tech Lead | | | |

---

**Document Version:** 1.0
**Last Updated:** 2024-12-10
**Review Frequency:** Before each release
