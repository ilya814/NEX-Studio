# NEX Phone EVT-A — Requirement and interface matrix (draft 0.1)

**Status:** requirements allocation draft. No electrical interface or pinout is frozen.  
**Related scope:** [EVT-A compute-board scope](../prototype/evt-a-scope.md).

## 1. Interface status vocabulary

- **Defined:** semantics and electrical contract are sufficiently specified for implementation.
- **Proposed:** architectural direction exists, but requires review and freeze.
- **Blocked:** a prerequisite (CPU block, controller, package or component) does not exist.
- **TBD:** no defensible value or selection is available yet.
- **N/A for EVT-A:** intentionally excluded from this prototype stage.

## 2. Requirement-to-interface matrix

| ID | Requirement | Endpoints | Required contract fields | Current status | Blocking work |
|---|---|---|---|---|---|
| IF-001 | Instruction fetch | NEX-64 ↔ instruction source | address width, request/response, latency, alignment, reset behavior | Blocked | Complete CPU front end and external instruction-memory interface |
| IF-002 | Working RAM | NEX-64 ↔ RAM controller/device | protocol, address map, data width, clock, timing, training, ECC policy, voltage | Blocked | Memory controller and SoC bus not implemented |
| IF-003 | Boot storage | NEX-64 ↔ non-volatile storage | boot protocol, command set, bus width, frequency, capacity, protection, reset state | Blocked | Boot ROM and boot-device controller not defined |
| IF-004 | SoC internal interconnect | CPU ↔ memory/peripheral targets | transaction model, arbitration, ordering, error response, address decode | Blocked | No bus fabric specification or implementation |
| IF-005 | Clock input | clock source → SoC | frequency, tolerance, jitter/phase noise, amplitude, load, startup | TBD | CPU and memory clock requirements absent |
| IF-006 | Reset | reset supervisor → SoC and peripherals | polarity, assertion/deassertion, minimum pulse, sequencing, reset domains | Proposed | Reset-domain architecture and component choices |
| IF-007 | Debug | external debug host ↔ SoC | transport, pins, voltage, protocol, authentication, halt/trace behavior | Blocked | Debug architecture and debug block absent |
| IF-008 | Recovery/boot straps | board controls → SoC boot logic | sampled pins/registers, default states, timing, secure recovery policy | Blocked | Boot state machine and strap semantics absent |
| IF-009 | Power input | lab supply → board power tree | input range, polarity, current limit, protection and connector | TBD | Board input and rail requirements not selected |
| IF-010 | SoC power rails | power tree → SoC | rail names, min/typ/max, ripple, current, sequencing, ramp and discharge | Blocked | SoC implementation/package and power estimates absent |
| IF-011 | RAM power rails | power tree → RAM | VDD/VDDQ/VPP if applicable, tolerance, sequencing, peak current | Blocked | RAM technology/device not selected |
| IF-012 | Boot-storage rails | power tree → flash | supply range, IO voltage, peak/program current, sequencing | Blocked | Flash part and IO domain not selected |
| IF-013 | Status/test access | SoC/board nets → test points | net name, safe probing method, voltage range, bandwidth, loading | Proposed | Netlist and electrical limits absent |
| IF-014 | Display and touch | SoC ↔ panel/touch | display protocol, lanes, clocks, touch bus, rails, connector | N/A for EVT-A | Later SoC peripheral architecture |
| IF-015 | Camera | SoC ↔ camera module | image data protocol, lane count, clocks, control bus, rails | N/A for EVT-A | Later camera/ISP interface |
| IF-016 | Cellular/RF | SoC ↔ modem/RF | host transport, control, throughput, RF and antenna requirements | N/A for EVT-A | Modem and RF architecture |
| IF-017 | WLAN/BT/GNSS | SoC ↔ radio | host interface, coexistence, clocks, control, RF | N/A for EVT-A | Radio and RF architecture |
| IF-018 | USB-C data/charging | connector ↔ controller/SoC/power | USB roles/speed, PD policy, protection, power-path | N/A for EVT-A | USB controller and power architecture |
| IF-019 | Audio | SoC ↔ codec/amplifier | digital audio format, clocks, control, analog rails | N/A for EVT-A | Audio subsystem design |
| IF-020 | Sensors | SoC ↔ sensor devices | bus, addresses, interrupt levels, voltage and timing | N/A for EVT-A | Sensor selection and SoC peripheral blocks |

## 3. Required interface-control record

Every interface that advances beyond TBD must have a record containing:

1. Interface ID and requirement IDs.
2. Source and destination blocks.
3. Protocol and revision.
4. Signal names and direction.
5. Electrical type and I/O voltage domain.
6. Clock source, rate, tolerance and timing budget.
7. Reset and power sequencing dependencies.
8. Pin assignment and package-ball/pad reference.
9. Pull-up/down and termination requirements.
10. Startup, idle, active, sleep and fault behavior.
11. Error detection and recovery behavior.
12. Official source documents and reviewer approval.

## 4. Pin-planning policy

No physical pin numbers are assigned in this revision. The NEX-64 has no defined package or pad ring. Logical signal names may be reserved in a future pin-planning document, but they must not be presented as package pins until the package and silicon implementation exist.

## 5. Priority order

1. IF-004 internal interconnect and IF-001 instruction fetch.
2. IF-002 working memory and IF-003 boot storage.
3. IF-005 clock and IF-006 reset.
4. IF-007 debug and IF-008 recovery.
5. IF-009 through IF-013 power and test access.
6. Phone peripherals only after the core compute platform is stable.

## 6. Review outcome

This matrix identifies the work and prevents accidental assumptions. It does not establish that the NEX-64 currently exposes any of these interfaces. IF-001 through IF-013 remain blocked, proposed or TBD as individually marked; no board pinout can be released from this document.
