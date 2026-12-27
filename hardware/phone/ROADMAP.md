# NEX Phone — Engineering Roadmap

This roadmap tracks the work required to move from concept to a validated, manufacturable original smartphone. All items begin as **not yet verified** unless evidence is linked.

## Phase 0 — Product definition
- [ ] Target user, use cases and market/region
- [ ] Dimensions, weight, durability and repairability targets
- [ ] Display, camera, audio and sensor requirements
- [ ] Connectivity bands/standards and carrier targets
- [ ] Performance, battery-life and thermal targets
- [ ] Cost, volume and manufacturing constraints

## Phase 1 — System architecture
- [x] Initial phone subsystem map
- [x] Initial system block diagram (interfaces still TBD)
- [x] Interface-control document and clock/reset map (drafts; physical values TBD)
- [x] Power-domain and rail budget (draft; voltages/currents TBD)
- [x] Security threat model and trust boundaries (draft)
- [x] Requirements traceability matrix (draft)

## Phase 2 — NEX-SoC
- [x] Initial NEX-64 architecture draft
- [x] Initial ISA encoding/opcode draft
- [x] Initial microarchitecture draft
- [x] First 64-bit ALU RTL draft
- [x] Resolve initial ISA encoding ambiguities and formalize semantics (draft 0.4; not frozen)
- [x] Define ABI, privilege/exception model and memory map (drafts; implementation pending)
- [x] Draft cache, SRAM, MMU, interrupt and timer architecture (implementation and detailed contracts pending)
- [ ] Define external memory and peripheral interfaces
- [ ] Build assembler, disassembler, simulator and compiler/toolchain path
- [ ] Verify RTL with testbenches, assertions and formal methods
- [ ] Synthesis, timing, power and physical-design feasibility

## Phase 3 — Mainboard and subsystems
- [x] Initial mainboard zoning and topology
- [x] Initial power architecture
- [x] Initial memory architecture
- [x] Initial connectivity/RF architecture
- [x] Initial display/camera architecture
- [x] Initial mechanical/thermal architecture
- [ ] Select real components using verified datasheets
- [ ] Complete schematic, pin mapping and BOM
- [ ] Complete PCB stack-up and layout
- [ ] Complete SI/PI/thermal/RF review

## Phase 4 — Firmware and OS
- [x] Initial boot/OS architecture plan
- [x] Boot ROM/first-stage and verified boot-chain design (implementation pending)
- [x] Bootloader, signed-image manifest, trust chain and rollback/recovery policy (implementation pending)
- [x] Kernel architecture, boot handoff, scheduling, memory isolation and driver model (kernel/driver implementation pending)
- [x] Storage layout, A/B update protocol, data protection and recovery design (implementation pending)
- [x] UI surfaces, system services, app permissions and power-management policy (implementation pending)
- [x] Phase 4 architecture completion record and implementation dependencies

## Phase 5 — Prototype and qualification
### Planning deliverables
- [x] Define staged prototype strategy (EVT-A, EVT-B, DVT, PVT)
- [x] Create datasheet-backed component selection register
- [x] Define staged board bring-up procedure and stop-work conditions
- [x] Create system verification and acceptance matrix
- [x] Create preliminary engineering risk register
### Physical implementation and qualification — not completed
- [ ] NEX-SoC verified implementation and silicon/FPGA validation
- [ ] Mainboard schematic, PCB layout and fabrication package
- [ ] Mainboard prototype fabrication and assembly
- [ ] Mainboard staged power-on and bring-up
- [ ] Subsystem integration and system test
- [ ] Battery, charging and thermal safety qualification
- [ ] RF, EMC, cellular and regional regulatory certification
- [ ] Mechanical/environmental reliability qualification
- [ ] Manufacturing test and production readiness



### Phase 5A — EVT-A engineering definition (in progress)
- [x] Define minimum EVT-A compute-board scope and staged exclusions ([evt-a-scope.md](prototype/evt-a-scope.md))
- [x] Create EVT-A requirement-to-interface matrix ([evt-a-interface-matrix.md](mainboard/evt-a-interface-matrix.md))
- [x] Audit current NEX-64 integration boundary and draft external interface contract ([nex64-external-interface-contract.md](../nex64-external-interface-contract.md))
- [ ] Complete CPU pipeline and executable verification
- [ ] Select and implement SoC interconnect, memory controller and boot controller
- [ ] Freeze clock/reset, debug/recovery and SoC electrical/package contracts
- [x] Partition all motherboard electronics into 17 subsystem groups ([electronics-architecture.md](mainboard/electronics-architecture.md))
- [x] Screen current USB-C PD and multi-cell charger candidates against official TI product data ([usb-c-charging-candidate-review.md](power/usb-c-charging-candidate-review.md))
- [ ] Select exact EVT-A components from official datasheets
- [ ] Capture reviewed EVT-A schematic and release PCB constraints

## Important status
The checked items mean a draft design document or initial RTL file exists in the repository. They do **not** mean the design has passed simulation, physical implementation, lab testing, certification or manufacturing.

## Phase 4 completion boundary
Phase 4 is complete at the **architecture and interface-definition level**. See [phase-4-deliverables.md](firmware-os/phase-4-deliverables.md). These checkmarks indicate documented design deliverables only. They do not mean a bootable OS, boot ROM, production kernel, hardware drivers or signed updater exist or have passed tests.

## Phase 5 status boundary
The Phase 5 planning deliverables are documented, but Phase 5 as a whole is **not complete**. See [prototype/README.md](prototype/README.md), [prototype/component-selection-register.md](prototype/component-selection-register.md), [verification/bring-up-plan.md](verification/bring-up-plan.md), [verification/acceptance-matrix.md](verification/acceptance-matrix.md) and [prototype/risk-register.md](prototype/risk-register.md). No components are approved, no PCB has been fabricated, and no physical tests or certifications are claimed.


## Next-session handoff
Start the next engineering session at [START-HERE.md](START-HERE.md). The next target is the EVT-A mainboard engineering package; this is not yet a physical prototype or completed PCB.
