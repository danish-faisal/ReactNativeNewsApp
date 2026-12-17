# News App (React Native + Expo)

A news reader for Android and iOS, built with React Native and Expo. It shows top headlines by category in a swipeable card carousel, filters by news source, searches the loaded headlines and switches between dark and light themes.

## Features
- **Two tabs** (react-native-tab-view): *Discover* and *News*, with a top bar for switching theme and reloading.
- **Discover tab:** a horizontal carousel of seven categories (general, business, entertainment, health, science, sports and technology), a list of sources (BBC News, CNN, Fox News and Google News) and a search box that filters the loaded headlines by title.
- **News tab:** a vertical card carousel of articles (react-native-snap-carousel) with image, title, description and a link to the full story.
- **Dark and light themes** applied across the screens.
- **Shared state** with the React Context API (`API/Context.js`): current category, source, article index and theme.
- **EAS Build profiles** (`eas.json`) for a development client, an internal-distribution Android APK and a release build.

## Tech stack
React Native 0.69 · Expo SDK 46 · React 18 · Context API · axios · react-native-tab-view and react-native-pager-view · react-native-snap-carousel · patch-package

## Data source
Headlines come from the free, key-less dataset of the open-source [SauravKanchan/NewsAPI](https://github.com/SauravKanchan/NewsAPI) project, which publishes JSON snapshots from newsapi.org. The data is a fixed snapshot (articles from April and May 2022), not a live feed. The app requests:
- `top-headlines/category/<category>/in.json` for a category (Indian headlines)
- `everything/<source>.json` for a source

## Running it
Requires Node.js and the Expo tooling for SDK 46. Expo SDK 46 is old: current Expo Go apps no longer support it, so use an Android emulator, an iOS simulator or a development build.
```bash
npm install          # also applies the patch in patches/ (see below)
npx expo start
```
Builds are configured for EAS: `eas build --profile preview --platform android` produces an installable APK.

## Engineering notes
- **Dependency breakage fix:** React Native 0.69 removed `ViewPropTypes` and related prop types that react-native-snap-carousel still imports. I fixed it with a committed patch-package patch (`patches/react-native+0.69.5.patch`) that re-exports them from `deprecated-react-native-prop-types`, the standard community workaround.
- **Status:** a learning project built in September 2022, before React Native became part of my day job. It has not been published to an app store, has no automated tests, and the search only matches titles case-sensitively.

## Changes in December 2026
The original data address (`saurav.tech/NewsAPI`) stopped serving data, so the app now reads the same dataset from GitHub. Two small bugs were also fixed:
- selecting a source requested the current category instead of the source;
- a failed headline request was not caught.

The new data URLs were tested against the live dataset for every category and source the app uses. The app itself was not re-run on a device in 2026. These changes were made by an AI coding agent (Claude Code) working under my direction.
