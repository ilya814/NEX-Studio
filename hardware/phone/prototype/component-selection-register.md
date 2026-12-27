# NEX Phone — Component selection register (template, draft 0.1)

Status: no production components approved. Populate every field from the exact manufacturer's datasheet and ordering documentation. A family name or marketplace listing is not sufficient evidence.

## Required record fields
| Field | Required evidence |
|---|---|
| Subsystem / function | Requirement ID and intended role |
| Manufacturer and exact part number | Manufacturer product page and orderable SKU |
| Datasheet revision/date | Official PDF and revision |
| Package / footprint | Manufacturer mechanical drawing and land-pattern review |
| Supply rails | Min/typ/max voltage and sequencing |
| Current / power | Typical, peak, startup and shutdown conditions |
| Interfaces | Protocol, lane count, timing, voltage levels and pin assignment |
| Thermal limits | Operating range, junction/case limits and derating |
| Protection | ESD, overvoltage, overcurrent and fault behavior |
| Lifecycle / sourcing | Active status, lead time, second source and traceability |
| Software support | Driver, firmware, protocol documentation and licensing |
| Verification | Bench tests and acceptance criteria |
| Decision | Candidate / under review / approved / rejected, with reviewer and date |

## Required component groups
- NEX-SoC package, clocking, reset and debug.
- RAM and boot/non-volatile storage.
- USB-C port controller, PD controller, charger and power-path.
- Battery cells, pack protection, temperature sensing, fuel gauge and keyed connector.
- PMIC/regulators and rail monitoring.
- Cellular modem, RF front-end, filters, switches, matching networks and antennas.
- Wi-Fi/Bluetooth/GNSS components and antennas.
- Display panel, touch controller and connectors.
- Camera modules, sensors and interface components.
- Audio codec, amplifiers, microphones and speakers.
- Motion/environmental/proximity sensors, haptics and buttons.
- ESD/surge protection, connectors, shielding and thermal materials.

## Approval rules
1. Do not infer pin compatibility from similar part names or package appearance.
2. Check absolute maximum ratings separately from recommended operating conditions.
3. Verify startup/inrush, transient and simultaneous-load conditions, not just typical current.
4. Verify interface voltage, timing, lane mapping, termination and signal-integrity constraints.
5. Confirm the footprint against the manufacturer's package drawing and a second review.
6. Confirm lifecycle, supply chain, export/regulatory constraints and software licensing.
7. Record alternatives and the reason for the final choice.
8. Mark unknown values TBD; never fill them with guessed values.

## Initial candidate status
All component groups remain **TBD / not approved**. The previously documented TI charging reference is an architectural research reference only and is not a selected or validated NEX Phone circuit.
