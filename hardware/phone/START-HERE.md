# NEX Phone — Start Here (handoff for the next build session)

**Repository:** ilya814/NEX-Studio  
**Branch:** main  
**Project:** original NEX Phone using the NEX-64 processor architecture  
**Current stage:** Phase 5 — Prototype and qualification preparation  
**Purpose:** the next work session should start engineering the phone immediately, without asking the user to repeat the project history.

## 1. Next-session instruction

Begin with **Phase 5A: turn the current phone architecture into a component-backed, reviewable first-mainboard design**.

Do not restart brainstorming or repeat the completed architecture documents. Read this file and the linked source documents, then continue with the first concrete engineering deliverable:

1. Audit the existing NEX Phone subsystem and NEX-64 RTL files.
2. Establish the exact minimum EVT-A mainboard scope and its interface requirements.
3. Identify which interfaces are blocked by incomplete NEX-64 implementation.
4. Create a requirement-to-interface matrix for the EVT-A board.
5. Start the actual schematic-level design in NEX Studio's electronics project only where exact component datasheets and pinouts support it.
6. Maintain an explicit TBD list for every unselected component, voltage, pin, timing value, connector and footprint.
7. Do not invent component compatibility, pinouts, rail voltages or electrical values. If an actual component is needed, research official manufacturer datasheets before recording it as a candidate.
8. Keep the NEX-64 as the intended phone processor. An FPGA may be used only as a temporary validation tool, never as the phone's final processor.

The first board should be a minimal compute/bring-up board, not an attempt to fit every phone feature onto the first revision. Prioritize processor, RAM, boot storage, clock/reset, protected power, debug/recovery and test points. Display, camera, cellular, Wi-Fi, audio and sensors can be staged after core compute is stable.

## 2. User-approved product requirements

These are the current recorded design targets. Do not silently change them.

| Feature | Approved direction / target |
|---|---|
| Phone identity | Original NEX Phone; own processor and motherboard architecture |
| Processor | Original NEX-64, 64-bit |
| Display size | 6.6-inch diagonal full rectangle |
| Display resolution | 1080 × 2340 target |
| Display technology | AMOLED target |
| Display refresh | Up to 120 Hz target |
| Battery energy class | 6000 mAh single-cell-equivalent, approximately 23.1 Wh at the 3.85 V reference |
| Charging input | Up to 65 W USB-C input target |
| Battery serviceability | Removable without motherboard disassembly |
| Battery hot-swap | Not required initially; assume phone powered off before removal |
| Battery topology | 2S is a candidate to investigate, not frozen |
| Rear camera design | One large integrated camera island |
| Exterior direction | Black titanium appearance, mostly matte/satin with subtle metallic grain; exact finish not frozen |
| Development platform | Browser-based NEX Studio; no Raspberry Pi, Arduino or existing smartphone mainboard as the phone's core |

The display target is not a selected panel. Battery capacity is an energy-class target, not a final pack voltage/Ah label. The 65 W target is maximum USB input, not guaranteed cell charging power.

## 3. Existing architecture and design records

### Phone architecture
- hardware/phone/README.md
- hardware/phone/system-block-diagram.md
- hardware/phone/ROADMAP.md
- hardware/phone/mainboard/README.md
- hardware/phone/memory/README.md
- hardware/phone/connectivity/README.md
- hardware/phone/display-camera/README.md
- hardware/phone/mechanical-thermal/README.md

### Power and battery
- hardware/phone/power/README.md
- hardware/phone/power/power-architecture.md
- hardware/phone/power/battery-pack-spec.md
- hardware/phone/power/references.md

Battery design, battery protection and power-budget calculator modules exist in NEX Studio, but are engineering calculators and data models. They do not prove a safe physical circuit.

### Phase 4 firmware/OS architecture
- hardware/phone/firmware-os/phase-4-deliverables.md
- hardware/phone/firmware-os/boot-chain.md
- hardware/phone/firmware-os/kernel-architecture.md
- hardware/phone/firmware-os/driver-model.md
- hardware/phone/firmware-os/storage-update-recovery.md
- hardware/phone/firmware-os/ui-and-services.md

Phase 4 is complete at architecture/design level only. There is no bootable NEX Phone OS yet.

