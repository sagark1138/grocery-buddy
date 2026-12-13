This is Vegi, an Expo/React Native mobile application.
Prioritize mobile-first patterns, performance, and iOS/Android compatibility.

## Product and existing code

- Treat `docs/requirements.md` as the product requirements and release scope, not as proof that a feature is implemented. Keep personal-release and later-release work distinct.
- This project began from an offline-first template with substantial base code. Before each new feature, inspect the relevant routes, components, stores, sync behavior, and existing OpenSpec specs. Identify what can be reused, what must change, and what the requirements still leave open. Do not assume template behavior satisfies a Vegi requirement.
- Supabase is already configured, with migrations in `supabase/migrations/` and generated types in `src/core/supabase/database.types.ts`. Review the existing schema, policies, and types before proposing backend changes. Add migrations for schema changes and regenerate types from the linked project when needed; do not recreate the backend.

## OpenSpec workflow

Use OpenSpec for spec-driven development.
For each planned feature or behavior change, compare the current implementation
with `docs/requirements.md` and `openspec/specs/`, then create a proposal in
`openspec/changes/`. Review its requirements, design, and tasks before applying
it. Validate with `openspec validate --all` and archive completed changes so
`openspec/specs/` reflects shipped behavior. Keep project-wide context in
`openspec/config.yaml`.

<!-- CODEGRAPH_START -->
## CodeGraph

In repositories indexed by CodeGraph (a `.codegraph/` directory exists at the repo root), reach for it BEFORE grep/find or reading files when you need to understand or locate code:

- **MCP tool** (when available): `codegraph_explore` answers most code questions in one call — the relevant symbols' verbatim source plus the call paths between them, including dynamic-dispatch hops grep can't follow. Name a file or symbol in the query to read its current line-numbered source. If it's listed but deferred, load it by name via tool search.
- **Shell** (always works): `codegraph explore "<symbol names or question>"` prints the same output.

If there is no `.codegraph/` directory, skip CodeGraph entirely — indexing is the user's decision.
<!-- CODEGRAPH_END -->

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Use the Expo plugin's documentation tools and relevant Expo skills. Fetch the matching versioned docs at `https://docs.expo.dev/versions/v<major>.0.0/` and the specific API pages needed.
3. Consult https://docs.expo.dev/llms.txt for its documentation index and corrections to common LLM misconceptions. Do not implement from memory when current documentation is available.

For Apple behavior, use the Sosumi MCP tools or skill to check current Apple
guidance. For Android behavior, use the Google Developer MCP tools and relevant
guidance. Recheck both platforms when a feature affects native UI or system
behavior.

## Native experience

- Follow the system's platform conventions. Build native interactive controls with `@expo/ui` only: start with its universal components, then use `@expo/ui/swift-ui` or `@expo/ui/jetpack-compose` where platform-specific behavior is needed. Keep platform-specific imports isolated to their platform, and use `Host` as required by `@expo/ui`. React Native layout and virtualized lists remain appropriate where they are not native controls.
- Add haptic feedback where it helps confirm a meaningful action or state change. Check the current Expo haptics guidance, respect system settings, and avoid repetitive or decorative haptics.
- Design for screen readers, accessible labels and roles, dynamic text, contrast, touch targets, reduced motion, and other relevant accessibility settings. Provide an equivalent static or non-haptic path when motion or feedback is unavailable.
- Respect system power modes and battery constraints. Reduce or pause nonessential animation, sensor sampling, background work, and polling when the platform indicates low-power conditions or the app is inactive; keep essential user actions available.

## Commands

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
