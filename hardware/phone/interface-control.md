# NEX Phone — Interface Control Document (ICD) — draft 0.1

Status: system-architecture draft. No electrical interface is frozen until both endpoint datasheets and the NEX-64 external-interface specification are available and reviewed.

## Status vocabulary
- Proposed: architectural direction only.
- TBD: unresolved; do not route or connect hardware based on this entry.
- Conditional: valid only if selected components support it.
- Frozen: reviewed against datasheets and approved; none of the physical interfaces below are frozen.

## Interface register

| ID | Endpoints | Proposed interface family | Required definition | Status |
|---|---|---|---|---|
| IF-001 | NEX-64 ↔ RAM | External memory controller; protocol TBD | Address, command, data, clocks, reset, training, voltage, topology | TBD |
| IF-002 | NEX-64 ↔ boot storage | SPI/QSPI or other boot-capable interface | Clock, chip select, data, boot straps, capacity, timing | Candidate only |
| IF-003 | NEX-64 ↔ user storage | Protocol supported by SoC and selected device | Data lanes, clock, command, reset, power sequencing | TBD |
| IF-004 | NEX-64 ↔ display | MIPI DSI-class candidate | Lane count/rate, clock mode, reset, TE, rails, connector | Conditional |
| IF-005 | Touch controller ↔ NEX-64 | I²C-class control plus interrupt candidate | SDA/SCL, address, IRQ, reset, I/O voltage, wake | Conditional |
| IF-006 | NEX-64 ↔ cellular modem | High-throughput host link plus control | Data link, control, wake, reset, SIM/eSIM, throughput, power states | TBD |
| IF-007 | NEX-64 ↔ Wi-Fi/BT/GNSS | SDIO/PCIe/UART/USB-class options | Host data, control, wake, reset, coexistence, clocks | TBD |
| IF-008 | NEX-64 ↔ cameras | CSI-2-class image interface candidate | Lanes, clocks, sensor control, reset, frame sync, rails | Conditional |
| IF-009 | NEX-64 ↔ audio codec | I²S/TDM-class candidate | Bit clock, frame sync, data, master clock, control, reset | Conditional |
| IF-010 | NEX-64 ↔ sensors | I²C/SPI-class control buses | Bus segmentation, addresses/CS, IRQs, voltage, wake | TBD |
| IF-011 | USB-C ↔ charging | Type-C + USB-PD sink architecture | CC1/CC2, VBUS, protection, negotiation, current limits | Architecture proposed |
| IF-012 | USB-C ↔ NEX-64 | USB data role and PHY TBD | Data pairs, role behavior, ESD and routing | TBD |
| IF-013 | Battery ↔ charger/protection | Protected removable-pack connection | Pack+/−, temperature, optional ID/data, keying, contact sequence | TBD |
| IF-014 | PMIC ↔ loads | Dedicated power rails and controls | Voltage, tolerance, current, enable, power-good, fault, sequencing | TBD |
| IF-015 | SoC ↔ debug/test | Non-production debug interface | Transport, reset, boot strap, test pads, access control | TBD |
| IF-016 | Modem/WLAN ↔ antennas | RF feed and matching network | Bands, impedance, matching, isolation, diversity, keep-outs | TBD |

## Ownership and topology
- NEX-64 is the intended application host, but its bus fabric and peripheral controllers are incomplete.
- Every shared control bus needs one documented controller and a unique address/chip-select plan.
- Shared buses require address, capacitance, speed and voltage compatibility review.
- High-speed differential and RF interfaces require controlled-impedance routing based on selected parts and PCB stack-up.
- Every powered device must map to a rail and sequencing entry.

## Required sign-off record
For every interface record exact endpoint part numbers, datasheet revisions/pages, pin map, connector orientation, signaling standard, voltage and absolute maximums, rate/timing, clock source, reset/interrupt/wake behavior, power profile, routing constraints, protection, test access, owner and review evidence.

## Release gate
Schematic capture may begin only when both endpoints are selected, the pin map is datasheet-backed, voltage/timing compatibility is checked and power/reset sequencing is approved. This ICD is not wiring instructions.