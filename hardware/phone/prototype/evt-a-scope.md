# NEX Phone — EVT-A compute-board scope (draft 0.1)

**Status:** engineering scope proposal; not a schematic, PCB, BOM or build instruction.  
**Purpose:** establish the smallest useful first hardware-validation platform without pretending the NEX-64 interfaces are already implemented.

## 1. EVT-A objective

EVT-A is the first staged engineering platform. Its sole objective is to validate the NEX-64 compute foundation and the minimum support circuitry required to power, reset, observe and recover it.

EVT-A is **not** intended to be a complete smartphone motherboard. It deliberately excludes phone peripherals whose interfaces depend on unfinished SoC architecture.

## 2. In-scope functions

| Block ID | Function | EVT-A inclusion | Exit evidence |
|---|---|---|---|
| A-01 | NEX-64 compute endpoint | Required; implementation/package must first be defined | Frozen RTL/netlist or silicon interface, package pinout and electrical limits |
| A-02 | Clock source and clock distribution | Required after clock requirements are frozen | Datasheet-backed frequency, tolerance, startup and loading analysis |
| A-03 | Reset and boot-state control | Required | Reset sequencing, polarity, timing and safe default states specified |
| A-04 | Working memory | Required for a useful software boot; exact technology TBD | Controller, protocol, topology, timing and device selected |
| A-05 | Non-volatile boot storage | Required unless a separately justified ROM-only boot path is approved | Boot protocol, capacity, protection and recovery behavior specified |
| A-06 | Power input and regulation | Required; staged lab input first | Rail tree, current limits, sequencing and protection reviewed |
| A-07 | Debug and recovery access | Required | Defined debug transport, pin behavior, security policy and recovery procedure |
| A-08 | Test points and measurement access | Required | Test-point list tied to schematic nets and bring-up procedures |
| A-09 | Board identification | Recommended | Revision/serial identification and traceable BOM/firmware pairing |

## 3. Explicitly out of scope for EVT-A

- AMOLED display and touch controller.
- Cameras and camera power/data interfaces.
- Cellular modem, RF front end, SIM/eSIM and antennas.
- Wi-Fi, Bluetooth and GNSS radio subsystem.
- Audio codec, amplifiers, microphones and speakers.
- Motion, proximity, ambient-light and other phone sensors.
- Haptics, buttons and final enclosure integration.
- Final removable battery pack and 65 W charging implementation.

These remain in the product architecture and later integration stages. Exclusion from EVT-A does not remove the approved product targets.

## 4. Proposed logical topology

```mermaid
flowchart LR
  PWR[Current-limited lab input] --> PM[EVT-A power tree]
  PM --> SOC[NEX-64 compute endpoint]
  PM --> RAM[Working memory]
  PM --> BOOT[Boot storage]
  CLK[Clock source] --> SOC
  RST[Reset / boot control] --> SOC
  SOC <--> RAM
  SOC <--> BOOT
  DBG[Debug / recovery] <--> SOC
  SOC --> TP[Test points / status]
```

This is a functional topology only. It does not assert a bus type, voltage, pin assignment, component or physical connection.

## 5. EVT-A build gates

1. **G0 — Architecture gate:** ISA, ABI, exception model, memory map and external bus contract are internally consistent.
2. **G1 — Compute gate:** CPU implementation has reproducible simulation evidence; package and electrical implementation path are defined.
3. **G2 — Memory/boot gate:** exact RAM and boot-storage parts are selected against implemented controller capabilities and official datasheets.
4. **G3 — Power gate:** every rail and sequencing dependency is derived from selected component limits; independent review completed.
5. **G4 — Schematic gate:** every symbol pin maps to a verified package pin; power, reset, clock and debug nets reviewed.
6. **G5 — PCB gate:** stack-up, constraints, layout, DRC/ERC and SI/PI reviews complete.
7. **G6 — Assembly gate:** fabrication and assembly records match the approved revision and BOM.

No gate is currently claimed passed.

## 6. Current blockers

- The present pipeline top connects fetch, IF/ID and hazard/forwarding control only; decode, execute, memory and writeback are not integrated.
- No complete SoC top-level bus or external memory controller exists.
- No boot ROM implementation or defined boot-flash protocol exists.
- No package, pad ring, I/O bank voltage, pinout or electrical limits exist for a physical NEX-64.
- No exact RAM, boot flash, clock, reset or power components are approved.
- No complete power tree or board-level current budget exists.

## 7. Definition of an EVT-A-ready schematic

A schematic may be called EVT-A-ready only when every populated component has an exact manufacturer part number, official datasheet, verified symbol-to-package mapping, electrical operating range, power/clock/reset requirements and reviewed interconnect. A conceptual diagram or generic symbol does not meet this definition.

**Current result:** EVT-A scope is defined; the electrical design remains blocked by the compute-interface and component-selection gates.
