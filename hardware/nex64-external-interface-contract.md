# NEX-64 — External interface contract for EVT-A (draft 0.1)

**Status:** architectural contract proposal only; not a frozen SoC specification.  
**Purpose:** define the minimum decisions needed before selecting RAM, boot flash, clock/reset devices or creating a physical mainboard pinout.

## 1. Current implementation audit

The repository currently contains a 64-bit ISA draft, ABI draft, privilege/exception draft, memory-map draft, memory-architecture draft and experimental RTL blocks. The current `nex_cpu_pipeline_top.sv` integrates the fetch unit, IF/ID register and hazard/forwarding control boundary. Later decode, execute, memory and writeback stages remain external interfaces.

The current RTL therefore does not expose a complete, usable SoC memory/peripheral bus. The fetch unit has an instruction address/request boundary, but that is not a complete memory protocol: there is no defined response-valid/ready contract, wait-state policy, cache interface, error response or arbitration contract in the current top-level.

No package pins, pad ring, I/O voltage banks, physical clock requirements or electrical limits are defined.

## 2. Proposed top-level functional boundaries

A future NEX-64 SoC integration should separate these interfaces:

| Boundary | Purpose | Required before board design |
|---|---|---|
| Instruction/data memory system | Connect CPU/cache to memory hierarchy | Transaction protocol, address width, data width, ordering and error semantics |
| Boot storage controller | Read immutable first-stage code and recovery image | Boot medium, protocol, reset-state behavior and controller implementation |
| External RAM controller | Access volatile system memory | Selected memory standard, PHY/controller, training and timing |
| Low-speed peripheral fabric | Timers, UART/debug, GPIO and control devices | Bus protocol, address decode, interrupts and clock/reset domains |
| Debug/trace | Development, diagnostics and recovery | Transport, authentication, access policy and electrical pins |
| Clock/reset/power control | Start and safely stop compute domains | Clock tree, reset sequencing, rail dependencies and power states |

These are architectural boundaries, not claims that the blocks exist in RTL.

## 3. Interface decisions required

### 3.1 System interconnect
The SoC architecture must choose and document a transaction protocol before any memory or peripheral controller can be connected. At minimum define:
- address width and physical address semantics;
- data width, byte enables and alignment behavior;
- request/response handshake and backpressure;
- read/write ordering and fence semantics;
- transaction IDs or a strict single-outstanding rule;
- arbitration and starvation policy;
- access faults, bus errors and timeout behavior;
- reset behavior for in-flight transactions.

**Status: TBD.** No bus protocol is selected in this draft.

### 3.2 Working memory
The existing memory architecture document describes cache/MMU proposals, not a completed external memory controller. Before selecting RAM, define:
- memory technology and supported device topology;
- controller and PHY boundary;
- bus width, rank/channel topology and address mapping;
- clocking, training/calibration and refresh behavior where applicable;
- ECC/parity policy;
- reset, initialization and failure behavior;
- package and routing constraints.

**Status: blocked.** No RAM device or interface is approved.

### 3.3 Boot storage
The boot chain needs a real, implementable first-stage source. Before selecting a flash device, define:
- boot source sampled at reset and its secure default;
- supported protocol and controller;
- bus width, maximum clock and timing mode;
- capacity and partition layout;
- read-only/lock behavior for immutable boot code;
- image authentication and recovery path;
- behavior when the primary image is absent, invalid or interrupted.

**Status: blocked.** No boot flash protocol or controller is defined. Do not assume SPI NOR, eMMC, UFS or another medium without an explicit architecture decision and controller support.

### 3.4 Clock and reset
The SoC clock/reset specification must state:
- required reference clock(s), frequency and tolerance;
- internal clock generation/PLL assumptions;
- clock-domain crossings and reset domains;
- reset polarity, assertion and release sequence;
- minimum reset pulse and startup timing;
- behavior when a clock fails or a rail is not power-good.

**Status: blocked/TBD.** No oscillator or reset component can yet be selected responsibly.

### 3.5 Debug and recovery
A minimum development platform needs a recoverable path that does not depend on a working display or phone OS. Define:
- debug transport and physical pins;
- boot log/console path;
- halt, single-step, register and memory access policy;
- secure lifecycle restrictions for production devices;
- immutable recovery entry and image authentication;
- recovery behavior after corrupted storage or interrupted update.

**Status: blocked.** The current design has no implemented debug module or finalized recovery interface.

## 4. Provisional EVT-A external boundary

The following is a list of *required functions*, not assigned pins:

| Logical group | Minimum signals/functions | Electrical details |
|---|---|---|
| Clock | Reference clock input or defined clock source | TBD |
| Reset | Reset input and optional reset-status output | TBD |
| Power | Every required SoC rail and ground return | TBD from implementation |
| Memory | Controller-defined RAM signals | TBD after memory standard/controller selection |
| Boot | Controller-defined boot-storage signals and boot-mode selection if needed | TBD |
| Debug | Selected debug transport plus console/log path | TBD |
| Status | Optional boot/error status | TBD |
| Test | Access to critical rails, reset, clocks and selected bus activity | TBD after schematic/netlist |

Do not turn this logical list into a connector pinout until the SoC pad ring and selected components are known.

## 5. Required implementation sequence

1. Complete and verify the CPU pipeline, including decode, execute, memory and writeback.
2. Resolve the ISA/ABI details that affect traps, memory ordering, privilege and boot.
3. Specify the SoC interconnect and a minimal memory-mapped peripheral model.
4. Implement and verify the boot path and a debug/console mechanism.
5. Choose a working-memory standard and implement its controller/PHY boundary.
6. Choose boot storage supported by the implemented controller.
7. Define clock/reset and all power domains from the actual implementation.
8. Define the SoC package/pad ring and electrical I/O requirements.
9. Only then select exact board-level RAM, flash, clock, reset and power components and capture the schematic.

## 6. Freeze criteria

This contract may be promoted from draft only when:
- every bus has a protocol/version and verified transaction semantics;
- memory and boot controllers have RTL and repeatable tests;
- clock/reset requirements are quantified;
- debug and recovery are implemented and security-reviewed;
- SoC pad/pin mapping and I/O electrical limits are documented;
- all external component selections are checked against official datasheets.

## 7. Non-claims

No external NEX-64 bus is implemented or frozen by this document. No RAM, flash, oscillator, reset IC, debug connector, package or PCB component is selected. No simulation, synthesis, timing closure or physical test is claimed.
