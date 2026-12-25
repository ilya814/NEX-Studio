# NEX Phone — Power Architecture and Rail Plan (draft 0.1)

Status: first electrical-design artifact; architecture only. No components, voltages, PCB footprints or measured results are approved yet.

## 1. Scope

Define how energy enters the phone, is stored, protected, converted and distributed. This document is the starting point for the electrical power design. Values remain TBD until component datasheets and system loads are known.

## 2. Power-path block diagram

```text
USB-C receptacle
   |
   +--> USB-C CC / port controller
   |
   +--> ESD and input protection
             |
             v
      Charger / power-path controller <---- Battery pack
             |                                  |
             |                                  +--> Cell protection / monitoring
             v
       System power bus
             |
      +------+----------------+------------------+
      |                       |                  |
      v                       v                  v
 Main PMIC / regulators   Charging-related   Always-on domain
      |                   auxiliaries             |
      |                       |                  +--> RTC / wake logic
      |                       +--> USB path       +--> power-key logic
      |
      +--> NEX-SoC core / CPU domains
      +--> SoC I/O and memory interface
      +--> RAM and storage
      +--> Display and touch
      +--> Cameras
      +--> Connectivity / RF subsystem
      +--> Audio
      +--> Sensors
      +--> Haptics and indicators
```

This is a functional partition, not a finished schematic. The final architecture may combine functions into a PMIC or split them across dedicated devices.

## 3. Power domains

| Domain | Loads | Required design work |
|---|---|---|
| Battery input | Rechargeable cell or pack | Chemistry, cell count, capacity, current limits, temperature sensing and protection |
| USB input | USB-C charging and wired data | Type-C role, supported input power, CC handling, ESD, over-voltage and current protection |
| System bus | Phone operating power | Power-path behavior, transient response and brownout behavior |
| Always-on | RTC, wake controller, power key | Very low quiescent current and defined wake sources |
| SoC core | NEX-64 logic and clock domains | Core voltage/current from the eventual silicon implementation |
| SoC I/O | Memory and peripheral interfaces | Voltage compatibility with every connected device |
| Memory | RAM and nonvolatile storage | Device-specific rails, sequencing and retention requirements |
| Display | AMOLED panel and touch controller | Panel-specific rails, sequencing, brightness and touch requirements |
| Camera | Image sensors and camera auxiliaries | Sensor-specific analog/digital rails and sequencing |
| Connectivity | Cellular, Wi-Fi, Bluetooth and GNSS | Peak transmit current, RF noise isolation and antenna coexistence |
| Audio | Codec, microphones, speakers and amplifiers | Low-noise analog rails and amplifier peak current |
| Sensors | Motion, proximity, light and other sensors | Sensor-specific rails and low-power modes |
| Haptics | Vibration actuator and driver | Peak current, control and isolation from sensitive analog rails |

## 4. Required operating states

The power system must be designed and later tested for at least these states:

1. Fully off, with only explicitly required protection circuitry active.
2. Always-on standby, waiting for a power-key or permitted wake event.
3. Boot and power sequencing.
4. Normal active use.
5. High-load use with display, compute and radio activity together.
6. Camera capture and video recording.
7. Cellular transmit bursts and weak-signal operation.
8. USB charging while powered off.
9. USB charging while the phone is active.
10. Low-battery warning and controlled shutdown.
11. Thermal or electrical fault shutdown.

## 5. Electrical design rules

- Do not assign rail voltages before selecting actual loads and reading their datasheets.
- Every rail must have a documented nominal voltage, tolerance, continuous current, peak current, ripple/noise limit, startup behavior and shutdown behavior.
- Every IC power pin must be mapped to a rail and checked against its absolute maximum and recommended operating conditions.
- Define power sequencing and reset dependencies for the SoC, RAM, storage, display, cameras and radios.
- Separate noisy switching and RF power paths from sensitive analog/audio supplies where required by the selected components.
- Include current measurement points and accessible test points in the board plan.
- Design battery charging, thermal monitoring, short-circuit protection and over-current/over-voltage protection around the selected cell chemistry and applicable standards.
- Do not connect a bare lithium cell directly to an unqualified charger or load path.
- USB-C power negotiation and data-role behavior must be explicitly defined; a connector alone does not provide safe power management.

## 6. Decisions still required

| Decision | Status |
|---|---|
| Battery chemistry and cell configuration | TBD |
| Battery capacity and maximum discharge current | TBD |
| USB-C charging power target | TBD |
| USB Power Delivery support | TBD |
| Charger / power-path IC | Not selected |
| Main PMIC | Not selected |
| SoC rail requirements | Blocked on NEX-SoC implementation |
| RAM/storage rails | Blocked on memory component selection |
| Display rails | Blocked on panel selection |
| Radio peak-current budget | Blocked on modem/RF selection |
| Battery fuel gauge and temperature sensing | TBD |
| Protection architecture | TBD pending cell and charger selection |

## 7. Next engineering actions

1. Establish phone-level power budgets for each operating state.
2. Select a battery format and define safe charge/discharge limits.
3. Research real charger and PMIC candidates and obtain manufacturer datasheets.
4. Select candidate memory, display and connectivity components so their rails can be specified.
5. Build a rail table with actual voltage/current limits and sequencing.
6. Create the detailed power schematic and review it against every component datasheet.
7. Simulate or calculate regulator thermal and transient behavior before PCB layout.
8. Validate the assembled prototype with current-limited supplies, electronic loads and appropriate battery-safety procedures.

## 8. Verification status

No circuit has been fabricated or electrically tested. This document is an initial engineering architecture and must not be treated as a build-ready battery or charging circuit.
