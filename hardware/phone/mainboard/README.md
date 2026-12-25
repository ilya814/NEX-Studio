# NEX Phone — Mainboard Architecture (draft 0.1)

Status: architectural design only. No PCB is fabricated or electrically validated.

## 1. Design principles
- The mainboard is an original NEX design, not a carrier board for a Raspberry Pi, Arduino, development kit, or existing phone mainboard.
- NEX-SoC is the intended application processor. Its RTL, physical implementation, package, memory interface and boot flow must be completed before a production board can be frozen.
- Every external IC must be selected from a real datasheet and checked for lifecycle, availability, package, voltage, timing, thermal limits and legal use.
- Do not invent pin numbers, footprints, impedance values or power limits. They remain TBD until component datasheets and stack-up calculations exist.

## 2. Functional board zones
1. **Compute zone:** NEX-SoC package, clock source, reset supervisor, debug access and required decoupling.
2. **Memory zone:** RAM and non-volatile boot/storage devices, placed and routed according to their eventual interface timing and layout constraints.
3. **Power zone:** battery input protection, charger/power-path, regulated rails, sequencing, monitoring and fuel gauge.
4. **RF zone:** cellular modem/baseband and RF front end, Wi-Fi/Bluetooth/GNSS, antenna matching and controlled RF keep-outs. This zone requires specialist RF design and certification.
5. **Display/camera zone:** display connector and high-speed display interface; camera connectors and their data/control interfaces.
6. **Audio zone:** codec/amplifier, microphones, speaker and headset/USB audio interfaces as selected.
7. **I/O zone:** USB-C, ESD protection, SIM/eSIM provision, buttons, haptics and expansion/debug connectors.
8. **Sensor zone:** inertial, environmental, proximity and ambient-light sensors, located to avoid mechanical/electrical interference.
9. **Thermal/mechanical zone:** heat spreading, shields, mounting points, battery envelope and antenna clearance.

## 3. Proposed logical topology
- NEX-SoC is the central application compute endpoint.
- RAM connects to the SoC memory controller; the memory technology and bus are TBD.
- Boot flash connects to a SoC-supported boot interface; exact device and protocol are TBD.
- High-speed peripherals use dedicated SoC interfaces only after those interfaces are specified in the NEX-SoC architecture.
- Low-speed control devices share a managed control bus only where address, voltage and bus-loading constraints permit.
- Power-good, reset, interrupt and enable signals are explicitly documented in the schematic and interface-control document.
- Cellular and WLAN RF paths remain physically separated from noisy switching power and high-speed digital routes as required by RF analysis.

## 4. Board stack-up and layout
TBD after component placement, signal-integrity analysis, manufacturing capability and RF requirements. Determine layer count, copper weights, dielectric materials, controlled impedances, via strategy, reference planes and fabrication tolerances with the PCB manufacturer. Do not select these by guesswork.

## 5. Required engineering outputs
- System block diagram and interface-control document.
- Schematic with complete datasheet-backed pin mapping.
- Component/BOM database with approved part numbers and lifecycle status.
- PCB layout, stack-up and fabrication outputs.
- Power-tree calculations and rail sequencing.
- Signal-integrity, power-integrity, thermal and RF reviews.
- Design-rule and electrical-rule reports.
- Bring-up plan, test points, boundary/debug strategy and manufacturing test plan.

## 6. Design gates
1. Freeze system requirements and use cases.
2. Freeze NEX-SoC external interfaces and package constraints.
3. Select memory, power, connectivity and display components from verified datasheets.
4. Complete schematic and independent review.
5. Complete PCB placement/routing and SI/PI/thermal/RF review.
6. Fabricate engineering prototypes.
7. Perform staged bring-up and safety testing.
8. Complete regulatory and radio certification before sale or public cellular operation.

## 7. Open decisions
Board dimensions, layer count, SoC package, RAM type/capacity, storage type/capacity, battery chemistry/capacity, USB-C capabilities, display interface, camera count, radio bands, antenna topology, SIM/eSIM, thermal limits and target cost are all TBD.