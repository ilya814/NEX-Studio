# NEX Phone — Power-Domain and Rail Budget — draft 0.1

Status: planning worksheet. No rail voltage, current limit, regulator or PMIC output is approved. Numeric values must come from selected component datasheets and verified operating modes.

## 1. Power-domain register

| Domain | Loads | Required modes | Voltage/current | Source/status |
|---|---|---|---|---|
| PWR-AON | RTC, wake controller, power key, battery monitor | Always-on, suspend, ship | TBD | AON regulator TBD |
| PWR-SOC | NEX-64 core and logic | Boot, idle, active, peak, suspend | TBD | SoC requirements unavailable |
| PWR-SOC-IO | SoC I/O banks | Per-interface voltage groups | TBD | SoC pad design pending |
| PWR-RAM | Working memory | Init, active, self-refresh | TBD | RAM not selected |
| PWR-BOOT | Boot storage | Boot, read/write, standby | TBD | Storage not selected |
| PWR-USER-STORAGE | User storage | Read/write, idle, deep sleep | TBD | Storage not selected |
| PWR-DISPLAY | AMOLED and touch | Off, on, brightness/refresh modes | TBD | Panel not selected |
| PWR-CAMERA | Sensors and actuators | Off, preview, capture | TBD | Modules not selected |
| PWR-CELL | Modem and RF front end | Off, idle, RX, TX peaks | TBD | Modem/RF not selected |
| PWR-WLAN | Wi-Fi/BT/GNSS | Off, scan, RX, TX, tracking | TBD | Radio not selected |
| PWR-AUDIO | Codec, amplifiers, microphones | Idle, playback, recording | TBD | Audio parts not selected |
| PWR-SENSORS | Motion, proximity, light, others | AON subset, active sampling | TBD | Sensors not selected |
| PWR-HAPTIC | Vibration actuator/driver | Off, pulse, peak | TBD | Driver not selected |
| PWR-USB | USB-C and PD controllers/protection | Attach, negotiation, data, charge | TBD | Parts not selected |

## 2. Recorded battery/input targets
- User-selected energy class: 6000 mAh single-cell-equivalent at 3.85 V nominal reference, approximately 23.1 Wh.
- User-selected USB-C input target: up to 65 W.
- Battery removable without motherboard disassembly.
- Initial assumption: phone powered off before battery removal; hot swap is not required.
- A 2S pack around 3000 mAh at 7.7 V is an energy-equivalent example only, not a selected pack.

## 3. Required budget fields
For each rail and subsystem record minimum/nominal/maximum voltage, continuous current per mode, peak/transient current and duration, inrush, sequencing, ripple/noise tolerance, regulator efficiency, thermal dissipation/derating, standby current, wake sources and measurement evidence.

## 4. Calculation method
P_load = sum(V_rail × I_rail)
P_source = P_load / conversion_efficiency
runtime_hours ≈ usable_battery_energy_Wh / average_battery_power_W

Use measured profiles for screen-off idle, mixed use, display-on, camera, weak-signal cellular, navigation and compute-heavy use. Do not assume all component absolute peaks occur simultaneously without a justified concurrency scenario.

## 5. Charging constraints
- 65 W is maximum USB-C input target, not guaranteed cell charging power.
- Phone load, conversion losses, cable/adapter negotiation, temperature and constant-voltage taper reduce power delivered to cells.
- Charger must enforce selected cell voltage/current/temperature limits.
- Pack protection must operate independently of OS software.
- Verify connector/contact ratings against charge and discharge currents, including transient and thermal derating.

## 6. Schematic release gate
Assign numeric rail values only after reviewing load and regulator datasheets, SoC pad requirements, sequencing dependencies and tolerance margins. Check the completed budget against runtime, charging, thermal and transient requirements.

## 7. Current status
All rail voltages and currents remain TBD. Existing power-budget loads are zero placeholders because no component-level load data or measurements are available. No electrical power budget has been validated.