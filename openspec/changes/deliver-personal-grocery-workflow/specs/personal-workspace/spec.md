## ADDED Requirements

### Requirement: First launch and resumption

Vegi SHALL create one local personal workspace on first launch, including offline. The animated welcome illustration SHALL follow one grocery item from plan to purchase, reviewed receipt, and trip total. When motion is enabled and the gyroscope is available, device tilt SHALL gently shift its layers. Language and Get started SHALL be immediately available.

#### Scenario: Fresh install in airplane mode

- **WHEN** a shopper opens Vegi offline
- **THEN** the welcome page appears and Get started opens the named personal workspace with an empty grocery catalog, even if sample Items exist in template storage

#### Scenario: Accessible motion

- **WHEN** the shopper tilts the device
- **THEN** only the illustrated layers move, captions and controls stay still, and reduced motion or an unavailable gyroscope produces the same story as a still image with a screen-reader description

#### Scenario: Later launch

- **WHEN** a shopper who selected Get started reopens Vegi
- **THEN** Vegi restores the workspace and the shopper’s work

### Requirement: System-selected app language

Vegi SHALL ship English, Japanese, Spanish, Arabic, and Hindi and register all five with the OS. It SHALL honor the system-selected app language, follow the device’s preferred supported language by default, and fall back to English when none matches. It SHALL display the effective language in its own name and restore progress and the effective language on return or relaunch.

#### Scenario: First launch in the device language

- **WHEN** the device uses Japanese and the shopper has never chosen a language for Vegi
- **THEN** the offline welcome page appears in Japanese and Language shows 日本語

#### Scenario: No supported device language

- **WHEN** the device has only French in its preferred languages and no language override for Vegi
- **THEN** the welcome page appears in English

#### Scenario: iOS settings round trip

- **WHEN** the shopper selects Language on iOS
- **THEN** Vegi opens its Settings page with guidance to Language when available, and changing language refreshes welcome and subsequent screens

#### Scenario: Android destinations

- **WHEN** the shopper selects Language on Android
- **THEN** Vegi opens the per-app language picker on Android 13+ when supported, otherwise opens available app settings with device-appropriate directions or explains device-language inheritance if there is no per-app control

#### Scenario: Back without a change

- **WHEN** the shopper leaves settings without selecting a language before Get started
- **THEN** welcome resumes at the same point in the effective language

### Requirement: Workspace access and preferences

The workspace SHALL expose products, plans, active trip, receipt review, spending, and settings. Shoppers SHALL be able to edit workspace name, currency, time zone, and unit system, with initial display units appropriate to the locale. Signed-in shoppers SHALL be able to edit their display name and personal preferences.

#### Scenario: Offline restart

- **WHEN** a guest changes the workspace name and units and restarts offline
- **THEN** the named workspace reopens with the saved units and access to the guest’s trip and report
