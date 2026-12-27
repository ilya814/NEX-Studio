# NEX Phone UI and system services — draft 0.2

Status: UX/software architecture. This does not claim that a finished mobile OS or application suite exists.

## System services
- **NEX System Manager:** starts/stops services, supervises crashes and coordinates boot.
- **Security Broker:** permission prompts, app identity, capability grants and secure IPC.
- **Package Manager:** signed app packages, install/update/uninstall and version rollback policy.
- **Notification Service:** app notifications, priority channels and lock-screen visibility controls.
- **Power Manager:** battery state, charging policy, thermal limits, display sleep and suspend/resume.
- **Connectivity Manager:** Wi-Fi, Bluetooth, cellular and GNSS state through device services.
- **Media Service:** audio routing, camera sessions and media permissions.
- **Settings Service:** persistent device settings with schema versions and safe defaults.

## Interface surfaces
- Lock screen with clock, status, emergency entry and privacy-controlled notifications.
- Home screen with app grid, dock, widgets and launcher search.
- App drawer with search and categories.
- Quick settings shade for connectivity, brightness, audio, battery saver and airplane mode.
- Settings app for display, sound, network, privacy, security, battery, storage and accessibility.
- Recents/task switcher and system navigation.
- First-run setup, account/local profile setup, backup and recovery entry.

## Application security
Apps have signed identities, isolated process address spaces, declared permissions and capability-limited services. Camera, microphone, location, contacts and files require runtime authorization. Background execution and wake locks are bounded by policy.

## Accessibility and localization
Support scalable text, high contrast, screen reader semantics, touch target sizing, reduced motion and keyboard/switch navigation. UI strings use locale resource bundles; no text is hardcoded into service logic.

## Power behavior
Display refresh, brightness, CPU frequency, radio duty cycle and background jobs are coordinated by policy. Thermal safety and battery protection remain enforced by hardware/PMIC independently of the UI.

## Existing NEX Studio relationship
The current OS Studio is a visual configurator/prototype for screen layouts and interactions. Its output is a design artifact, not a compiled app package or executable NEX Phone firmware.
