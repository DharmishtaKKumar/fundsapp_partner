# Using fundsapp-mobile Components in funds-app-partner

This doc describes how to reuse **fundsapp-mobile** UI components in the separate React Native project **funds-app-partner**.

## Component layout in fundsapp-mobile

All shared UI lives under `App/Src/Components/`:

| Folder          | Contents                                                                         |
| --------------- | -------------------------------------------------------------------------------- |
| `Buttons`       | PrimaryButton, SwipeButtonPrimary, GradientSwitch                                |
| `Cards`         | FundCard, PortfolioInvested, SwpCard, DashboardCard                              |
| `Carousels`     | KycBannerCarousel, GoalInvestmentsCarousel                                       |
| `Charts`        | progress-bar, line-chart, circle-chart, bar-chart, area-chart                    |
| `Form-Elements` | radio-button, file-selector, drop-down                                           |
| `Modals`        | Multiple modals (otp-modal, fund-detail, image-selector, etc.)                   |
| `Other`         | slider, create-mandate                                                           |
| `StatusBar`     | status-bar                                                                       |
| `Tabs`          | tab, header-tab                                                                  |
| `TextInputs`    | text-input, slider-text-input, search-input, phone-input, otp-input, date-picker |

Components depend on:

- **Theme** – `App/Theme` (Styles, COLORS, CONSTANTS)
- **Helper** – `App/Helper` (converter, responsive, type-models, countries-list, etc.)
- **Assets** – `App/Assets` (Images, icon)

Those paths are resolved inside fundsapp-mobile, so when you depend on this repo, Theme/Helper/Assets come from here too.

---

## Option 1: Local dependency (recommended for two separate apps)

Use **fundsapp-mobile** as a local package from **funds-app-partner**.

### 1. Folder structure

Keep both projects as siblings, e.g.:

```
evo/
  fundsapp-mobile/      # this repo
  funds-app-partner/     # your new React Native app
```

### 2. Install fundsapp-mobile in funds-app-partner

From **funds-app-partner** root:

```bash
npm install ../fundsapp-mobile
# or
yarn add file:../fundsapp-mobile
```

This adds a dependency on the local folder (symlink or copy depending on the package manager).

### 3. Use the same React / React Native versions

To avoid duplicate React or native module issues, align versions in **funds-app-partner** with **fundsapp-mobile**:

- **fundsapp-mobile** uses: `react@19.1.0`, `react-native@0.80.0`
- Use the same major (and ideally same minor) in funds-app-partner, or at least compatible versions.

### 4. Import components in funds-app-partner

Example:

```tsx
// Buttons
import {
  PrimaryButton,
  SwipeButtonPrimary,
  GradientSwitch,
} from 'fundsapp-mobile/App/Src/Components/Buttons';

// Cards
import { FundCard, DashboardCard } from 'fundsapp-mobile/App/Src/Components/Cards';

// Carousels
import {
  KycBannerCarousel,
  GoalInvestmentsCarousel,
} from 'fundsapp-mobile/App/Src/Components/Carousels';

// Theme (if you need shared styles/constants)
import { Styles, COLORS, CONSTANTS } from 'fundsapp-mobile/App/Theme';
```

Theme, Helper, and Assets are used by the components via relative imports inside fundsapp-mobile, so they resolve automatically when bundling from the dependency.

### 5. Metro (React Native bundler)

Metro should resolve `node_modules/fundsapp-mobile` like any other package. If you hit “module not found” or changes in fundsapp-mobile not picked up:

- In **funds-app-partner** `metro.config.js`, add the path to fundsapp-mobile so it’s watched and transpiled, e.g.:

```js
const path = require('path');

module.exports = {
  watchFolders: [path.resolve(__dirname, '../fundsapp-mobile')],
  resolver: {
    nodeModulesPaths: [path.resolve(__dirname, 'node_modules')],
    extraNodeModules: {
      'fundsapp-mobile': path.resolve(__dirname, '../fundsapp-mobile'),
    },
  },
};
```

Adjust `../fundsapp-mobile` if your folder layout is different.

---

## Option 2: Shared npm package (for teams / many apps)

If you prefer a versioned, published package:

1. Create a new repo (e.g. `fundsapp-ui` or `@your-org/fundsapp-components`).
2. Copy (or move) from fundsapp-mobile:
   - `App/Src/Components`
   - `App/Theme`
   - `App/Helper` (only what components need)
   - `App/Assets` (only what components need)
3. Add a `package.json` with correct `main`/`exports` and publish (private or public).
4. In both **fundsapp-mobile** and **funds-app-partner**, install that package and replace local imports with imports from the package.

This avoids file path dependencies and makes versioning and upgrades explicit.

---

## Summary

- **funds-app-partner** = new React Native app; **fundsapp-mobile** = existing app; both stay separate.
- To use components from fundsapp-mobile in funds-app-partner: add a local dependency (`file:../fundsapp-mobile`), align React/RN versions, then import from `fundsapp-mobile/App/Src/Components/...` and optionally `fundsapp-mobile/App/Theme`.
- For a cleaner long-term setup, extract shared code into a dedicated package (Option 2) and consume it from both apps.
