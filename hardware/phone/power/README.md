# NEX Phone — Power Architecture (draft 0.1)

Status: conceptual power architecture. No cell, charger IC, regulator or protection device has been selected or validated.

## Power path
Battery pack → pack protection/monitoring → charger and power-path controller → system input rail → individual regulated power domains.

USB-C input → connector protection and negotiated-input controller → charger/power-path controller. Never connect USB-C VBUS directly to a battery or an SoC rail.

## Required power domains
- Always-on domain: power controller, wake logic and minimum retention functions.
- SoC core domain: voltage and transient requirements to be defined from NEX-SoC implementation.
- SoC I/O domain: voltage matched to each external interface.
- Memory domain: exact rails and sequencing determined by selected memory datasheet.
- Display/camera domain: independently switchable where supported.
- RF/modem domain: transient-capable rails designed around radio transmit bursts.
- Audio/amplifier domain: noise-aware supply strategy.
- Sensor domain: low-noise and low-power operation.
- USB/auxiliary domain: protection and current limits appropriate to the final design.

## Safety and control
- Battery protection against overcharge, over-discharge, overcurrent and short circuit.
- Temperature sensing at appropriate battery and board locations.
- Input overvoltage, ESD and connector protection.
- Defined power sequencing, reset behavior and brownout handling.
- Fuel gauging and calibrated state-of-charge reporting.
- Hardware thermal shutdown paths independent of normal OS operation.
- Safe charging behavior when the phone is off or the OS has crashed.

## Calculations required before component selection
For every rail, record nominal voltage, allowed tolerance, continuous current, peak current, transient duration, ripple/noise limit, startup sequence, shutdown sequence and load-switch behavior. Calculate battery runtime from measured workload power, not marketing estimates.

## Battery policy
Cell chemistry, capacity, series/parallel arrangement, mechanical format and charging rate remain TBD. Select only certified cells and a protection/charging architecture designed around the cell manufacturer's limits. Prototype battery testing requires appropriate lab equipment and fire-safe procedures.

## Verification
Review power-tree budget, worst-case simultaneous loads, inrush, thermal rise, charging faults, brownouts, battery runtime and shutdown behavior. No numerical rail values are approved yet.

## NEX Studio battery design tool

The Electronics & NEX Mainboard editor now includes a **NEX Phone — Battery & Power Designer** panel. Its calculation module is `js/phone/battery-design.js`.

The panel stores the battery design in the current NEX Studio project as `batteryDesign` and calculates:
- Series/parallel pack nominal voltage, capacity and energy.
- Editable USB input power, charging-power allocation and conversion-efficiency assumptions.
- Estimated pack charge current and per-cell C-rate.
- Basic input-range checks and an optional comparison against a maximum cell charge C-rate entered from the selected cell datasheet.

Initial values are a working model for the current 2S1P investigation, not selected cells or an approved charge profile. The 80% charging allocation and 90% conversion efficiency are editable assumptions. The tool does not simulate thermal behavior, CC/CV taper, cell imbalance, protection ICs, transient response, connector losses or USB-PD negotiation. Its checks are arithmetic/design-entry checks only, not electrical or battery-safety validation.

The cell's permitted charge current must come from the exact manufacturer's datasheet before any charge-rate result can be accepted. No physical battery or charger circuit has been built or tested.
