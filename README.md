# Incredible Karnataka Frontend (Expo)

Static-first React Native frontend for the Incredible Karnataka app.

## Frontend phases

1. Foundation
- Expo + TypeScript setup
- Navigation scaffold (auth + tabs + detail)
- Theme + i18n baseline (`en`, `kn`)

2. Core Screens
- Explore screen with category chips and sections
- Map tab with embedded map view
- Stories, Saved, Profile static screens
- Detail/Story screen with video URL placeholder

3. Auth + UX Polish
- Email login/signup static flows
- Language switch on home screen
- UI consistency and responsive tweaks

4. API-ready handoff
- Mock data in one place for easy replacement
- Detail/video and listing cards ready for backend binding

## Run locally

```bash
npm install
npm run start
```

## Current file structure

```txt
.
├── App.tsx
├── app.json
├── package.json
├── src
│   ├── components
│   │   ├── CategoryChips.tsx
│   │   ├── HiddenGemCard.tsx
│   │   ├── PlaceCard.tsx
│   │   └── SectionHeader.tsx
│   ├── context
│   │   ├── AuthContext.tsx
│   │   └── LanguageContext.tsx
│   ├── data
│   │   └── mockPlaces.ts
│   ├── i18n
│   │   └── translations.ts
│   ├── navigation
│   │   ├── AuthNavigator.tsx
│   │   ├── MainTabs.tsx
│   │   ├── RootNavigator.tsx
│   │   └── types.ts
│   ├── screens
│   │   ├── PlaceDetailScreen.tsx
│   │   ├── auth
│   │   │   ├── LoginScreen.tsx
│   │   │   └── SignupScreen.tsx
│   │   └── tabs
│   │       ├── ExploreScreen.tsx
│   │       ├── MapScreen.tsx
│   │       ├── ProfileScreen.tsx
│   │       ├── SavedScreen.tsx
│   │       └── StoriesScreen.tsx
│   ├── theme
│   │   ├── colors.ts
│   │   └── spacing.ts
│   └── types
│       └── place.ts
└── tsconfig.json
```

# Incredible-Karnataka
