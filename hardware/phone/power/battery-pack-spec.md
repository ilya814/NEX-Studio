# NEX Phone — Removable Battery Pack Specification (draft 0.1)

Status: preliminary requirements only. No cell or pack supplier selected.

## User-approved targets

| Requirement | Target | Status |
|---|---:|---|
| Capacity class | 6000 mAh equivalent | User-selected |
| USB-C charging input | Up to 65 W | User-selected target |
| Serviceability | Removable without dismantling motherboard | User-selected |
| Battery replacement | Phone powered off | Initial assumption; hot-swap not required |

## Capacity and energy clarification

The 6000 mAh target is a single-cell-equivalent rating, not necessarily the final pack label. Using a 3.85 V nominal reference:

- Energy target = 6.0 Ah × 3.85 V = 23.1 Wh.
- A possible 2S pack could be rated about 3000 mAh at 7.7 V and store approximately the same 23.1 Wh.
- Series connection raises voltage; it does not add amp-hour capacity.
- The final pack label must state its actual nominal voltage, rated Ah and Wh.

The 3.85 V figure is an energy conversion reference only. It does not set the cell's permitted charge voltage.

## Preliminary architecture

Preferred direction to investigate: a removable 2S pack with pack-level protection and monitoring. This is not a frozen cell configuration.

Conceptual interface:

    Removable battery cartridge
      ├─ Cell group(s), exact arrangement TBD
      ├─ Cell voltage monitoring
      ├─ Pack protection: overvoltage / undervoltage / overcurrent / short circuit
      ├─ Temperature sensor(s)
      ├─ Fuel gauge / pack identification, if required
      └─ Keyed, protected connector
                |
                v
    NEX Phone input protection and charger / power-path controller

The pack must not be a bare pouch cell with exposed wires. Protection and temperature monitoring are part of the battery/system interface.

## Replaceable mechanical interface

- Dedicated service opening; motherboard must remain installed.
- Mechanically keyed pack to prevent reverse insertion.
- Recessed, protected contacts to reduce short-circuit risk.
- Connector retention, contact sequencing and current rating must follow the selected connector datasheet.
- Positive latch and safe removal method.
- Initial assumption: phone is powered off before pack removal. Hot-swap requires a separate power-continuity design and validation.
- Enclosure must prevent battery crushing, puncture, bending and hazardous swelling.

## 65 W charging feasibility

65 W is the maximum USB-C input target, not a promise that 65 W continuously reaches the cells. Actual cell charging power is lower due to phone load, conversion losses, thermal regulation and charge tapering.

A multi-cell architecture is worth investigating. TI's TIDA-050047 reference design supports 2–4 series-cell packs and describes a 66 W USB-PD sink configuration. This demonstrates a plausible reference architecture, not a drop-in NEX circuit. See references.md.

Before selecting cells or a charger, calculate:
- Pack charge current over the full cell-voltage range.
- Cell C-rate at maximum permitted charge current.
- Charge time including constant-current, constant-voltage and taper phases.
- Heat in cells, connector, protection FETs, charger and inductors.
- Power reserved for the running phone during charging.
- Temperature-based derating.

The selected cell datasheet must explicitly permit the required charge rate.

## Safety requirements

- Cell-level overvoltage and undervoltage protection.
- Pack overcurrent and short-circuit protection.
- Battery temperature sensing and charge inhibit outside permitted limits.
- Charger voltage/current profile matched to the exact cell datasheet.
- Input overvoltage, ESD and reverse-current protection.
- Safe handling of pack insertion/removal, connector bounce and invalid pack detection.
- Independent hardware fault handling; battery safety must not depend solely on OS or NEX-64 firmware.
- Appropriate certification and transport compliance for the final pack.

## Open decisions

Exact chemistry, cell supplier/model, series/parallel arrangement, actual pack voltage/Ah/Wh, protection IC/FETs, fuel gauge, temperature sensor placement, connector, latch and final charge profile remain TBD.

## Verification

Review cell and IC datasheets, calculate worst-case currents, verify protection thresholds, test insertion/removal, validate charging with a battery simulator and current-limited laboratory equipment, then perform supervised cell tests with suitable fire containment and temperature monitoring.

No pack has been built or tested. Do not connect a prototype pack to an unverified charger circuit.
