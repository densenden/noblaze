# NoBlaze Security Audit Document

> Security verification checklist for pre-launch review.

---

## Executive Summary

This document outlines the security requirements and verification procedures for the NoBlaze mobile application. All items must be verified before App Store submission.

**Audit Date:** ____________
**Auditor:** ____________
**Status:** [ ] Pending / [ ] In Progress / [ ] Completed

---

## 1. API Key Security

### 1.1 Environment Variable Classification

| Variable | Location | Classification | Status |
|----------|----------|----------------|--------|
| `STRIPE_SECRET_KEY` | Server only | SECRET | [ ] Verified |
| `STRIPE_WEBHOOK_SECRET` | Server only | SECRET | [ ] Verified |
| `CLERK_SECRET_KEY` | Server only | SECRET | [ ] Verified |
| `RESEND_API_KEY` | Server only | SECRET | [ ] Verified |
| `DATABASE_URL` | Server only | SECRET | [ ] Verified |
| `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` | Client OK | PUBLIC | [ ] Verified |
| `EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Client OK | PUBLIC | [ ] Verified |
| `SUPABASE_URL` | Client OK | PUBLIC | [ ] Verified |
| `SUPABASE_ANON_KEY` | Client OK (with RLS) | PUBLIC | [ ] Verified |

### 1.2 Verification Commands

Run these commands to verify no secret keys are exposed in client code:

```bash
# Check for Stripe secret keys
grep -r "sk_live\|sk_test" --include="*.tsx" --include="*.ts" \
  /Users/densen/Dropbox/sen_dev/NoBlaze/app/ \
  /Users/densen/Dropbox/sen_dev/NoBlaze/components/ \
  /Users/densen/Dropbox/sen_dev/NoBlaze/hooks/ \
  /Users/densen/Dropbox/sen_dev/NoBlaze/contexts/

# Check for Resend API keys
grep -r "re_[A-Za-z0-9]" --include="*.tsx" --include="*.ts" \
  /Users/densen/Dropbox/sen_dev/NoBlaze/app/ \
  /Users/densen/Dropbox/sen_dev/NoBlaze/components/

# Check for hardcoded secrets
grep -r "secret\|password\|apikey" --include="*.tsx" --include="*.ts" -i \
  /Users/densen/Dropbox/sen_dev/NoBlaze/app/ \
  /Users/densen/Dropbox/sen_dev/NoBlaze/components/
```

**Expected Result:** No matches for secret keys in client directories.

**Verification Result:**
- [ ] No secret keys found in client code
- [ ] All secrets properly in `.env` file
- [ ] `.env` file in `.gitignore`

### 1.3 Bundle Analysis

Before release, verify the production bundle doesn't contain secrets:

```bash
# Build production bundle
npx expo export --platform ios

# Search for secrets in bundle
grep -r "sk_live\|sk_test\|re_" dist/
```

---

## 2. Authentication Security (Clerk)

### 2.1 Token Management

| Requirement | Implementation | Status |
|-------------|----------------|--------|
| Tokens stored securely | Expo SecureStore | [ ] Verified |
| Token refresh on expiry | Clerk SDK handles | [ ] Verified |
| Session invalidation on logout | `signOut()` clears all | [ ] Verified |
| No sensitive data in AsyncStorage | Only preferences | [ ] Verified |

### 2.2 Auth Flow Security

- [ ] **Sign Up Flow:**
  - Password minimum 8 characters enforced
  - Email format validated
  - Email verification required
  - Rate limiting on attempts

- [ ] **Sign In Flow:**
  - Failed attempts tracked
  - Account lockout after X attempts
  - Secure password transmission (HTTPS)

- [ ] **Password Reset Flow:**
  - Token expires after 1 hour
  - One-time use tokens
  - Email notification on reset

### 2.3 Session Security

```typescript
// Verify these patterns exist in auth implementation:

// Token refresh
const { getToken } = useAuth();
const token = await getToken({ skipCache: true }); // Force refresh

// Secure storage
import * as SecureStore from 'expo-secure-store';
await SecureStore.setItemAsync('auth_token', token);

