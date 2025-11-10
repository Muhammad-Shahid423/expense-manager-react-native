# 💰 Expense Manager

A modern, professional React Native expense tracking application built with TypeScript, featuring clean architecture, beautiful gradients, and comprehensive expense management capabilities.

![React Native](https://img.shields.io/badge/React_Native-0.82.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## � Screenshots

<div align="center">
  <img src="./screenshots/expenses-list.png" alt="Expenses List" width="250"/>
  <img src="./screenshots/statistics.png" alt="Statistics Dashboard" width="250"/>
  <img src="./screenshots/add-expense.png" alt="Add Expense" width="250"/>
</div>

<div align="center">
  <img src="./screenshots/category-filter.png" alt="Category Filter" width="250"/>
  <img src="./screenshots/date-picker.png" alt="Date Picker" width="250"/>
  <img src="./screenshots/edit-expense.png" alt="Edit Expense" width="250"/>
</div>

> 📝 **Note**: To add screenshots, create a `screenshots` folder in the project root and add your app screenshots there.

## �📱 Features

### Core Functionality
- ✅ **Full CRUD Operations** - Create, Read, Update, Delete expenses
- 💾 **Local Persistence** - AsyncStorage for offline data storage
- 📊 **Statistics Dashboard** - Visual spending breakdown by category
- 🏷️ **Category Filtering** - Filter expenses by 9 different categories
- 📅 **Date Picker** - Calendar integration for easy date selection
- 💵 **Real-time Calculations** - Total expenses, transaction count, and daily averages

### Categories
- 🍔 Food
- 🚗 Transport
- 🛍️ Shopping
- 🎬 Entertainment
- 🏥 Healthcare
- 📄 Bills
- 📚 Education
- ✈️ Travel
- 💰 Other

### Design Features
- 🎨 **Modern Gradient UI** - Professional purple-indigo color scheme
- 🌟 **Glassmorphism Effects** - Translucent card designs
- 📐 **Clean Architecture** - Separation of concerns (Data/Domain/Presentation)
- 🎯 **Widget-Based Components** - Modular, reusable UI components
- 🔄 **State Management** - Context API with custom hooks
- 🎭 **Professional Polish** - Shadows, animations, and micro-interactions

## 🏗️ Architecture

### Clean Architecture Layers

```
src/
├── data/
│   └── repositories/
│       └── ExpenseRepository.ts      # Data access layer
├── domain/
│   └── usecases/
│       └── ExpenseUseCases.ts        # Business logic
├── presentation/
│   ├── context/
│   │   └── ExpenseContext.tsx        # Global state management
│   └── hooks/
│       ├── useExpenseForm.ts         # Form state hook
│       └── useExpenseStats.ts        # Statistics hook
├── components/
│   ├── ExpenseManager.tsx            # Main component (160 lines)
│   ├── ExpenseFormModal.tsx          # Form modal (220 lines)
│   └── widgets/                      # Reusable components
│       ├── Header.tsx
│       ├── TabBar.tsx
│       ├── TotalCard.tsx
│       ├── CategoryFilter.tsx
│       ├── ExpenseItem.tsx
│       ├── EmptyState.tsx
│       ├── FloatingActionButton.tsx
│       ├── SummaryCard.tsx
│       └── CategoryStatItem.tsx
├── types/
│   └── expense.ts                    # TypeScript interfaces
├── utils/
│   └── storage.ts                    # AsyncStorage wrapper
├── constants/
│   └── categories.ts                 # Category configuration
└── theme/
    └── index.ts                      # Design system tokens
```

### Design System

The app uses a centralized design system with:
- **Colors**: Primary gradients, neutral grays, category colors
- **Typography**: Font sizes (xs to 6xl), weights (400-800)
- **Spacing**: 4px grid system (xs to 5xl)
- **Shadows**: 5 elevation levels + colored shadows
- **Border Radius**: Consistent rounding (sm to full)

## 🚀 Getting Started

## 🚀 Getting Started

### Prerequisites

- Node.js >= 20
- npm or Yarn
- React Native development environment ([Setup Guide](https://reactnative.dev/docs/set-up-your-environment))
- For iOS: Xcode, CocoaPods
- For Android: Android Studio, JDK

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd yt_tutorial
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install iOS dependencies** (iOS only)
   ```bash
   cd ios
   pod install
   cd ..
   ```

### Running the App

#### iOS
```bash
npm run ios
# or
yarn ios
```

#### Android
```bash
npm run android
# or
yarn android
```

### Development Server

Start the Metro bundler:
```bash
npm start
# or
yarn start
```

## 📦 Dependencies

### Core Dependencies
- **react-native**: 0.82.1
- **react**: 18.3.1
- **typescript**: 5.8.3

### UI & Styling
- **react-native-linear-gradient**: 2.8.3 - Gradient backgrounds
- **react-native-safe-area-context**: Latest - Safe area handling

### Storage
- **@react-native-async-storage/async-storage**: 2.2.0 - Local persistence

### Date & Time
- **@react-native-community/datetimepicker**: 8.5.0 - Date picker

### Navigation & Gestures
- **react-native-gesture-handler**: Latest - Touch interactions
- **react-native-screens**: Latest - Native navigation primitives

## 🎨 Key Features Explained

### 1. Clean Architecture
The app follows clean architecture principles:
- **Separation of Concerns**: Data, Domain, and Presentation layers
- **Dependency Rule**: Inner layers don't depend on outer layers
- **Testability**: Each layer can be tested independently
- **Maintainability**: Changes in one layer don't affect others

### 2. Widget-Based Architecture
Inspired by Flutter, components are split into small, focused widgets:
- Each widget has a single responsibility
- Widgets are highly reusable
- Easy to test and maintain
- Average widget size: 25-90 lines

### 3. State Management
- **Context API**: Global expense state
- **Custom Hooks**: Encapsulated logic (useExpenseForm, useExpenseStats)
- **Local State**: Component-specific state with useState

### 4. Design System
Centralized theme configuration ensures consistency:
```typescript
import { colors, typography, spacing, borderRadius, shadows } from '../theme';

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.primary,
    padding: spacing.base,
    borderRadius: borderRadius.base,
    ...shadows.md,
  },
});
```

## 📊 Project Statistics

- **Main Component**: 160 lines (reduced from 828 lines - 81% reduction)
- **Reusable Widgets**: 9 components
- **Total Components**: 11 files
- **Architecture**: Clean Architecture (3 layers)
- **Code Organization**: High cohesion, low coupling

## 🎯 Usage

### Adding an Expense
1. Tap the **+** button (FAB)
2. Enter amount, select category
3. Add description and date
4. Tap **"+ Add Expense"**

### Editing an Expense
1. Tap on any expense item
2. Modify details
3. Tap **"✓ Update Expense"**

### Deleting an Expense
1. Long press on any expense item
2. Confirm deletion

### Filtering by Category
1. Tap on category chips below Total Card
2. View filtered expenses
3. Tap "✨ All" to see all expenses

### Viewing Statistics
1. Tap **"Statistics"** tab
2. View summary card with totals
3. See spending breakdown by category
4. Progress bars show category percentages

## 🎨 Color Palette

### Primary Colors
- **Purple**: `#8B5CF6` (Main brand color)
- **Indigo**: `#6366F1` (Gradient complement)

### Category Colors
- **Food**: `#EF4444` (Red)
- **Transport**: `#06B6D4` (Cyan)
- **Shopping**: `#EC4899` (Pink)
- **Entertainment**: `#8B5CF6` (Purple)
- **Healthcare**: `#10B981` (Green)
- **Bills**: `#F59E0B` (Amber)
- **Education**: `#3B82F6` (Blue)
- **Travel**: `#14B8A6` (Teal)
- **Other**: `#6B7280` (Gray)

## 🛠️ Development

### Code Structure Best Practices
- **TypeScript**: Full type safety
- **Functional Components**: React hooks
- **Single Responsibility**: Each file has one purpose
- **Prop Interfaces**: Well-defined component contracts
- **Consistent Naming**: Clear, descriptive names

### Adding New Features

1. **New Category**: Update `src/constants/categories.ts`
2. **New Widget**: Create in `src/components/widgets/`
3. **New Hook**: Add to `src/presentation/hooks/`
4. **Theme Change**: Modify `src/theme/index.ts`

### Testing
```bash
npm test
# or
yarn test
```

##  Future Enhancements

### Potential Features
- [ ] Dark mode support
- [ ] Export to CSV/PDF
- [ ] Budget limits and warnings
- [ ] Recurring expenses
- [ ] Multi-currency support
- [ ] Charts and graphs (pie, line, bar)
- [ ] Search and advanced filtering
- [ ] Tags and notes
- [ ] Cloud sync
- [ ] Biometric authentication

### Technical Improvements
- [ ] Unit tests for all components
- [ ] Integration tests
- [ ] E2E tests with Detox
- [ ] Performance optimization
- [ ] Accessibility improvements
- [ ] Animation library (Reanimated)
- [ ] Storybook for component documentation

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing issues for solutions
- Review the code documentation

## 🙏 Acknowledgments

- React Native team for the amazing framework
- Community packages that make development easier
- Clean Architecture principles by Robert C. Martin
- Material Design and iOS Human Interface Guidelines for design inspiration

---

**Built with ❤️ using React Native and TypeScript**

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
