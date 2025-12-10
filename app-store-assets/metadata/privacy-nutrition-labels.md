# NoBlaze - App Privacy Nutrition Labels

## Overview

This document details the data collection practices for NoBlaze as required by Apple's App Privacy section in App Store Connect.

---

## Data Collection Summary

| Category | Collected | Linked to Identity | Used for Tracking |
|----------|-----------|-------------------|-------------------|
| Contact Info | Yes | Yes | No |
| Health & Fitness | Yes | Yes | No |
| Usage Data | Yes | Yes | No |
| Identifiers | Yes | Yes | No |
| Location | No | - | - |
| Financial Info | No | - | - |
| Contacts | No | - | - |
| Browsing History | No | - | - |
| Search History | No | - | - |
| Sensitive Info | No | - | - |
| Photos/Videos | No | - | - |
| Audio Data | No | - | - |

---

## Detailed Data Collection

### 1. Contact Info

#### Email Address
- **Collected:** Yes
- **Linked to Identity:** Yes
- **Used for Tracking:** No
- **Purpose:** App Functionality, Account Management
- **Description:** Used for user authentication via Clerk, account recovery, and subscription-related communications.

#### Name
- **Collected:** Yes
- **Linked to Identity:** Yes
- **Used for Tracking:** No
- **Purpose:** App Functionality, Personalization
- **Description:** Used to personalize the app experience (e.g., "Hi [Name]" greeting on home screen).

---

### 2. Health & Fitness

#### Health Data (Mood & Craving Tracking)
- **Collected:** Yes
- **Linked to Identity:** Yes
- **Used for Tracking:** No
- **Purpose:** App Functionality
- **Description:** User-submitted mood scores (1-10 scale) and craving levels to track personal progress. This data is used to provide personalized session recommendations and show progress statistics. No health data is shared with third parties.

---

### 3. Usage Data

#### Product Interaction
- **Collected:** Yes
- **Linked to Identity:** Yes
- **Used for Tracking:** No
- **Purpose:** App Functionality, Analytics
- **Description:** Tracks which sessions users complete, session duration, and feature usage to improve app experience and provide personalized recommendations.

---

### 4. Identifiers

#### User ID
- **Collected:** Yes
- **Linked to Identity:** Yes
- **Used for Tracking:** No
- **Purpose:** App Functionality
- **Description:** Internal user identifier (Clerk ID) used to associate user data with their account. No advertising identifiers are collected.

---

## Data NOT Collected

The following data types are NOT collected by NoBlaze:

- **Location Data:** No location information is collected
- **Financial Info:** Payment processing handled entirely by Apple/Stripe
- **Contacts:** No access to user's contacts
- **Browsing History:** No web browsing tracked
- **Search History:** No search queries stored
- **Sensitive Info:** No sensitive personal information
- **Photos/Videos:** No camera or photo library access
- **Audio Data:** No microphone access

---

## Data Use Purposes

### App Functionality
Primary purpose for all collected data. Data is used to:
- Authenticate users and manage accounts
- Personalize the home screen greeting
- Track mood and craving data for progress
- Recommend relevant sessions based on user state
- Calculate weekly statistics and streaks
- Manage subscription status

### Analytics
Limited to product interaction data:
- Aggregate usage patterns to improve app
- Identify popular sessions and features
- Monitor app performance
- No third-party analytics tools that track users

---

## Data NOT Used For

- **Third-Party Advertising:** No advertising in the app
- **Developer's Advertising:** No cross-promotion
- **Data Broker:** No data sold to third parties
- **Tracking:** No cross-app or cross-site tracking

---

## Data Retention

| Data Type | Retention Period |
|-----------|-----------------|
| Account Info | Until account deletion |
| Mood/Craving Data | Until account deletion |
| Session History | Until account deletion |
| Usage Analytics | 24 months (aggregated) |

---

## User Rights

Users can:
- **Access:** View all their data in the Journey/Profile section
- **Export:** Request data export via support@noblaze.app
- **Delete:** Delete account and all data via Settings or support request
- **Opt-out:** N/A (no optional tracking to opt out of)

---

## Third-Party Services

### Clerk (Authentication)
- **Data Shared:** Email, name
- **Purpose:** User authentication
- **Privacy Policy:** https://clerk.com/legal/privacy

### Stripe (Payments)
- **Data Shared:** Email (for receipts)
- **Purpose:** Subscription payment processing
- **Privacy Policy:** https://stripe.com/privacy
- **Note:** Payment details handled entirely by Stripe, never stored in NoBlaze

### Supabase (Database)
- **Data Shared:** All app data
- **Purpose:** Data storage
- **Privacy Policy:** https://supabase.com/privacy
- **Note:** Data stored in EU region (GDPR compliant)

### Resend (Email)
- **Data Shared:** Email, name
- **Purpose:** Transactional emails
- **Privacy Policy:** https://resend.com/legal/privacy-policy

---

## App Store Connect Configuration

When configuring in App Store Connect:

### Step 1: Data Collection
Answer "Yes" to "Does your app collect any of the data types?"

### Step 2: Select Data Types
Check the following:
- Contact Info -> Email Address
- Contact Info -> Name
- Health & Fitness -> Health
- Usage Data -> Product Interaction
- Identifiers -> User ID

### Step 3: For Each Data Type

**Email Address:**
- Collection: Required
- Linked to User Identity: Yes
- Tracking: No
- Purposes: App Functionality

**Name:**
- Collection: Required
- Linked to User Identity: Yes
- Tracking: No
- Purposes: App Functionality, Product Personalization

**Health:**
- Collection: Required
- Linked to User Identity: Yes
- Tracking: No
- Purposes: App Functionality

**Product Interaction:**
- Collection: Required
- Linked to User Identity: Yes
- Tracking: No
- Purposes: App Functionality, Analytics

**User ID:**
- Collection: Required
- Linked to User Identity: Yes
- Tracking: No
- Purposes: App Functionality

---

## Compliance Notes

### GDPR (EU)
- Legal basis: Consent (account creation)
- Data minimization: Only essential data collected
- Right to deletion: Implemented via account deletion
- Data portability: Available via support request
- EU data residency: Supabase EU region

### CCPA (California)
- No sale of personal information
- Deletion rights: Implemented
- Right to know: Data visible in app

### Apple Requirements
- Privacy nutrition labels: Configured above
- Privacy policy: https://noblaze.app/privacy
- App Tracking Transparency: Not required (no tracking)