// Session validation
const { isSignedIn, sessionId } = useAuth();
if (!isSignedIn) {
  router.replace('/sign-in');
}
```

---

## 3. Row Level Security (Supabase)

### 3.1 RLS Policy Requirements

| Table | Read Policy | Write Policy | Status |
|-------|-------------|--------------|--------|
| `users` | Own record only | Own record only | [ ] Verified |
| `user_preferences` | Own record only | Own record only | [ ] Verified |
| `user_sessions` | Own record only | Own record only | [ ] Verified |
| `user_favorites` | Own record only | Own record only | [ ] Verified |
| `user_reflections` | Own record only | Own record only | [ ] Verified |
| `sessions` | All authenticated | Admin only | [ ] Verified |
| `session_translations` | All authenticated | Admin only | [ ] Verified |
| `session_types` | All authenticated | Admin only | [ ] Verified |
| `languages` | All authenticated | Admin only | [ ] Verified |

### 3.2 Example RLS Policies

```sql
-- Verify these policies exist in Supabase:

-- Users table: Users can only access their own data
CREATE POLICY "Users can view own data"
ON users FOR SELECT
USING (auth.uid()::text = clerk_id);

CREATE POLICY "Users can update own data"
ON users FOR UPDATE
USING (auth.uid()::text = clerk_id);

-- User sessions: Users can only access their own sessions
CREATE POLICY "Users can view own sessions"
ON user_sessions FOR SELECT
USING (user_id IN (
  SELECT id FROM users WHERE clerk_id = auth.uid()::text
));

CREATE POLICY "Users can create own sessions"
ON user_sessions FOR INSERT
WITH CHECK (user_id IN (
  SELECT id FROM users WHERE clerk_id = auth.uid()::text
));

-- Sessions: Read-only for all authenticated users
CREATE POLICY "Authenticated users can view sessions"
ON sessions FOR SELECT
TO authenticated
USING (true);
```

### 3.3 RLS Testing Procedure

**Test with two different user accounts:**

1. Create User A and User B
2. User A creates data (session, favorite, reflection)
3. User B attempts to read User A's data
4. **Expected:** User B cannot see User A's data

```typescript
// Test code:
const { data: otherUserData } = await supabase
  .from('user_sessions')
  .select('*')
  .eq('user_id', 'OTHER_USER_ID');

// Expected: otherUserData should be empty array
console.assert(otherUserData.length === 0, 'RLS violation detected!');
```

---

## 4. Stripe Security

### 4.1 Webhook Security

**Location:** `/app/api/stripe/webhook/route.ts`

```typescript
// REQUIRED: Webhook signature verification
import Stripe from 'stripe';

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get('stripe-signature');

  if (!signature) {
    return new Response('Missing signature', { status: 400 });
  }

  try {
    // CRITICAL: Verify webhook signature
    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );

    // Process event...
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return new Response('Invalid signature', { status: 400 });
  }
}
```

**Verification Checklist:**
- [ ] `stripe.webhooks.constructEvent()` called before processing
- [ ] Invalid signatures return 400 status
- [ ] `STRIPE_WEBHOOK_SECRET` in environment variables
- [ ] Webhook endpoint uses HTTPS

### 4.2 Payment Security

| Requirement | Implementation | Status |
|-------------|----------------|--------|
| No card data handled in app | Stripe Checkout | [ ] Verified |
| PCI compliance | Stripe handles | [ ] Verified |
| Secure checkout redirect | WebBrowser.openAuthSessionAsync | [ ] Verified |
| Customer portal for management | Stripe Portal | [ ] Verified |

### 4.3 Stripe Dashboard Settings

- [ ] Test mode webhook configured
- [ ] Production webhook configured
- [ ] Webhook signing secret generated
- [ ] Only necessary events enabled:
  - `checkout.session.completed`
  - `customer.subscription.created`
  - `customer.subscription.updated`
  - `customer.subscription.deleted`
  - `invoice.paid`
  - `invoice.payment_failed`

---

## 5. Data Protection

### 5.1 Personal Data Handling

| Data Type | Collection | Storage | Encryption | Status |
|-----------|------------|---------|------------|--------|
| Email | Required | Clerk + DB | In transit | [ ] Verified |
| Name | Optional | Clerk + DB | In transit | [ ] Verified |
| Mood data | User input | Supabase | At rest | [ ] Verified |
| Session history | Auto | Supabase | At rest | [ ] Verified |
| Payment info | Stripe only | Stripe | Stripe PCI | [ ] Verified |

### 5.2 Data Retention

- [ ] User can delete account (GDPR Article 17)
- [ ] Account deletion removes all personal data
- [ ] Audit logs retained for legal compliance
- [ ] No data sold to third parties

### 5.3 Privacy Compliance

- [ ] Privacy policy accessible in app
- [ ] Privacy policy URL in App Store listing
- [ ] Data collection disclosed in App Privacy labels
- [ ] Cookie consent on website (if applicable)

---

## 6. Network Security

### 6.1 Transport Security

| Endpoint | Protocol | Certificate | Status |
|----------|----------|-------------|--------|
| API endpoints | HTTPS | Valid | [ ] Verified |
| Supabase | HTTPS | Valid | [ ] Verified |
| Clerk | HTTPS | Valid | [ ] Verified |
| Stripe | HTTPS | Valid | [ ] Verified |
| Website | HTTPS | Valid | [ ] Verified |

### 6.2 Certificate Pinning (Optional)

For high-security requirements, implement certificate pinning:

```typescript
// expo-secure-store + custom fetch
// Note: Consider trade-offs with certificate rotation
```

### 6.3 Rate Limiting

- [ ] API endpoints rate limited
- [ ] Auth endpoints rate limited
- [ ] Webhook endpoints protected
- [ ] Error messages don't leak info

---

## 7. Code Security

### 7.1 Dependency Audit

Run security audit on dependencies:

```bash
# NPM audit
npm audit

