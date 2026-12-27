# NEX Phone — Complete motherboard electronics architecture (draft 0.1)

**Status:** system-level electronics design; not a schematic, BOM or validated circuit.  
**Purpose:** organize every electronic subsystem into a coherent motherboard architecture and define what can be designed independently from the unfinished NEX-64 SoC.

## 1. Product-level electronic requirements

| Requirement | Target / status |
|---|---|
| Application processor | Original NEX-64 SoC; RTL and external interfaces incomplete |
| Display | 6.6-inch, 1080 × 2340, AMOLED, up to 120 Hz target |
| Battery | 6000 mAh single-cell-equivalent energy class (~23.1 Wh at 3.85 V reference) |
| Charging | USB-C input up to 65 W target |
| Battery service | Removable without motherboard disassembly |
| Battery topology | 2S candidate; not frozen |
| Cameras | Large integrated camera island; exact sensor count/specs TBD |
| Cellular | Dedicated modem/baseband and RF subsystem required |
| WLAN / Bluetooth / GNSS | Dedicated radio subsystem; exact standards TBD |
| Exterior | Black matte/satin titanium-like design direction; mechanical/RF constraints remain |
| Main compute board | Original design; no existing phone mainboard as the platform |

## 2. Functional electronics topology

```mermaid
flowchart TB
  USB[USB-C receptacle] --> PD[USB-C PD controller + input protection]
  BAT[Removable protected battery] --> CHG[Charger + power path]
  PD --> CHG
  CHG --> SYS[System power bus]
  SYS --> PMIC[PMIC / regulators / sequencing]
  PMIC --> SOC[NEX-64 SoC]
  PMIC --> RAM[RAM]
  PMIC --> FLASH[Boot + user storage]
  PMIC --> DISP[AMOLED + touch]
  PMIC --> CELL[Cellular modem + RF]
  PMIC --> WLAN[Wi-Fi / Bluetooth / GNSS]
  PMIC --> CAM[Cameras]
  PMIC --> AUD[Audio]
  PMIC --> SENS[Sensors + haptics]
  SOC <--> RAM
  SOC <--> FLASH
  SOC <--> DISP
  SOC <--> CELL
  SOC <--> WLAN
  SOC <--> CAM
  SOC <--> AUD
  SOC <--> SENS
```

All links are functional relationships. Protocols, rails, clocks, pins and component part numbers must be selected and verified individually.

## 3. Electronics subsystem register

| ID | Subsystem | Required electronic blocks | Design dependency | Status |
|---|---|---|---|---|
| E-01 | NEX compute | CPU, bus fabric, clock/reset, interrupt, debug, boot control, pad ring | NEX-64 implementation | Blocked |
| E-02 | RAM | Memory controller/PHY, RAM devices, termination/rails | SoC interface and RAM standard | Blocked |
| E-03 | Storage | Boot flash controller/device, user storage, protection | Boot architecture and SoC controllers | Blocked |
| E-04 | USB-C and charging | Receptacle, ESD, PD controller, charger/power path, current/voltage sensing | Battery profile and USB-C feature set | Architecture research underway |
| E-05 | Battery | Cell pack, protection, balancing/monitoring, thermistors, gauge, keyed connector | Exact cell and safety limits | Requirements defined |
| E-06 | Power distribution | PMIC, buck/boost converters, LDOs, load switches, sequencing | Actual loads and SoC rails | Blocked pending component loads |
| E-07 | Display/touch | AMOLED panel, display bridge/PHY if needed, touch controller | Selected panel datasheets and SoC interface | Target defined; parts TBD |
| E-08 | Cellular | Modem/baseband, RF transceiver/front end, filters, switches, PA/LNA, SIM/eSIM | Regional band plan, host interface, certification | Architecture only |
| E-09 | WLAN/BT/GNSS | Radio IC/module, RF front end, clocks, antennas | Standards and antenna plan | Architecture only |
| E-10 | Cameras | Image sensors, lenses, clocks, regulators, connectors, ISP path | Camera choice and SoC data interface | Mechanical concept only |
| E-11 | Audio | Codec, speaker amps, microphones, receiver, speaker drivers | Audio interface and acoustic design | Architecture only |
| E-12 | Sensors | IMU, proximity, ambient light, compass/barometer as required | Product feature requirements | TBD |
| E-13 | Haptics and controls | Haptic driver/actuator, power key, volume keys, side controls | Mechanical design and power budget | TBD |
| E-14 | Security | Secure boot root, key storage, secure element/TEE strategy, debug lifecycle | SoC security implementation | Architecture only |
| E-15 | Thermal/monitoring | Temperature sensors, current/voltage monitors, thermal shutdown | Component placement and thermal model | TBD |
| E-16 | RF/antenna | Cellular/WLAN/GNSS antennas, matching, coexistence, tuning | Enclosure and radio selection | Blocked pending RF design |
| E-17 | Board infrastructure | Connectors, ESD, test points, programming/recovery, board ID | Frozen interfaces and packages | Partial requirements |

## 4. Board partitioning strategy

The product may ultimately use a main logic board plus daughterboards/flex assemblies. This remains a packaging decision, not a frozen layout.

- **Main compute board:** NEX-64, RAM, boot storage, power management, debug and high-speed interfaces.
- **USB/power section:** USB-C receptacle, PD/input protection, charger/power path and battery connector. Keep high-current switching loops compact and separated from sensitive RF/audio paths.
- **RF section:** modem, RF front end, antenna feeds and matching; placement governed by RF layout and enclosure constraints.
- **Display/camera flexes:** connectors and protection placed after panel/camera interfaces are selected.
- **Sensor/audio sections:** placed according to acoustic, mechanical and noise constraints.

## 5. Design order

1. **Power and battery interface:** can be researched now, but final rails depend on all selected loads.
2. **NEX-64 compute interface:** must be completed before RAM, boot storage and SoC pin mapping.
3. **Memory and boot storage:** select only after controller capability and timing are fixed.
4. **USB-C data:** define separately from charging; the PD controller alone does not provide the phone's complete high-speed USB data path.
5. **Display/touch and cameras:** require exact panel/sensor datasheets and matching SoC interfaces.
6. **Cellular and radios:** require standards, regional bands, RF engineering and certification.
7. **Audio, sensors and haptics:** select against product requirements and power/noise constraints.
8. **Integration:** power-tree, schematic, package mapping, PCB stack-up/layout, SI/PI, thermal and RF review.

## 6. Schematic release rule

No subsystem may be promoted to production schematic status until each IC has an exact orderable part number, official datasheet, reviewed package footprint, verified pin mapping, operating voltage/current limits, timing and sequencing requirements, and an approved interface to adjacent blocks.

## 7. Current engineering conclusion

The overall phone electronics are now partitioned into 17 traceable subsystem groups. The power-input/charging subsystem is the first block suitable for deeper component-level research. NEX-64, RAM, boot/storage and their board interfaces remain blocked until the processor implementation and external interface contract mature.

No complete circuit, PCB or physical prototype is claimed.
