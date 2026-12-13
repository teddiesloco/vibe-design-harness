# Cross-Platform Stacks Craft Guide (Flutter, React Native, Expo, Ionic)

Cross-platform codebases succeed when they respect each host OS's physical expectations instead of shipping a lowest-common-denominator website inside a WebView.

## 1. React Native & Expo
- Replace `<ScrollView>{items.map(...)}</ScrollView>` with `FlatList` / `SectionList` / `FlashList` [`unvirtualized-list`].
- Keep `allowFontScaling` enabled (never hardcode `allowFontScaling={false}`) [`fixed-text-size`].
- Wrap screens in `SafeAreaProvider` + `SafeAreaView` and use `KeyboardAvoidingView` on forms [`safe-area-off`, `keyboard-cover-risk`].
- Keep `gestureEnabled: true` on stack navigators [`back-gesture-broken`].
- Route colors through semantic theme tokens instead of hardcoded template-literal hexes (`#${...}` / `` `#fff` ``) [`rn-template-literal-color`].

## 2. Flutter (Dart)
- Replace `SingleChildScrollView(child: Column(children: items.map(...)))` with `ListView.builder` / `SliverList` [`unvirtualized-list`].
- Never lock `textScaleFactor: 1.0` or `TextScaler.noScaling` [`fixed-text-size`].
- Keep `Scaffold(resizeToAvoidBottomInset: true)` and wrap primary screens in `SafeArea` [`keyboard-cover-risk`, `safe-area-off`].
- Replace untouched starter `ColorScheme.fromSeed(seedColor: Colors.deepPurple)` with the real brand seed [`template-theme`].
- Avoid `Curves.bounceOut` / `Curves.elasticOut` in favor of `Curves.easeOutCubic` [`bounce-easing`].

## 3. Ionic / Capacitor / Web-Wrapped Apps
- Enforce native viewport ergonomics (`min-h-dvh`, `env(safe-area-inset-*)`, >= 44px touch targets, bottom tabs instead of marketing navbars/footers).
- Eliminate hover-dependent controls (`hover-only-touch`) so every action is directly tappable.
