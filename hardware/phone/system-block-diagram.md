# NEX Phone — System Block Diagram (draft 0.1)

Status: first system-level engineering definition. This is a logical architecture, not a finished electrical schematic. All physical interfaces, voltages, pinouts, timing limits and component selections remain subject to datasheet-backed design review.

## 1. System overview

The NEX Phone is designed as an original smartphone platform. The NEX-64 SoC is the intended application processor. Cellular connectivity is treated as a dedicated modem/baseband and RF subsystem; it is not assumed that the application processor alone provides a certified cellular modem.

```mermaid
flowchart TB
    BAT[Battery pack] --> PMIC[Power management and protection]
    USB[USB-C port] --> USBPROT[USB-C protection and input control]
    USBPROT --> PMIC
    PMIC --> SOC[NEX-64 application SoC]
    PMIC --> MEM[RAM and boot/storage]
    PMIC --> DISP[Display and touch]
    PMIC --> CELL[Cellular modem and RF subsystem]
    PMIC --> WLAN[Wi-Fi / Bluetooth / GNSS]
    PMIC --> CAM[Camera modules]
    PMIC --> AUDIO[Audio codec, microphones and speakers]
    PMIC --> SENS[Sensors and haptics]

    SOC <-->|Memory interface TBD| MEM
    SOC <-->|Display interface TBD| DISP
    SOC <-->|Modem host interface TBD| CELL
    SOC <-->|Connectivity host interface TBD| WLAN
    SOC <-->|Camera interfaces TBD| CAM
    SOC <-->|Audio interface TBD| AUDIO
    SOC <-->|Control buses and interrupts TBD| SENS
    SOC <-->|USB data interface TBD| USBPROT
    CELL <-->|RF front end and antennas TBD| ANT[Cellular antennas]
    WLAN <-->|RF paths and antennas TBD| ANT2[WLAN / GNSS antennas]
```

The diagram shows functional relationships only. It does not imply that the current NEX-64 RTL already implements these interfaces.

## 2. Functional subsystem boundaries

| Subsystem | Responsibility | Main engineering outputs still required |
|---|---|---|
| NEX-64 SoC | Application processing, memory and peripheral control | Complete verified CPU, bus fabric, memory controller, boot and peripheral interfaces |
| Memory | Working RAM and persistent boot/user storage | Memory technology, capacity, controller, package and routing requirements |
| Power | Battery charging, protection and regulated rails | Cell choice, charger/power-path, regulator selection, rail budget and sequencing |
| Display/touch | Image output and touch input | Panel, resolution, interface, touch controller, connector and power |
| Cellular | Mobile network access | Modem/baseband strategy, supported bands, RF front end, antennas, SIM/eSIM and certification |
| Wi-Fi/Bluetooth/GNSS | Local wireless and positioning | Radio module/IC, host interface, RF layout and antenna plan |
| Cameras | Image capture | Sensors, lenses, camera interfaces, power and mechanical placement |
| Audio | Playback, recording and alerts | Codec, amplifiers, microphones, speakers and acoustic design |
| Sensors | Motion, proximity, light and other sensing | Selected sensors, bus/address plan, placement and calibration |
| USB-C | Charging and wired data | Connector, protection, USB controller/PHY, power negotiation and role support |
| Mechanical/thermal | Enclosure, structural support and heat path | Dimensions, materials, battery envelope, antenna keep-outs and thermal analysis |

## 3. Mainboard partition

The mainboard is divided into engineering zones, not yet physical placements:

1. Compute and clock/reset.
2. RAM and non-volatile storage.
3. Power input, charging and regulation.
4. Cellular modem and RF front end.
5. Wi-Fi/Bluetooth/GNSS radio.
6. Display and camera connectors.
7. Audio and sensor components.
8. USB-C, SIM/eSIM, buttons and debug.
9. Thermal spreading, shields and antenna keep-outs.

Final placement and PCB stack-up must follow the selected component packages, routing constraints, SI/PI analysis and RF review.

## 4. Interface-control register

No electrical interface is frozen yet. The following must be specified before schematic capture:

- SoC ↔ RAM: protocol, data width, clock, voltage, timing and topology.
- SoC ↔ boot/storage: protocol, boot mode, capacity and timing.
- SoC ↔ display: protocol, lane count, clocking, resolution and touch return path.
- SoC ↔ cellular modem: host protocol, control signals, throughput and power states.
- SoC ↔ WLAN/Bluetooth/GNSS: host protocol, coexistence and control.
- SoC ↔ cameras: data protocol, lane count, clocks and control bus.
- SoC ↔ audio: digital audio protocol, clocks and codec control.
- SoC ↔ sensors: control bus, addresses, interrupt mapping and voltage.
- USB-C ↔ SoC/power: USB data capability, charging negotiation, protection and role behavior.
- All subsystems ↔ PMIC: rail voltage, current, sequencing, enable, power-good and fault reporting.

## 5. Engineering gates

1. Approve phone product requirements.
2. Select candidate components from real manufacturer datasheets.
3. Freeze SoC external interfaces and memory architecture.
4. Produce a complete interface-control document and power budget.
5. Create a datasheet-backed schematic and BOM.
6. Review PCB stack-up, placement, routing, SI/PI, thermal and RF.
7. Build and bring up engineering prototypes.
8. Complete safety, reliability and regulatory qualification.

## 6. Explicit non-claims

- This document is not a PCB schematic or layout.
- No component compatibility is claimed by this block diagram.
- No cellular, Wi-Fi, Bluetooth or GNSS certification is claimed.
- No prototype or working physical phone is claimed.
- No performance, battery-life or radio range figures are approved.
