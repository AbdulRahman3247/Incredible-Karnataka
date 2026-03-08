# Incredible Karnataka
## Frontend Progress Documentation

Date: March 6, 2026  
Project: Incredible Karnataka (Frontend - React Native + Expo)

## 1. Project Scope Finalized

The current implementation scope is focused only on the frontend application.

Confirmed decisions:
- Static UI first; API integration later
- Authentication: Email-based login/signup UI
- Separate bottom tab for Map
- Language support: English + Kannada
- Language toggle available on Home/Explore screen
- Video support kept API-ready using backend URL placeholder
- Separate visual/interaction versions for Mobile App and Web App

## 2. What Has Been Implemented

### 2.1 App Foundation
- Expo + TypeScript project setup
- Navigation architecture created
- Reusable component structure
- Mock data layer for static development
- Theme tokens and spacing system

Files:
- `App.tsx`
- `package.json`
- `tsconfig.json`
- `babel.config.js`

### 2.2 Authentication Flow (Static UI)
- Login screen (email/password)
- Signup screen (name/email/password)
- Context-based auth state to switch between auth and app

Files:
- `src/screens/auth/LoginScreen.tsx`
- `src/screens/auth/SignupScreen.tsx`
- `src/context/AuthContext.tsx`
- `src/navigation/AuthNavigator.tsx`

### 2.3 Mobile App Experience
- Bottom tab navigation:
  - Explore
  - Map
  - Stories
  - Saved
  - Profile
- Explore screen:
  - Locality header
  - Category chips (Food, Artisans, Hidden Gems)
  - Section cards with "View all"
  - Hidden gem feature cards
  - Interactive map prompt card
- Native map tab with embedded `react-native-maps`
- Detail/story screen with video player and action buttons

Files:
- `src/navigation/MainTabs.tsx`
- `src/screens/tabs/ExploreScreen.tsx`
- `src/screens/tabs/MapScreen.tsx`
- `src/screens/tabs/StoriesScreen.tsx`
- `src/screens/tabs/SavedScreen.tsx`
- `src/screens/tabs/ProfileScreen.tsx`
- `src/screens/PlaceDetailScreen.tsx`

### 2.4 Web App Experience (Separate Version)
- Platform-specific navigator for web
- Desktop-style top navigation with branded header
- Hero section inspired by provided reference:
  - Large headline + Karnataka focus copy
  - Action buttons
  - Color-block destination cards
- Dedicated web section pages:
  - Discover
  - Locations
  - Stories
  - Map
  - About
- Web-safe map fallback (no native module crash)

Files:
- `src/navigation/RootNavigator.web.tsx`
- `src/navigation/WebNavigator.tsx`
- `src/screens/web/WebLayout.tsx`
- `src/screens/web/WebHomeScreen.tsx`
- `src/screens/web/WebSectionScreen.tsx`
- `src/screens/tabs/MapScreen.web.tsx`

### 2.5 Design System and Styling Direction
- New visual palette applied to match requested style direction:
  - Warm ivory backgrounds
  - Saffron/orange accent
  - Deep brown typography
  - Earthy card tones
- Shared tokens updated in theme file

File:
- `src/theme/colors.ts`

### 2.6 Internationalization (English + Kannada)
- App strings configured for two languages
- Runtime language switch integrated via context
- Home/Explore includes language toggle

Files:
- `src/i18n/translations.ts`
- `src/context/LanguageContext.tsx`

## 3. Dependency and Environment Work Completed

- Initial Expo setup and script corrections
- Added missing `dev` script alias
- Resolved dependency mismatch issues for Expo ecosystem
- Addressed web bundling issue caused by native-only map import by implementing platform-specific web map screen

## 4. Current Project Structure Status

Implemented major folders:
- `src/components`
- `src/context`
- `src/data`
- `src/i18n`
- `src/navigation`
- `src/screens` (auth, tabs, web)
- `src/theme`
- `src/types`

## 5. Current Working State

The project is now at a frontend MVP scaffold stage with:
- Static authentication flow
- Static discovery and detail flows
- Platform-split UI for mobile and web
- Visual theme direction aligned with requested references
- API-ready placeholders for future backend integration

## 6. Pending Work (Next Phase)

### 6.1 Google API Integration Tasks
1. Create Google Cloud project for app maps and location services
2. Enable required APIs:
   - Maps SDK for Android
   - Maps SDK for iOS
   - Places API (New)
   - Geocoding API
   - Directions API (for itinerary routing)
3. Generate and secure API keys:
   - Android key with SHA/package restriction
   - iOS key with bundle-id restriction
   - Web key with domain restriction
4. Configure environment variables (`.env`) and app config mapping
5. Replace static map marker data with API-fed place coordinates
6. Add Places autocomplete/search for location discovery
7. Add route preview for itinerary map flow
8. Add fallback/error states for quota limits and key failures

### 6.2 Backend Integration Tasks (FastAPI + PostgreSQL)
1. Set up Axios API client and centralized endpoint constants
2. Implement auth integration:
   - Login
   - Signup
   - Token refresh
   - Logout
3. Integrate listing endpoints:
   - Restaurants
   - Artisans
   - Hidden gems
   - Stays
4. Integrate detail page endpoint with:
   - Description
   - Media URLs
   - Contributor details
   - Authenticity score
5. Integrate stories feed and story details
6. Integrate map markers endpoint (lat/long + category metadata)
7. Integrate saved places endpoints (add/remove/list)
8. Integrate profile endpoint and user preferences
9. Add loading, empty, and retry states for all API-driven screens
10. Add API error handling strategy (timeouts, offline, 4xx/5xx messaging)

### 6.3 Frontend Quality and Release Readiness
1. Form validation and auth workflow hardening
2. Accessibility and responsive polish (mobile + web)
3. Component tests and navigation flow tests
4. Device QA on Android, iOS, and web
5. Production build checks and deployment prep

## 7. How to Run

```bash
npm install
npm run dev
```

For web preview, press `w` in Expo terminal.  
For mobile, use Expo Go QR or `a`/`i`.

