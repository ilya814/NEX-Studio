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
- [ ] Boot ROM/first-stage design
- [ ] Bootloader and secure boot
- [ ] Kernel port and drivers
- [ ] Storage, update and recovery
- [ ] UI, apps and power management

## Phase 5 — Prototype and qualification
- [ ] NEX-SoC verified implementation and silicon/FPGA validation
- [ ] Mainboard prototype bring-up
- [ ] Subsystem integration and system test
- [ ] Battery, charging and thermal safety qualification
- [ ] RF, EMC, cellular and regional regulatory certification
- [ ] Mechanical/environmental reliability qualification
- [ ] Manufacturing test and production readiness

## Important status
The checked items mean a draft design document or initial RTL file exists in the repository. They do **not** mean the design has passed simulation, physical implementation, lab testing, certification or manufacturing.