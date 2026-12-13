# Expo Offline-First Template

Offline-first Expo app template with Supabase sync, auth, theming and i18n. Reads and writes hit local storage first and sync in the background.

![Expo SDK 58](https://img.shields.io/badge/Expo%20SDK-58-000020?logo=expo)
![React Native 0.88](https://img.shields.io/badge/React%20Native-0.88-61dafb?logo=react)
![License MIT](https://img.shields.io/badge/license-MIT-green)

<!-- Add a screenshot or GIF here -->

## Features

- Offline-first: every write lands in AsyncStorage before it reaches the network
- Optimistic UI and a pending-changes queue that flushes on reconnect
- Last-write-wins sync using server-set `updated_at`
- Realtime updates via Supabase, with broadcast for permanent deletes
- Email auth (sign up, login, forgot/reset/change password, delete account)
- Guest mode with automatic guest-to-account migration on login
- Theming: 5 themes with light/dark mode
- i18n: typed `useTranslation`, English out of the box
- Zod-validated environment variables that fail fast
- Encrypted data export and import, gated by Face ID / Touch ID
- Offline banner (HUD) and a Saving / Saved / Offline sync indicator
- Network-aware controls: actions that need a connection are disabled with an explanation, and errors show generic messages instead of backend text
- Privacy mask that hides app content in the OS app switcher
- Diagnostics screen (sync health, pending changes, storage footprint)
- Version, privacy policy and open-source licenses bundled in the app, readable offline
- Typed routes and a feature-based structure

## Tech stack

| Package                                              | Purpose                                 | Docs                                                                    |
| ---------------------------------------------------- | --------------------------------------- | ----------------------------------------------------------------------- |
| Expo 58                                              | App platform and prebuild (CNG)         | [docs.expo.dev](https://docs.expo.dev)                                  |
| expo-router 58                                       | File-based navigation                   | [docs](https://docs.expo.dev/router/introduction/)                      |
| React Native 0.88 / React 19.3                      | UI runtime                              | [reactnative.dev](https://reactnative.dev)                              |
| @legendapp/state v3                                  | Observable state, persistence, sync     | [legendapp.com](https://legendapp.com/open-source/state/v3/)            |
| `syncedSupabase`                                     | Legend-State plugin for Supabase tables | [docs](https://legendapp.com/open-source/state/v3/sync/supabase/)       |
| @supabase/supabase-js                                | Auth, database, realtime                | [supabase.com/docs](https://supabase.com/docs)                          |
| AsyncStorage                                         | Local store for synced data             | [docs](https://react-native-async-storage.github.io/async-storage/)     |
| expo-secure-store                                    | Auth session storage                    | [docs](https://docs.expo.dev/versions/latest/sdk/securestore/)          |
| Unistyles v3                                         | Themed styling                          | [unistyl.es](https://unistyl.es)                                        |
| i18next / react-i18next                              | Localization                            | [i18next.com](https://www.i18next.com)                                  |
| zod                                                  | Env and import-file validation          | [zod.dev](https://zod.dev)                                              |
| @expo/ui                                             | Native SwiftUI components               | [docs](https://docs.expo.dev/versions/latest/sdk/ui/)                   |
| @noble/ciphers, @noble/hashes                        | AES-256-GCM and scrypt for exports      | [paulmillr.com/noble](https://paulmillr.com/noble/)                     |
| expo-local-authentication                            | Face ID / Touch ID gate                 | [docs](https://docs.expo.dev/versions/latest/sdk/local-authentication/) |
| expo-file-system, expo-sharing, expo-document-picker | Write, share and pick export files      | [docs](https://docs.expo.dev/versions/latest/sdk/filesystem/)           |
| @react-native-community/netinfo                      | Connectivity and reachability           | [docs](https://github.com/react-native-netinfo/react-native-netinfo)    |
| expo-screen-capture                                  | App switcher privacy mask               | [docs](https://docs.expo.dev/versions/latest/sdk/screen-capture/)       |
| expo-symbols, expo-constants                         | SF Symbols and app version metadata     | [docs](https://docs.expo.dev/versions/latest/sdk/symbols/)              |

## Quick start

```sh
npx create-expo-app MyApp --template https://github.com/<you>/expo-template-offline-first
cd MyApp
npm run setup -- <supabase-project-id>
```

Then add your publishable key to `.env` and run `npx expo run:ios` (or `npx expo run:android`).

`npm run setup` runs these steps in order and stops at the first failure:

1. Creates `.env` from `env.example` (never overwrites an existing `.env`) and fills in `EXPO_PUBLIC_SUPABASE_URL` for the project id
2. `npx expo install`
3. `npx expo prebuild --no-install`
4. `supabase link --project-ref <project-id>` (asks for the database password)
5. `supabase db push`, so the schema exists before types are generated (skip with `--skip-push`)
6. `npm run gen:types`

The project id is in **Project Settings > General** in the Supabase dashboard. Prefer to do it by hand? Run each step above yourself.

## Prerequisites

- Node.js (current LTS) and npm
- Xcode (iOS) and/or Android Studio (Android)
- A Supabase account and the [Supabase CLI](https://supabase.com/docs/guides/cli)
- iOS deployment target is 18.0 (set in `app.json`); the UI uses native SwiftUI components via `@expo/ui`, so iOS is the primary target

## Supabase setup

`npm run setup` covers linking and pushing migrations (steps 3 and 4); the rest is done in the dashboard.

1. Create a project at [supabase.com](https://supabase.com).
2. In **Project Settings > API**, copy the project URL and the publishable key into `.env`.
3. Link the CLI: `supabase link --project-ref <your-project-ref>`.
4. Apply the migrations: `npm run db:push`.
5. Confirm Realtime is enabled for `items` in **Database > Replication** (the migration adds it to the `supabase_realtime` publication).
6. Verify RLS: **Authentication > Policies** should show "Users can CRUD their own items" on `items`.
7. Under **Authentication > URL Configuration**, add the redirect URL for password reset: `<your-scheme>://reset-password` (default scheme is `offlinefirst`, set in `app.json`).
8. Under **Authentication > Providers**, keep Email enabled. Disable "Confirm email" if you want sign-up to log in immediately.

Migrations live in `supabase/migrations`:

- `..._create_items.sql`: the generic `items` table, RLS, timestamp trigger, realtime
- `..._delete_user_function.sql`: `delete_user()` RPC used by "Delete Account"

## Environment configuration

| Variable                               | Description                     |
| -------------------------------------- | ------------------------------- |
| `EXPO_PUBLIC_SUPABASE_URL`             | Supabase project URL            |
| `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable (anon) key |

`npm run setup` creates `.env` and fills in the URL; the key is added by hand. `.env` is git-ignored.

Variables are validated with zod in `src/core/config/env.ts`. If one is missing or malformed, the app throws a descriptive error at startup instead of failing later inside the Supabase client. Metro only inlines `EXPO_PUBLIC_*` variables on literal `process.env.NAME` access, so new variables must be added to `env.ts` by name.

## Project structure

```
src/
  core/                    Infrastructure; never imports from features/
    config/                env.ts (zod), constants.ts, app-info.ts
    supabase/              client.ts, database.types.ts
    sync/                  sync-registry.ts, manual-sync.ts, queue.ts, auto-delete.ts,
                           offline-hud.ts, data-transfer.ts, data-transfer-io.ts
    store/                 network.store.ts, hud.store.ts
    storage/               storage-footprint.ts
    legal/                 privacy-policy.ts, licenses.ts, licenses.json (generated)
    theme/                 themes, theme-manager, hooks/
    i18n/                  config.ts, locales/en.ts, useLocaleSync.ts
    hooks/                 useSyncLoader.ts, useSyncStatus.ts, useSyncIndicator.ts,
                           useIsOnline.ts, usePrivacyMask.ts
    utils/                 delay.ts, input-validation.ts, crypto-envelope.ts,
                           biometric-gate.ts, passphrase-prompt.ts, offline-guard.ts,
                           user-error.ts, format-bytes.ts
  features/
    auth/                  store/auth.store.ts, hooks/useAuth.ts
    items/                 store/items.store.ts, hooks/useItems.ts, components/, types.ts
    settings/              hooks/useSettings.ts, hooks/usePassphrase.ts, screens/
    about/                 Diagnostics, About, privacy policy and license screens
  components/              Shared UI: PrimaryButton, NavigationLink, HudHost, SyncStatus
  app/                     expo-router shell
    _layout.tsx            Bootstrap
    (auth)/                login, signup, forgot-password
    (app)/(tabs)/          items (home) and settings tabs
    (app)/edit/[id].tsx    Create/edit sheet ("0" means new)
    (app)/passphrase.tsx   Passphrase sheet for export/import
    (app)/diagnostics.tsx  Sync health and storage footprint
    (app)/about.tsx        Version and legal links
    (app)/legal/           privacy policy and license screens
    reset-password.tsx
supabase/migrations/
scripts/                   setup.js, generate-licenses.js, reset-project.js
```

Layering rule: features depend on core, never the reverse. Core finds entity stores through the sync registry (`registerSyncTarget`) rather than importing them.

## Architecture

```mermaid
flowchart LR
  UI[UI write] --> Store[Legend-State observable]
  Store -->|optimistic| UI
  Store --> AS[(AsyncStorage)]
  Store --> Sync[syncedSupabase]
  Sync -->|push, or queue when offline| SB[(Supabase)]
  SB -->|realtime pull| Sync
  Net[NetInfo] -->|reconnect| Queue[offline queue]
  Queue -->|forceSync| Sync
```

- **Optimistic writes.** Components call `addItem`/`updateItem`/etc. The observable updates immediately; persistence and push happen in the background.
- **Last-write-wins.** The `update_updated_at_column` trigger sets `updated_at` on the server, so the server clock decides conflicts. New rows are sent with null timestamps so the plugin treats them as creates.
- **Guest vs. authenticated stores.** Signed out, data lives in a local-only store (`local-items`). Signed in, a per-user `syncedSupabase` store (`items-<userId>`) takes over, and any guest data is copied into it once.
- **Auth lifecycle.** An observer in `items.store.ts` watches `auth$.user`. On a real user change it tears down the previous realtime channel, creates a new synced store, migrates guest data, and recreates the store for a clean full fetch.
- **Soft delete.** Deleting sets `deleted: true`; the Recently Deleted screen lists those rows and items older than 30 days are purged automatically.
- **Bootstrap order** (`src/app/_layout.tsx`): `initI18n()`, `initializeAuth()`, `initializeNetworkMonitor()`, `initializeOfflineQueue()`, `initializeSyncTimestamp()`, `initializeOfflineHud()`, `initializeAutoDelete()`, plus the `usePrivacyMask()` hook. The items store is imported for its side effects before any screen renders.

## Add a new entity

Example: a `notes` entity. Copy `src/features/items` to `src/features/notes`, then:

1. **Type** (`features/notes/types.ts`): define `Note` with at least `id`, `user_id`, `created_at`, `updated_at`, `deleted`.
2. **Migration**: copy `supabase/migrations/..._create_items.sql`, rename `items` to `notes`, add your columns, then run `npm run db:push` and `npm run gen:types`.
3. **Store** (`features/notes/store/notes.store.ts`): rename the identifiers, change `collection: 'notes'` and the persist keys, and keep the `registerSyncTarget` call at the bottom:

   ```ts
   registerSyncTarget({
     table: 'notes',
     rowSchema: syncRowSchema.extend({ body: z.string().max(10_000) }),
     localPersistKey: 'local-notes',
     syncedPersistKey: (userId) => `notes-${userId}`,
     localStore$: localNotes$,
     getStore$: getNotes$,
     recreate: recreateSyncedStore,
     discardCache: discardSyncedCache,
     resetLocal: () => localNotes$.set({}),
     purgeExpired: purgeExpiredTrash,
     meta$: notesStoreMeta$,
   })
   ```

4. **Hook** (`features/notes/hooks/useNotes.ts`): rename `useItems`; it already spreads `useSyncStatus()`.
5. **Screens**: add routes under `src/app/(app)/` and components under `features/notes/components/`.
6. **Register**: add `import '@/features/notes/store/notes.store'` next to the items import in `src/app/_layout.tsx`.

Manual sync, the reconnect queue, auto-purge, "Clear All Data", "Delete Account" and data export/import pick the new entity up automatically through the registry. `rowSchema` is what validates the entity's rows when an export file is imported.

## Data export & import

Settings > Data lets users move their data in and out as a single file.

- **Encrypted always.** There is no plaintext export. The user picks a passphrase (at least 10 characters, entered twice); the app derives a key with scrypt and encrypts with AES-256-GCM using a fresh random salt and IV per export. The KDF parameters are bound to the ciphertext, so tampering with them or the data fails authentication.
- **Biometric gate.** Face ID / Touch ID (or the device passcode) is required before both export and import. A device with no screen lock at all is blocked. The gate protects the action, not the file; the passphrase protects the file.
- **No recovery.** The passphrase is never stored. A lost passphrase means a lost export.
- **What is exported.** Every registered entity's rows (including soft-deleted ones) from the active store, with `user_id` blanked. On import, rows are always assigned to the current account (or the guest store) and a duplicate-ID prompt offers skip, overwrite or cancel.
- **Untrusted input.** Imports must be a valid encrypted envelope; the decrypted content is then validated per entity with zod. Anything else shows an "invalid file" alert.
- **Cleanup.** The temporary export file is deleted when the share sheet closes, and the picked import file is deleted after reading.

Key derivation runs in JavaScript (`@noble/hashes`), so it takes a few seconds on a phone. The cost is stored in the file; adjust `DEFAULT_KDF` in `src/core/utils/crypto-envelope.ts` if you need it faster or stronger.

## Offline UX

- **Offline HUD.** When connectivity is lost, a small pill appears under the status bar (`HudHost`). Tap it or swipe up to dismiss; it stays dismissed until the next offline period. HUDs go through a single-slot queue (`src/core/store/hud.store.ts`), so two never overlap: call `showHud({ key, message, icon, priority })` to add one. The HUD waits for NetInfo's first reachability result, so it does not flash at launch.
- **Sync indicator.** `<SyncStatus />` shows Saving, Saved or Offline for the signed-in user's data (nothing for guests). It appears in the Items header and the Settings sync section.
- **Connection-aware controls.** Login, sign-up, password reset and change, logout, sign out of all devices, delete account and clear all data are disabled while offline, with a hint explaining why. The auth store also refuses these actions offline (`assertOnline`), so a failed logout can never wipe the local cache. Permanently deleting items in Recently Deleted is blocked offline for signed-in users, because remote deletes are not queued.
- **Generic errors.** Backend messages are never shown. `toUserMessage(error, fallback)` in `src/core/utils/user-error.ts` maps network failures to an offline message, a short allowlist of auth codes (wrong credentials, rate limit, weak or unchanged password, expired session or link) to friendly text, and everything else to the screen's generic fallback.

## Privacy

`usePrivacyMask` runs from the root layout. On iOS it blurs the app in the app switcher (`enableAppSwitcherProtectionAsync`). On Android it sets `FLAG_SECURE`, which blanks the recents preview but also blocks screenshots and screen recording app-wide. `expo-screen-capture` is a native module, so rebuild the dev build after adding it.

## Diagnostics and legal

- **Diagnostics** (Settings > Sync & Storage Diagnostics): last sync time, network type and reachability from NetInfo, the count and list of pending local changes, and a storage readout (local database, cache, device free space). Database size is the size of the data stored in AsyncStorage; cache size covers the app cache directory, including `expo-image`'s disk cache.
- **About** (Settings > About): app version and build number, read from `app.json` through `expo-constants`.
- **Privacy policy.** The text lives in `src/core/legal/privacy-policy.ts`. It is a template: replace the bracketed placeholders and get it reviewed before release.
- **Open-source licenses.** Run `npm run gen:licenses` to collect the licenses of all production dependencies into `src/core/legal/licenses.json`. Commit the result and regenerate it before each release. Everything is bundled in the app, so it is readable offline with no web view.

## Theming

- Themes live in `src/core/theme/themes/` and implement `ThemeDefinition` (`colors.light`, `colors.dark`, plus shared spacing, radius, border and typography tokens from `sharedTokens.ts`).
- Switch themes with `switchTheme(key)` from `theme-manager.ts`; the choice is persisted. The Settings > Themes screen is a working example.
- To add a theme: create `themes/<name>.ts`, export it from `themes/index.ts`, and register it in `app-themes.ts`.
- Read tokens in components with `useTheme()` or Unistyles' `StyleSheet.create((theme) => ...)`.

## i18n

- Strings live in `src/core/i18n/locales/en.ts`. `react-i18next.d.ts` types `t()` from that object, so missing keys fail type-checking.
- Add a language: create `locales/<code>.ts` typed as `Translation`, add it to `SUPPORTED_LANGUAGES` and `resources` in `config.ts`, and list it under `CFBundleLocalizations` (iOS `infoPlist`) and the `expo-build-properties` `android.supportedLocales` in `app.json`.
- RTL: add RTL codes (for example `'ar'`) to `RTL_LANGUAGES` in `config.ts`.

## reset-project

`npm run reset-project` removes the example `items` feature (store, hook, components, edit and deleted screens, and its migration) and replaces the home tab with a blank screen. You can move the removed files to `/example` or delete them. Auth, sync infrastructure, theming and i18n stay in place.

## Scripts

| Script                            | What it does                                                     |
| --------------------------------- | ---------------------------------------------------------------- |
| `npm start`                       | Start Metro                                                      |
| `npm run ios` / `npm run android` | Build and run a dev build                                        |
| `npm run prebuild`                | Regenerate native projects (`expo prebuild --clean`)             |
| `npm run lint`                    | ESLint via Expo                                                  |
| `npm run typecheck`               | `tsc --noEmit`                                                   |
| `npm run reset-project`           | Remove the example items feature                                 |
| `npm run setup -- <project-id>`   | Create `.env`, install, prebuild, link Supabase, push, gen types |
| `npm run gen:types`               | Regenerate `database.types.ts` from the linked Supabase project  |
| `npm run gen:licenses`            | Bundle production dependency licenses into the app               |
| `npm run db:push`                 | Apply migrations to the linked project                           |

## Spec-driven development

OpenSpec keeps change proposals and requirements in `openspec/`. Its project
context is in `openspec/config.yaml`, and the Codex and Claude workflows are
installed in `.codex/` and `.claude/`. Install the [OpenSpec CLI](https://openspec.dev/docs/installation)
on each development machine, then restart the coding assistant so it discovers
the workflows.

For a feature or behavior change, ask the assistant to propose it first. Review
the proposal, specs, design, and task list in `openspec/changes/<change-name>/`
before asking it to apply the change. After implementation, run
`openspec validate --all` and ask the assistant to archive the completed change;
the archived requirements become the source specs in `openspec/specs/`.
With the installed workflows, use `$openspec-propose`, `$openspec-apply-change`,
and `$openspec-archive-change` in Codex, or `/opsx:propose`, `/opsx:apply`, and
`/opsx:archive` in Claude Code.

## Deployment

- Build and submit with [EAS](https://docs.expo.dev/build/introduction/): `npx eas build`.
- `ios/` and `android/` are not committed; they are generated by `expo prebuild` (Continuous Native Generation).
- `app.json` ships placeholder identifiers (`com.anonymous.expotemplateofflinefirst` for iOS and Android). Change `ios.bundleIdentifier` and `android.package` before publishing, and bump `ios.buildNumber` and `android.versionCode` for each store release. The version shown in About comes from `version`.
- Regenerate the license list (`npm run gen:licenses`) and review the privacy policy text before each release.
- `scheme` is `offlinefirst` by default. Change it in `app.json` (and the Supabase redirect URL) to match your app.

## Troubleshooting

- **"Invalid environment configuration" at startup**: `.env` is missing or incomplete. Copy `env.example` and restart Metro with `npx expo start -c`.
- **Changes don't appear on other devices**: confirm `items` is in the `supabase_realtime` publication and that you are signed in (guests are local-only).
- **Inserts fail or return no rows**: check RLS policies and that the `update_updated_at_column` trigger exists; inserts send null timestamps that the trigger must fill.
- **Permanent deletes don't propagate**: they use Realtime Broadcast; make sure Realtime is enabled for the project.
- **Prebuild or pod errors after changing dependencies**: run `npm run prebuild` to regenerate the native projects.
- **Sign-in works but the session is lost on restart**: SecureStore is unavailable in some simulators or Expo Go configurations; use a development build.
- **Password reset link opens nothing**: the redirect URL in Supabase must match your app scheme (`<scheme>://reset-password`).
- **Export/import: "Screen Lock Required"**: the device has no passcode or biometrics enrolled; set one up in the device settings.
- **Import says the passphrase is wrong**: the passphrase is case- and spelling-sensitive; the same message appears if the file was modified after export.
- **Face ID prompt does not appear in a development build**: rebuild after adding `expo-local-authentication` (`npm run prebuild`) so the Face ID usage description is in `Info.plist`.
- **App switcher still shows content, or a native module error mentions `ExpoScreenCapture`**: `expo-screen-capture` is native; rebuild the dev build (`npm run prebuild`, then `npx expo run:ios`).
- **Licenses screen is empty**: run `npm install` and then `npm run gen:licenses`.
- **`npm run setup` stops at `supabase link`**: log in first with `supabase login`; link asks for the database password.
- **`database.types.ts` is empty after `gen:types`**: the migrations were not applied to the linked project. Run `npm run db:push` first (the setup script does this unless `--skip-push` is passed).

## References

- [Expo](https://docs.expo.dev) and [Expo Router](https://docs.expo.dev/router/introduction/)
- [Legend-State](https://legendapp.com/open-source/state/v3/) and [syncedSupabase](https://legendapp.com/open-source/state/v3/sync/supabase/)
- Supabase: [Auth](https://supabase.com/docs/guides/auth), [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security), [Realtime](https://supabase.com/docs/guides/realtime), [CLI](https://supabase.com/docs/guides/cli)
- [Unistyles](https://unistyl.es), [i18next](https://www.i18next.com), [zod](https://zod.dev)
- [create-expo-app templates](https://docs.expo.dev/more/create-expo/#using-a-template)

## License and contributing

MIT. See [LICENSE](LICENSE). Issues and pull requests are welcome; run `npm run typecheck` and `npm run lint` before submitting.
