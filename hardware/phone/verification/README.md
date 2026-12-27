# NEX Phone — Verification and Manufacturing Plan (draft 0.2)

Status: plan only. No prototype, lab results, certifications or manufacturing approvals are claimed.

## Detailed Phase 5 procedures
- [Staged prototype programme](../prototype/README.md)
- [Component selection register](../prototype/component-selection-register.md)
- [Staged bring-up procedure](bring-up-plan.md)
- [Verification and acceptance matrix](acceptance-matrix.md)
- [Preliminary engineering risk register](../prototype/risk-register.md)

## Verification layers
### Architecture
- Requirements traceability and interface consistency.
- NEX-SoC ISA specification, assembler/disassembler tests and reference-model tests.
- Microarchitecture verification, formal properties and test coverage.

### RTL and silicon readiness
- Lint, simulation, assertions, formal verification and regression tests.
- Clock/reset-domain crossing analysis.
- Synthesis, timing closure, power estimation and physical-design checks.
- DFT strategy, scan/test access, package and foundry design-rule checks.
- Independent design review before tape-out.

### Board
- Schematic and PCB electrical-rule/design-rule checks.
- Datasheet pinout review and BOM lifecycle review.
- Power integrity, signal integrity, thermal and RF analysis.
- Prototype bring-up with current-limited supplies and staged power-on.
- Test-point coverage, boundary/debug access and fault isolation.

### Phone system
- Boot, suspend/resume, charging and battery safety.
- Display/touch, cameras, audio, sensors and haptics.
- Cellular/Wi-Fi/Bluetooth/GNSS coexistence and performance.
- Security, update/recovery, privacy and long-duration stress tests.
- Mechanical drop, vibration, connector and environmental tests.

## Manufacturing readiness
Requires finalized Gerbers/ODB++, drill files, stack-up, assembly drawings, BOM, pick-and-place, fabrication notes, test fixtures, programming procedure, traceability and quality criteria. Semiconductor fabrication additionally requires a foundry-ready chip design, process design kit, sign-off and manufacturing agreement.

## Release gates
No public claim of a working phone until silicon, board, firmware, radio, safety, thermal and system validation have passed documented acceptance criteria.

## Test execution and release control
- [Test report template](test-report-template.md)
- [Design freeze checklist](../prototype/design-freeze-checklist.md)

Every test remains Not run until an actual test report with raw evidence and reviewer sign-off exists. The checklist is a gate, not evidence that a gate has passed.
