# NEX Phone — Design Freeze Checklist (draft 0.1)

Use this checklist before schematic freeze, PCB release, prototype assembly and any major revision. An unchecked item blocks the relevant gate unless a named reviewer records an approved exception.

## Requirements and architecture
- [ ] Product requirements have unique IDs, measurable acceptance criteria and owners.
- [ ] Target regions, cellular bands, regulatory scope and carrier requirements are defined.
- [ ] Block diagram, interface-control documents, clocks, resets and power domains are versioned.
- [ ] All TBD interfaces affecting pinout, routing, package or power are resolved.

## NEX-64 readiness
- [ ] ISA and ABI version are reviewed and frozen for this hardware revision.
- [ ] Decoder, execution, memory, interrupt, timer and privilege behavior are implemented to the required scope.
- [ ] RTL lint, simulation, assertions, regression and formal checks have reviewed results.
- [ ] Synthesis, timing, power, clock-domain crossing and physical feasibility are reviewed.
- [ ] Boot/debug/recovery interface and test access are documented.
- [ ] FPGA or silicon validation evidence is attached where required.

## Components and BOM
- [ ] Every component has an exact manufacturer part number and official datasheet revision.
- [ ] Absolute maximum and recommended operating conditions are reviewed.
- [ ] Pinout, footprint, package, land pattern and orientation are independently checked.
- [ ] Rail voltage, sequencing, startup, peak current and thermal limits are checked.
- [ ] Lifecycle, sourcing, approved alternates and traceability are documented.
- [ ] Software/firmware support and licensing are reviewed.

## Power and battery
- [ ] Rail tree and load budget include startup, peak and simultaneous-load cases.
- [ ] Protection, fault response, monitoring and power sequencing are documented.
- [ ] Battery cell and pack specifications are approved by a qualified reviewer.
- [ ] Charger limits, USB-PD behavior, connector ratings and thermal limits are validated.
- [ ] Removable pack retention, keying, contact protection and temperature sensing are reviewed.
- [ ] Safe test procedure and emergency isolation are approved.

## PCB, RF and mechanical
- [ ] Schematic/ERC and PCB DRC are clean or exceptions are signed.
- [ ] Stack-up, impedance, return paths, decoupling and high-speed routing are reviewed.
- [ ] SI/PI, thermal and RF analyses are complete for the relevant gate.
- [ ] Antenna clearances and metal enclosure isolation/windows are reviewed.
- [ ] Display, camera island, battery access, buttons, speakers and connectors fit the mechanical stack.
- [ ] Test points, debug access, rail monitoring and manufacturing test access are adequate.

## Firmware and security
- [ ] Boot chain, key provisioning, signed images and rollback behavior are specified.
- [ ] Recovery path and interrupted-update behavior are defined.
- [ ] Debug access policy and production lock-down are reviewed.
- [ ] Security review has no unresolved critical finding.

## Release package
- [ ] Schematic, PCB source, fabrication outputs and assembly outputs are revision-matched.
- [ ] BOM, approved alternates, assembly drawings and fabrication notes are complete.
- [ ] Bring-up procedure, test reports and acceptance matrix are revision-matched.
- [ ] Open risks, waivers and deviations have owners and approval.
- [ ] Independent reviewers have signed the release.

## Gate decision
- Gate: Schematic freeze / PCB release / EVT assembly / DVT / PVT
- Hardware revision:
- Decision: Blocked / Approved with exceptions / Approved
- Exceptions and expiry:
- Responsible engineer:
- Independent reviewer:
- Date:
