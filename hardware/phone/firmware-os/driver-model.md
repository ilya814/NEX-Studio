# NEX Phone driver model — draft 0.1

Drivers are kernel-managed components or isolated user-space services. Device access is mediated by resource descriptors and capabilities.

## Common driver contract
- stable driver name and version
- compatible hardware IDs and revision range
- required MMIO ranges, interrupts, clocks, resets and DMA channels
- dependency list and initialization order
- init, quiesce, suspend, resume and shutdown entry points
- explicit error reporting and bounded timeouts
- no direct access outside assigned resources

## Initial driver families
| Family | Required responsibility | Depends on |
|---|---|---|
| UART/debug console | Early boot logs and diagnostics | Clock/reset, pinmux |
| Interrupt controller | Route/acknowledge interrupts | SoC interrupt architecture |
| Timer/watchdog | Monotonic time, scheduling tick, reset recovery | Clock tree |
| DRAM controller | Train and expose usable RAM | Memory datasheet, PHY |
| Storage | Block reads/writes, flush, error recovery | Storage controller and media |
| Display | Panel init, framebuffers, brightness | Display interface and panel datasheet |
| Touch | Contact events, calibration, gesture stream | Touch controller |
| Audio | Playback/capture streams and codec control | Audio codec and clocks |
| Camera | Sensor control and image buffers | Camera sensors, CSI-like interface TBD |
| USB-C | Role, attach, PD and data mode events | Type-C/PD controller |
| Wi-Fi/Bluetooth | Firmware loading and radio control | Selected combo module and regulatory config |
| Cellular | Modem control/data interfaces | Certified modem/RF subsystem |
| GNSS | Positioning data and time | GNSS receiver |
| Sensors | Timestamped samples and calibration | Selected sensor devices |
| Battery/charger | Pack telemetry, charge state, thermal limits | PMIC, charger, battery protection |

## Initialization policy
Boot-critical drivers initialize in dependency order. Optional peripherals may fail without preventing recovery or core phone operation. A missing safety-critical power/thermal service prevents normal charging or performance boost.

## Validation
Each driver needs unit tests with mocked registers, protocol tests, timeout/fault injection, power-transition tests and hardware-in-loop validation against the exact component revision. Register maps and electrical levels must come from datasheets; no guessed MMIO offsets are permitted.