# Check for critical vulnerabilities
npm audit --audit-level=critical
```

**Audit Results:**
- Critical: ___
- High: ___
- Moderate: ___
- Low: ___

- [ ] No critical vulnerabilities
- [ ] High vulnerabilities assessed and mitigated

### 7.2 Secure Coding Practices

- [ ] No `eval()` or dynamic code execution
- [ ] No `dangerouslySetInnerHTML` without sanitization
- [ ] SQL injection prevented (Prisma ORM)
- [ ] XSS prevention in place
- [ ] Input validation on all user inputs

### 7.3 Debug Code Removal

Before release, verify:

```bash
# Check for console.log in production code
grep -r "console.log\|console.debug" --include="*.tsx" --include="*.ts" \
  /Users/densen/Dropbox/sen_dev/NoBlaze/app/

# Check for debug flags
grep -r "__DEV__\|DEBUG\|DEVELOPMENT" --include="*.tsx" --include="*.ts" \
  /Users/densen/Dropbox/sen_dev/NoBlaze/app/
```

- [ ] `console.log` statements removed or guarded
- [ ] Debug flags properly set for production
- [ ] No test data in production builds

---

## 8. Incident Response

### 8.1 Security Contact

**Security issues should be reported to:**
- Email: security@noblaze.app
- Response time: 24 hours

### 8.2 Breach Response Plan

1. **Detection:** Monitor Sentry, Stripe, Supabase for anomalies
2. **Containment:** Revoke compromised keys, suspend affected accounts
3. **Assessment:** Determine scope and impact
4. **Notification:** Inform affected users within 72 hours (GDPR)
5. **Recovery:** Rotate credentials, patch vulnerabilities
6. **Post-mortem:** Document lessons learned

### 8.3 Key Rotation Procedure

If a key is compromised:

1. Generate new key in service dashboard
2. Update environment variables
3. Deploy with new key
4. Revoke old key
5. Audit for unauthorized access

---

## Security Audit Sign-Off

### Verification Summary

| Section | Items | Passed | Failed | N/A |
|---------|-------|--------|--------|-----|
| API Key Security | 10 | | | |
| Authentication | 12 | | | |
| Row Level Security | 10 | | | |
| Stripe Security | 8 | | | |
| Data Protection | 9 | | | |
| Network Security | 7 | | | |
| Code Security | 8 | | | |
| **Total** | **64** | | | |

### Approval

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Developer | | | |
| Security Reviewer | | | |
| Project Lead | | | |

---

**Document Version:** 1.0
**Classification:** Internal
**Last Updated:** 2024-12-10
**Review Frequency:** Before each release
