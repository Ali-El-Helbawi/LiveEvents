# LiveEvents

> **Assignment Project for LYXA Company**

A modern React Native mobile application for discovering and exploring live events using the Ticketmaster Discovery API. Built with TypeScript, Redux Toolkit, and React Navigation, featuring a beautiful UI with dark mode support, offline capabilities, and comprehensive testing.

## 📱 Overview

LiveEvents is a cross-platform mobile application (iOS & Android) that allows users to:

- Search for live events by keyword or city
- Browse featured events
- View detailed event information including venues, dates, prices, and images
- Save favorite events for quick access
- Monitor network connectivity with offline support
- Customize theme preferences (light, dark, or system)

## 🎥 Demo Video

**Demo Video Link** (Valid for 3 days from December 5, 2025): [Watch Demo](https://we.tl/t-lAVdIPTBva)

This video demonstrates the app's features including search functionality, event details, favorites management, and theme switching.

## 📸 Screenshots

### Event Search & Discovery

<p align="center">
  <img src="screenshots/Event-Search-Light.png" alt="Event Search Light Mode" width="300" />
  <img src="screenshots/Event-Search-Dark.png" alt="Event Search Dark Mode" width="300" />
</p>

### Event Details

<p align="center">
  <img src="screenshots/Event-Details-Light.png" alt="Event Details Light Mode" width="300" />
  <img src="screenshots/Event-Details-1.png" alt="Event Details" width="300" />
  <img src="screenshots/Click-Buy-Ticket.png" alt="Buy Ticket Feature" width="300" />
  <img src="screenshots/Click-On-Map.png" alt="Map Location Feature" width="300" />
</p>

### Favorites

<p align="center">
  <img src="screenshots/Favorites-Light.png" alt="Favorites Light Mode" width="300" />
  <img src="screenshots/Favorites-Dark.png" alt="Favorites Dark Mode" width="300" />
</p>

## ✨ Features

### Core Functionality

- **Event Discovery**: Search events by keyword or filter by city
- **Event Details**: Comprehensive event information including:
  - Event images and descriptions
  - Venue details with location data
  - Date and time information
  - Price ranges and ticket availability
  - Classification (genre, segment, type)
- **Favorites Management**: Save and manage favorite events with persistent storage
- **Network Monitoring**: Real-time network status detection with offline mode support
- **Theme Support**: Light, dark, and system theme modes with smooth transitions

### User Experience

- **Modern UI**: Clean, responsive design with smooth animations
- **Fast Performance**: Optimized with React Native Reanimated and efficient rendering
- **Offline Support**: Graceful handling of network connectivity issues
- **Accessibility**: Built with accessibility best practices
- **Error Handling**: User-friendly error messages with retry functionality

## 📋 Assignment Features (LYXA Company)

This project was developed as an assignment for **LYXA Company**. The following features were implemented as part of the assignment requirements:

### Required Features

- **Third-Party API Integration**: Integration with Ticketmaster Discovery API

  - Free API key setup and configuration
  - `/events` endpoint implementation
  - Proper error handling and edge cases

- **Event Search & Discovery**:

  - Search events by keyword
  - Filter events by city
  - Display results in a scrollable FlatList with event information (name, date, image, venue, category)

- **Event Details Screen**:

  - Comprehensive event information display
  - Event description
  - Map location using react-native-maps (MapView)
  - Link to buy tickets (external Ticketmaster URL)

- **Pagination & Performance**:

  - Load more on scroll / infinite scroll implementation
  - Efficient list rendering with FlatList
  - Proper state management for pagination

- **State Management**:

  - Redux Toolkit implementation
  - Favorites management with persistent storage
  - Network state monitoring

- **UI/UX Requirements**:

  - Modern, responsive design
  - Dark mode support
  - Loading states, empty states, and error handling
  - Smooth animations and transitions

- **Testing**:
  - Unit tests for components, hooks, and utilities
  - Redux slice tests
  - Test coverage reporting

## 🚀 Optional Features Planned

The following optional features are planned for future releases:

### Analytics & Monitoring

- **Analytics Integration**:

  - User behavior tracking (Google Analytics, Firebase Analytics, or Mixpanel)
  - Event search analytics
  - User engagement metrics
  - Screen view tracking
  - Feature usage statistics

- **Crash Reporting**:
  - Firebase Crashlytics integration
  - Automatic crash detection and reporting
  - Error tracking and monitoring
  - Performance monitoring
  - Real-time crash alerts

### Enhanced Features

- **Push Notifications**:

  - Event reminders for saved favorites
  - New events in favorite categories
  - Price drop alerts
  - Event updates and cancellations

- **Social Features**:

  - Share events with friends
  - Social media integration
  - Event reviews and ratings
  - User comments and discussions

- **Advanced Search**:

  - Filter by date range
  - Filter by price range
  - Filter by category/genre
  - Sort options (date, price, popularity)
  - Search history and saved searches

- **User Profile**:

  - User account creation
  - Profile customization
  - Preference settings
  - Notification preferences
  - Favorite categories

- **Offline Features**:

  - Offline event browsing
  - Cached event details
  - Offline favorites management
  - Sync when back online

- **Additional Enhancements**:
  - Calendar integration (add events to device calendar)
  - Apple Wallet / Google Pay integration for tickets
  - QR code generation for saved events
  - Multiple language support (i18n)
  - Advanced map features (directions, nearby events)
  - Event recommendations based on user preferences
  - Watchlist for upcoming events
  - Price tracking and alerts

## 🛠 Tech Stack

### Core Technologies

- **React Native**: 0.81.5 (with New Architecture support)
- **TypeScript**: 5.8.3
- **React**: 19.1.0

### State Management

- **Redux Toolkit**: 2.11.0 - Modern Redux with RTK Query
- **Redux Persist**: 6.0.0 - State persistence
- **React Redux**: 9.2.0

### Navigation

- **React Navigation**: v7
  - `@react-navigation/native-stack`: Stack navigation
  - `@react-navigation/bottom-tabs`: Tab navigation
  - `@react-navigation/devtools`: Development tools

### UI & Styling

- **React Native Unistyles**: 3.0.19 - Type-safe styling with theme support
- **React Native Reanimated**: 4.1.5 - High-performance animations
- **React Native Gesture Handler**: 2.29.1 - Native gesture support
- **React Native Safe Area Context**: 5.5.2 - Safe area handling
- **React Native Fast Image**: 8.13.0 - Optimized image loading

### Storage & Persistence

- **React Native MMKV**: 4.0.1 - Fast, synchronous key-value storage

### Network & API

- **React Native NetInfo**: 11.4.1 - Network connectivity monitoring
- **RTK Query**: Built-in API state management

### Third-Party API Integration

The app integrates with the **Ticketmaster Discovery API** for event data:

- **API Provider**: [Ticketmaster Discovery API](https://developer.ticketmaster.com/)

  - Base URL: `https://app.ticketmaster.com/discovery/v2`
  - **Free API key required** - Get your key from the [Ticketmaster Developer Portal](https://developer.ticketmaster.com/)
  - Endpoint: `/events` - Used for searching and retrieving event data

- **Pagination Handling**:

  - Page-based pagination using `page` and `size` parameters
  - Default page size: 20 events per page
  - **Infinite scroll / Load more on scroll** - Automatically loads additional pages when user scrolls to bottom
  - RTK Query merge strategy appends new results to existing cache for seamless pagination

- **Edge Case Handling**:
  - **Loading states**: `isLoading` for initial load, `isFetching` for subsequent requests
  - **Empty results**: Displays user-friendly empty state when no events match search criteria
  - **Network failure detection**: Checks network connectivity using NetInfo before making API requests
  - **Error states with retry**: Displays error messages with retry functionality for failed requests
  - **Network connectivity checks**: Validates internet connection before API calls to prevent unnecessary requests

### Maps (Optional)

- **React Native Maps**: 1.26.19 - Map integration for venue locations

### Testing

- **Jest**: 29.6.3 - Testing framework
- **React Native Testing Library**: 13.3.3 - Component testing
- **Redux Mock Store**: 1.5.5 - Redux testing utilities

### Development Tools

- **ESLint**: Code linting
- **Prettier**: Code formatting
- **TypeScript**: Type checking

## 📁 Project Structure

```text
LiveEvents/
├── android/                 # Android native code
├── ios/                     # iOS native code
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── common/         # Common components (Button, Input, etc.)
│   │   │   ├── __tests__/  # Component tests
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── LoadingSpinner.tsx
│   │   │   ├── ErrorMessage.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── NetworkStatusBanner.tsx
│   │   │   ├── ThemeToggle.tsx
│   │   │   └── index.ts
│   │   └── event/          # Event-specific components
│   │       ├── __tests__/
│   │       ├── EventCard.tsx
│   │       ├── EventImage.tsx
│   │       └── index.ts
│   ├── config/             # Configuration files
│   │   └── api.ts          # API configuration
│   ├── helpers/            # Utility functions
│   │   ├── __tests__/
│   │   ├── constants.ts
│   │   ├── dateFormat.ts
│   │   └── validation.ts
│   ├── hooks/              # Custom React hooks
│   │   ├── __tests__/
│   │   ├── useDebounce.ts
│   │   ├── useFavorites.ts
│   │   └── useNetwork.ts
│   ├── navigation/         # Navigation configuration
│   │   ├── AppNavigator.tsx
│   │   ├── StackNavigator.tsx
│   │   ├── TabNavigator.tsx
│   │   └── index.ts
│   ├── screens/            # Screen components
│   │   ├── EventsListScreen.tsx
│   │   ├── EventDetailsScreen.tsx
│   │   ├── FavoritesScreen.tsx
│   │   ├── SettingsScreen.tsx
│   │   └── index.ts
│   ├── store/              # Redux store configuration
│   │   ├── api/            # RTK Query API
│   │   │   └── eventsApi.ts
│   │   ├── slices/         # Redux slices
│   │   │   ├── __tests__/
│   │   │   ├── favoritesSlice.ts
│   │   │   ├── settingsSlice.ts
│   │   │   └── networkSlice.ts
│   │   ├── routes.ts       # Route constants
│   │   ├── storage.ts      # Storage configuration
│   │   └── index.ts        # Store setup
│   ├── theme/              # Theme configuration
│   │   ├── colors.ts
│   │   ├── typography.ts
│   │   └── unistyles.ts
│   └── types/              # TypeScript type definitions
│       ├── api.ts
│       ├── event.ts
│       └── navigation.ts
├── __mocks__/              # Jest mocks
├── __tests__/              # Root-level tests
├── App.tsx                 # Root component
├── index.js                # Entry point
├── package.json
├── tsconfig.json
├── jest.config.js
├── babel.config.js
└── README.md
```

## 🏗️ Architectural Decisions

This section explains key architectural decisions made during development:

### State Management: Redux Toolkit

- **Decision**: Used Redux Toolkit instead of Context API or other state management solutions

- **Rationale**:
  - Provides predictable state management for complex app state
  - RTK Query simplifies API calls with built-in caching and refetching
  - Better developer experience with TypeScript support
  - Easier to debug with Redux DevTools
  - Persistence support via redux-persist for offline capabilities

### Styling: React Native Unistyles

- **Decision**: Used Unistyles instead of StyleSheet or styled-components

- **Rationale**:
  - Type-safe styling with TypeScript
  - Built-in theme support for light/dark mode
  - Better performance with runtime theme switching
  - Cleaner API compared to traditional StyleSheet

### Navigation: React Navigation v7

- **Decision**: Used React Navigation with native stack and bottom tabs

- **Rationale**:
  - Industry standard for React Native navigation
  - Native performance with native stack
  - Deep linking support
  - Type-safe navigation with TypeScript
  - Excellent documentation and community support

### API Integration: RTK Query

- **Decision**: Used RTK Query for API calls instead of axios/fetch directly

- **Rationale**:
  - Automatic caching and cache invalidation
  - Built-in loading and error states
  - Reduces boilerplate code
  - Seamless integration with Redux store
  - Pagination support with merge strategies

### Storage: React Native MMKV

- **Decision**: Used MMKV instead of AsyncStorage

- **Rationale**:
  - 30x faster than AsyncStorage
  - Synchronous API (no async/await needed)
  - Smaller bundle size
  - Better performance for frequent reads/writes (favorites, settings)

### Search Implementation: Debounced Auto-Search

- **Decision**: Implemented debounced search (500ms) with automatic triggering

- **Rationale**:
  - Reduces API calls while user is typing
  - Better user experience (no need to press search button)
  - Saves bandwidth and improves performance
  - Clear button for quick reset

### Component Architecture: Functional Components with Hooks

- **Decision**: Used only functional components with React Hooks

- **Rationale**:
  - Modern React best practices
  - Better code reusability with custom hooks
  - Easier to test
  - Better performance with React.memo, useCallback, useMemo

### Testing Strategy: Jest + React Native Testing Library

- **Decision**: Used Jest with React Native Testing Library

- **Rationale**:
  - Industry standard testing setup
  - Focus on testing user behavior, not implementation
  - Good TypeScript support
  - Easy to mock Redux store and navigation

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: >= 20.0.0
- **Yarn**: Latest version (package manager)
- **React Native CLI**: For running the app
- **Xcode**: 14+ (for iOS development on macOS)
- **Android Studio**: Latest version with Android SDK (for Android development)
- **CocoaPods**: For iOS dependencies (installed via Bundler)

### iOS Additional Requirements

- macOS (for iOS development)
- Xcode Command Line Tools
- CocoaPods (managed via Bundler)

### Android Additional Requirements

- Java Development Kit (JDK) 17+
- Android SDK with API level 33+
- Android Emulator or physical device

## 🚀 Installation & Setup

### Quick Start

1. **Clone the repository**
2. **Install dependencies** with `yarn install`
3. **Configure API key** in `src/config/api.ts`
4. **Run the app** with `yarn ios` or `yarn android`

### Detailed Setup Instructions

#### 1. Clone the Repository

```bash
git clone <repository-url>
cd LiveEvents
```

#### 2. Install Dependencies

```bash
# Install JavaScript dependencies
yarn install
```

**Note**: This project uses **Yarn** as the package manager. Do not use `npm`.

#### 3. iOS Setup

```bash
# Navigate to iOS directory
cd ios

# Install CocoaPods dependencies
pod install

# Return to project root
cd ..

```

**Requirements:**

- macOS with Xcode 14+ installed
- CocoaPods installed (`sudo gem install cocoapods`)
- iOS Simulator or physical device

#### 4. Android Setup

No additional setup required for Android. The project uses Gradle for dependency management.

**Requirements:**

- Android Studio with Android SDK
- Java Development Kit (JDK) 17+
- Android Emulator or physical device with USB debugging enabled

#### 5. Configure API Key

**Important**: The app requires a Ticketmaster Discovery API key to function.

1. **Get your free API key**:

   - Visit [Ticketmaster Developer Portal](https://developer.ticketmaster.com/)
   - Sign up for a free account
   - Create a new app to get your API key

2. **Add API key to the project**:
   - Open `src/config/api.ts`
   - Replace the placeholder with your actual API key:

```typescript
export const API_KEY = 'YOUR_API_KEY_HERE';
```

**Alternative**: You can use environment variables with `react-native-config` if preferred for better security.

## 🏃 Running the App

### Start Metro Bundler

```bash
yarn start
```

Or with cache reset:

```bash
yarn android:start:reset
```

### Run on iOS

```bash
yarn ios
```

Or open `ios/LiveEvents.xcworkspace` in Xcode and run from there.

### Run on Android

```bash
yarn android
```

Or open the project in Android Studio and run from there.

### Build Commands

#### Android

```bash
# Debug build
yarn android:build:debug

# Release build
yarn android:build:release

# Clean build
yarn android:clean

# Clean and build debug
yarn android:clean:bundle:debug

# Clean and build release
yarn android:clean:bundle:release
```

## 🧪 Testing

### Run Tests

```bash
# Run all tests
yarn test

# Run tests in watch mode
yarn test:watch

# Generate coverage report
yarn test:coverage

# Run tests in CI mode
yarn test:ci
```

### Test Coverage

The project aims for **90%+ test coverage**. Current coverage includes:

- ✅ Component tests (Button, Input, EventCard)
- ✅ Hook tests (useDebounce, useFavorites)
- ✅ Redux slice tests (favoritesSlice, settingsSlice, networkSlice)
- ✅ Helper function tests (validation, dateFormat)
- ✅ API tests (eventsApi)

See `coverage/TEST_COVERAGE_GAP.md` for detailed coverage analysis and missing tests.

### Testing Patterns

- **Components**: Use `renderWithProviders` from test utilities
- **Hooks**: Use `renderHook` from React Testing Library
- **Redux**: Use `createMockStore` utility
- **Navigation**: Mock navigation props using `mockNavigation`

## 🏗 Architecture

### App State Management

The app uses **Redux Toolkit** with the following structure:

#### Redux Slices

1. **favoritesSlice**: Manages favorite events

   - Actions: `addFavorite`, `removeFavorite`, `toggleFavorite`
   - Persisted to MMKV storage

2. **settingsSlice**: Manages app settings

   - Actions: `setThemeMode`, `toggleTheme`
   - Theme modes: `'light'`, `'dark'`, `'system'`
   - Persisted to MMKV storage

3. **networkSlice**: Manages network connectivity state
   - Actions: `setNetworkState`, `updateNetworkState`
   - Tracks: `isConnected`, `type`, `isInternetReachable`

#### RTK Query API

- **eventsApi**: Handles all Ticketmaster API calls
  - `searchEvents`: Search events by keyword or city
  - **Custom base query with network check**: Integrates NetInfo to verify internet connectivity before making API requests, preventing unnecessary calls when offline
  - **Pagination merge strategy**: Appends new pages of results to existing cache, enabling seamless infinite scroll without losing previous data
  - **Response transformation**: Extracts venues from `_embedded` objects and handles empty or malformed API responses gracefully
  - **Error handling for network failures**: Custom error types for network errors vs API errors, with graceful degradation and user-friendly error messages
  - Automatic caching and refetching
  - Loading states (`isLoading`, `isFetching`) for UI feedback

### Navigation Structure

```text
AppNavigator
└── TabNavigator
    ├── Events Tab (StackNavigator)
    │   ├── EventsListScreen (with integrated search)
    │   └── EventDetailsScreen
    ├── Favorites Tab (FavoritesScreen)
    └── Settings Tab (SettingsScreen)
```

### Component Architecture

- **Functional Components**: All components use React Hooks
- **Type Safety**: Full TypeScript coverage
- **Performance**:
  - `React.memo` for pure components
  - `useCallback` for event handlers
  - `useMemo` for expensive computations
  - `FlatList` for efficient list rendering

### Styling System

- **Unistyles**: Type-safe styling with theme support
- **Theme Modes**: Light, dark, and system
- **Responsive**: Adapts to different screen sizes
- **Animations**: React Native Reanimated for smooth animations

## 📱 Screens

### 1. Events List Screen

- **Integrated search box at the top** - Search events directly from the Events screen
  - Search by keyword or city
  - **Automatic debounced search** - Automatically searches 500ms after user stops typing (reduces API calls, no button needed)
  - **Clear button (✕)** - Appears when there's text in the search box, allows quick clearing of search query
  - Real-time input validation
  - Search happens automatically as you type
- **Scrollable FlatList** implementation for efficient rendering
- Displays basic event information:
  - Event name
  - Date and time
  - Event image
  - Venue name
  - Category (genre/segment)
- **Loading indicator** - Shows loading spinner when first searching for events
- **Pagination with "load more on scroll"** - Automatically loads more events when scrolling to the bottom
- **Pull-to-refresh** functionality
- **Empty state handling** when no events are found
- **Error state with retry** functionality for failed requests

### 2. Event Details Screen

- **Full event information** including:
  - Event name and description
  - Date and time
  - Venue details with address
  - Category/classification
- **Event images gallery** with optimized image loading
- **Map location** using `react-native-maps` MapView component with Marker showing venue location (tappable to open in native Maps app)
- **Event description** text display
- **Link to buy tickets** - "Buy Tickets" button opens external Ticketmaster URL via React Native Linking API
- **Favorite toggle** with smooth animations
- Share functionality (if implemented)

### 3. Favorites Screen

- **List of saved favorite events** - Displays all favorited events in a scrollable list
- **Remove favorites** - Tap the heart icon on event cards to remove from favorites
- **Empty state** - User-friendly message when no favorites are saved
- **Navigation to event details** - Tap any favorite event to view full details
- **Theme support** - Fully responsive to light/dark mode changes with real-time updates

### 4. Settings Screen

- Theme selection (Light/Dark/System)
- App information
- About section
- Clear cache option (if implemented)

## 🎨 Theming

The app supports three theme modes:

1. **Light Mode**: Light background with dark text
2. **Dark Mode**: Dark background with light text
3. **System Mode**: Follows device system preference

Theme is managed through:

- Redux `settingsSlice` for state
- Unistyles for styling
- MMKV for persistence
- Automatic StatusBar styling

## 🔧 Development Guidelines

### Code Standards

- **Language**: TypeScript only (`.ts`, `.tsx`)
- **Components**: Functional components with Hooks
- **State**: Redux Toolkit for global state
- **Styling**: Unistyles for all styles
- **Navigation**: React Navigation v7
- **Package Manager**: Yarn only (no npm)

### Best Practices

1. **Performance**

   - Use `useCallback` for callbacks passed to children
   - Use `useMemo` for expensive computations
   - Use `React.memo` for pure components
   - Prefer `FlatList` over `ScrollView` for lists

2. **Type Safety**

   - No `any` types allowed
   - Define proper TypeScript interfaces
   - Use typed Redux hooks (`useAppSelector`, `useAppDispatch`)

3. **Error Handling**

   - Always handle API errors gracefully
   - Show user-friendly error messages
   - Provide retry mechanisms

4. **Accessibility**

   - Use `accessible` and `accessibilityLabel` props
   - Ensure proper contrast ratios
   - Test with screen readers

5. **Testing**
   - Write tests for all new features
   - Maintain 90%+ coverage
   - Test user interactions, not implementation details

### Linting & Formatting

```bash
# Run ESLint
yarn lint

# Format code (if Prettier is configured)
# Format on save is recommended via editor config
```

## 🐛 Troubleshooting

### Common Issues

#### Metro Bundler Issues

```bash
# Clear Metro cache
yarn android:start:reset

# Or manually
yarn start --reset-cache
```

#### iOS Build Issues

```bash
cd ios
bundle exec pod install
cd ..
# Clean build folder in Xcode: Product > Clean Build Folder
```

#### Android Build Issues

```bash
# Clean Android build
yarn android:clean

# Clear Gradle cache
cd android
./gradlew clean
cd ..
```

#### Network/API Issues

- Verify API key is correctly set in `src/config/api.ts`
- Check network connectivity
- Verify Ticketmaster API status

#### TypeScript Errors

```bash
# Check TypeScript compilation
npx tsc --noEmit
```

### Debugging

- **React Native Debugger**: Use for Redux state inspection
- **Flipper**: Integrated debugging (if enabled)
- **React DevTools**: Component tree inspection
- **Console Logs**: Use `console.log` in development (remove in production)

## 📦 Dependencies

### Production Dependencies

See `package.json` for complete list. Key dependencies:

- React Native 0.81.5
- Redux Toolkit 2.11.0
- React Navigation 7.x
- React Native Reanimated 4.1.5
- React Native Unistyles 3.0.19
- React Native MMKV 4.0.1

### Development Dependencies

- Jest 29.6.3
- React Native Testing Library 13.3.3
- TypeScript 5.8.3
- ESLint
- Prettier

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Contribution Guidelines

- Follow the code standards outlined above
- Write tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting PR

## 📄 License

This project was developed as an assignment for **LYXA Company**. All rights reserved.

## 🙏 Acknowledgments

- [Ticketmaster Discovery API](https://developer.ticketmaster.com/) for event data
- React Native community for excellent tools and libraries
- All contributors to the open-source libraries used in this project

## 👤 Author

### Ali El-Helbawi

- 📧 Email: [ali.elhelbawi.dev@gmail.com](mailto:ali.elhelbawi.dev@gmail.com)
- 📱 Phone: [+96179106609](tel:+96179106609)

## 📞 Support

For issues, questions, or contributions, please open an issue on the repository or contact the author.

---

Built with ❤️ using React Native
