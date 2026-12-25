# NEX Phone — Power Architecture and Rail Plan (draft 0.2)

Status: preliminary architecture. Battery product targets recorded; no cell, charger IC, PMIC, regulator, connector or protection device selected or validated.

## 1. User-approved targets

- Battery capacity class: 6000 mAh single-cell-equivalent, approximately 23.1 Wh using a 3.85 V nominal reference.
- USB-C charging input target: up to 65 W.
- Battery removable without dismantling the motherboard.
- Initial assumption: phone is powered off before battery removal; hot-swap is not required.

The final pack's actual voltage, Ah and Wh must be stated. A proposed 2S pack could be about 3000 mAh at 7.7 V and still store approximately 23.1 Wh. These are energy-equivalent examples, not selected cell specifications.

## 2. Preliminary battery architecture

Investigate a removable 2S pack with pack-level protection and monitoring. This is a preferred direction, not a frozen cell configuration. A 2S arrangement can reduce battery-side current compared with 1S at the same power. The exact cell arrangement must use cells whose datasheets permit the required charge/discharge rates.

The pack interface must provide protected power contacts and temperature sensing. Add pack identification/fuel-gauge communication if required by selected protection/gauge devices. Battery safety must not depend on the OS.

## 3. 65 W USB-C input architecture

USB-C receptacle → ESD/overvoltage protection → USB-C Power Delivery sink controller → charger/power-path controller → system power bus and battery pack.

The charger/power-path stage must negotiate only contracts supported by the adapter, cable and NEX hardware; limit input current; handle disconnects/brownouts; power the running phone while allocating remaining power to charging; regulate the exact pack profile; and monitor temperatures.

65 W is maximum input power, not guaranteed cell charging power. Phone load, conversion losses, temperature and charge taper reduce power delivered to cells.

TI TIDA-050047 is a useful multi-cell USB-PD reference design for 2–4 series-cell packs and up to 20 V / 5 A input, with a 66 W sink configuration. This is an architectural reference, not a drop-in NEX solution. See references.md.

## 4. Power-path block diagram

    USB-C receptacle
       ├─ ESD / overvoltage / input-current protection
       └─ USB-C PD sink controller
                 |
                 v
          Charger + power-path controller <---- Removable protected battery pack
                 |                                  ├─ Cell monitoring
                 |                                  ├─ Pack protection
                 |                                  └─ Temperature sensor(s)
                 v
           System power bus
                 ├─ Main PMIC / regulators
                 |    ├─ NEX-SoC core / I/O
                 |    ├─ RAM and storage
                 |    ├─ Display and touch
                 |    ├─ Cameras
                 |    ├─ Connectivity / RF
                 |    ├─ Audio
                 |    ├─ Sensors
                 |    └─ Haptics
                 └─ Always-on domain: RTC, wake and power-key logic

This is a functional partition, not a finished schematic.

## 5. Power-domain requirements

| Domain | Loads | Required work |
|---|---|---|
| Battery | Removable pack | Cell configuration, voltage, Ah/Wh, current limits, sensing and protection |
| USB input | USB-C charging/data | PD contracts, CC handling, ESD, overvoltage and current protection |
| System bus | Phone operating power | Power-path behavior, transient response and brownout behavior |
| Always-on | RTC, wake controller, power key | Low quiescent current and defined wake sources |
| SoC core | NEX-64 logic and clock domains | Voltage/current from eventual silicon implementation |
| SoC I/O | Memory/peripheral interfaces | Voltage compatibility with every connected device |
| Memory | RAM and storage | Device-specific rails and sequencing |
| Display | AMOLED and touch | Panel-specific rails and sequencing |
| Camera | Image sensors | Sensor-specific rails and sequencing |
| Connectivity | Cellular, Wi-Fi, Bluetooth, GNSS | Peak transmit current, RF noise isolation and coexistence |
| Audio | Codec, microphones, speakers, amplifiers | Low-noise supply strategy |
| Sensors | Motion, proximity, light and others | Device-specific rails and low-power modes |
| Haptics | Vibration actuator/driver | Peak current and noise isolation |

## 6. Electrical design rules

- Do not assign rail voltages before selecting actual loads and reading datasheets.
- Document nominal voltage, tolerance, continuous/peak current, ripple, startup and shutdown for every rail.
- Check every IC pin against recommended operating conditions and absolute maximum ratings.
- Define power sequencing and reset dependencies for SoC, RAM, storage, display, cameras and radios.
- Separate noisy switching/RF paths from sensitive analog/audio supplies where required.
- Include current measurement and accessible test points.
- Design charging, thermal monitoring and protection around the selected cell manufacturer's limits.
- Never connect a bare lithium cell directly to an unqualified charger or load path.
- USB-C power negotiation and data-role behavior must be explicit.

## 7. Decisions still open

| Decision | Status |
|---|---|
| 6000 mAh-equivalent / ~23.1 Wh energy target | User-selected |
| Up to 65 W USB-C input | User-selected target |
| Removable battery without motherboard removal | User-selected |
| 2S pack architecture | Preferred direction to investigate; not frozen |
| Exact chemistry, cells and pack voltage | TBD |
| Pack protection and fuel gauge | Not selected |
| Battery connector and latch | Not selected |
| USB-C PD controller | Not selected |
| Charger / power-path IC | Not selected |
| Main PMIC and regulators | Not selected |
| SoC/memory/display rails | Awaiting component specifications |
| Hot-swap behavior | Not required initially |

## 8. Next engineering actions

1. Compare candidate 2S cell formats and their datasheet charge/discharge limits.
2. Define battery-pack connector and protection requirements.
3. Compare USB-PD sink and charger IC candidates against the 65 W target.
4. Calculate system power budget, pack charge current, cell C-rate and thermal losses.
5. Define each rail after actual loads are selected.
6. Create the detailed schematic in NEX Studio and review every connection against datasheets.
7. Validate using current-limited lab equipment and battery simulators before connecting any cell.

## 9. Verification status

No circuit has been fabricated or electrically tested. This is an engineering architecture, not a build-ready battery or charging circuit.
