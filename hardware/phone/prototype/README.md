# NEX Phone — Prototype programme (draft 0.1)

Status: engineering plan only. No physical prototype has been fabricated, assembled or powered on.

## Objective
Build the first original NEX Phone engineering prototype only after the NEX-SoC implementation, interfaces, component datasheets and board design have passed their preceding gates. The prototype is intended to validate the architecture and expose integration risks; it is not a consumer-ready device.

## Prototype strategy
Use staged, independently testable hardware:
1. **SoC validation platform:** verify the NEX-64 RTL and external interfaces in simulation, then on an FPGA or equivalent validation platform. This is a temporary engineering instrument, not the phone's processor or product architecture.
2. **Subsystem evaluation:** evaluate selected power, memory, display, connectivity and sensor components using their datasheets and vendor-supported evaluation methods.
3. **Mainboard EVT-A:** first original NEX mainboard with essential compute, memory, boot storage, power, debug and a limited set of peripherals. Do not populate optional subsystems until the core board is stable.
4. **Mainboard EVT-B:** correct EVT-A defects, integrate remaining phone subsystems and validate mechanical fit, RF coexistence and thermal behavior.
5. **DVT/PVT:** design validation and production validation only after all preceding acceptance criteria and compliance work are complete.

EVT/DVT/PVT names describe proposed engineering stages; they are not claims that any stage has started.

## Entry gates before schematic freeze
- NEX-64 ISA and ABI are reviewed and versioned.
- CPU, memory controller, interrupt/timer, debug and boot interfaces are implemented and verified to a defined level.
- Real components have approved manufacturer datasheets, exact orderable part numbers, package footprints and lifecycle status.
- Power rails, sequencing, peak/average currents and protection limits are calculated from selected components.
- Display, camera, storage and radio interfaces are confirmed against actual component documentation.
- Mechanical envelope, battery removal path, antenna windows and thermal path are reviewed together.
- Schematic, pin map, BOM and PCB stack-up receive independent engineering review.

## First prototype scope
Prioritize a minimal bootable compute platform:
- NEX-SoC implementation or a clearly labelled temporary validation substitute during pre-silicon work.
- Selected RAM and boot flash with documented interface compatibility.
- Reset, clock, debug and recovery access.
- Protected power input and instrumentable power rails.
- Test points for each rail, reset, clocks, boot straps and critical buses.
- A conservative thermal solution and accessible fault-isolation points.

The temporary validation substitute must not be represented as the final NEX processor. The final phone architecture remains based on the original NEX-SoC.

## Engineering outputs
- Approved requirements and traceability matrix.
- Datasheet-backed component register and BOM.
- Schematic, PCB source, fabrication package and assembly package.
- Board revision and serial-number records.
- Bring-up logs, issue tracker and measured test evidence.
- Firmware build hashes, test versions and recovery images.
- Safety, RF, thermal and mechanical reports.

## Stop conditions
Stop power-on or testing immediately for unexpected current draw, smoke/odor, rapid or localized heating, battery swelling, damaged insulation, unstable supply, connector arcing or unexplained rail behavior. Isolate power safely and investigate before any retry. Never bypass battery protection or use an unprotected cell for experiments.

## Current boundary
This document defines a proposed route to a prototype. No parts have been selected as compatible, no PCB files have been released, and no physical build or test is claimed.