### Phase 5 prototype and verification
- hardware/phone/prototype/README.md
- hardware/phone/prototype/component-selection-register.md
- hardware/phone/prototype/risk-register.md
- hardware/phone/prototype/design-freeze-checklist.md
- hardware/phone/verification/README.md
- hardware/phone/verification/bring-up-plan.md
- hardware/phone/verification/acceptance-matrix.md
- hardware/phone/verification/test-report-template.md

These are preparation and control documents, not test results. No physical prototype exists.

## 4. NEX-64 current implementation boundary

Important source files:
- hardware/nex64-isa-spec.md — ISA draft 0.4, not frozen.
- hardware/nex64-abi.md — ABI draft 0.1.
- hardware/nex64-privilege-exceptions.md
- hardware/nex64-memory-map.md
- hardware/nex64-memory-architecture.md
- hardware/nex_isa_pkg.sv
- hardware/nex_alu.sv
- hardware/nex_register_file.sv
- hardware/nex_decoder.sv
- hardware/nex_address_unit.sv
- hardware/nex_cpu_datapath.sv
- hardware/nex_pipeline_control.sv
- hardware/nex_fetch_unit.sv
- hardware/nex_pipe_if_id.sv
- hardware/nex_pipe_id_ex.sv
- hardware/nex_pipe_ex_mem.sv
- hardware/nex_pipe_mem_wb.sv
- hardware/nex_forwarding_unit.sv
- hardware/nex_load_store_unit.sv
- hardware/nex_cpu_pipeline_top.sv
- hardware/README.md

The CPU is not complete. Pipeline registers and control blocks exist, but later execution stages are not fully connected. Multiply/divide execution, complete branch/CALL/RET/writeback behavior, memory interface integration, traps/privilege enforcement, MMU, interrupts and timers remain incomplete. The register-file testbench exists but has not been run. No HDL compile, simulation or synthesis has been completed in the recorded environment.

Before claiming an RTL or processor milestone, run an HDL toolchain (e.g. Icarus Verilog or Verilator plus appropriate tests) and record actual results. Do not say tests passed unless they were executed.

## 5. Hard blockers before an electrically meaningful PCB

- ISA/ABI and CPU implementation must be stable enough to define memory, boot and peripheral interfaces.
- Exact RAM and boot flash parts, their datasheets and controller timing must be selected.
- Exact SoC implementation/package and I/O voltage requirements are not defined.
- No production PMIC, regulator, USB-C/PD controller, charger, protection IC, battery cell or connector has been selected.
- No display panel, touch controller, camera module, cellular modem, RF front-end or antenna has been selected.
- No complete schematic, pin map, PCB stack-up/layout, Gerbers or assembly package exists.
- No physical measurements, board bring-up, RF/EMC, battery safety or environmental tests exist.

Do not bypass these blockers by guessing. Build a reviewable design incrementally and clearly distinguish conceptual blocks from electrically specified circuits.

## 6. Required working style

- Communicate with the user in Dutch and address them as sir.
- Make actual repository changes when asked to begin; do not merely describe what the user could do.
- Preserve existing working NEX Studio features and avoid unrelated refactors.
- Prefer substantial, coherent implementation in each work session.
- Do not ask the user to repeat known approved decisions.
- Ask only when a genuinely unresolved user decision blocks engineering.
- Record design changes in the relevant files and update the roadmap.
- Keep a clear distinction between: concept, candidate, datasheet-reviewed, approved, implemented, simulated, physically tested and certified.
- Never mark an item complete based only on writing a document.
- Do not claim physical compatibility, successful tests, a working phone or certification without evidence.

## 7. Definition of the next deliverable

The next session should produce a concrete **EVT-A mainboard engineering package**, starting with:
- scoped block diagram for EVT-A;
- interface and pin-requirement matrix;
- SoC-to-memory/boot/debug interface contract;
- component candidates with official datasheets where available;
- explicit open-items and dependency list;
- schematic capture only for blocks whose component selection and electrical constraints are sufficiently grounded.

If a complete mainboard cannot yet be responsibly drawn, the session must finish the highest-priority prerequisite (NEX-64 verification/toolchain or a specific interface contract) and state exactly what is now unblocked. Do not fabricate a pretend-complete schematic.

**Next-session starting point: open this file, inspect current repository state, then begin Phase 5A engineering work.**
