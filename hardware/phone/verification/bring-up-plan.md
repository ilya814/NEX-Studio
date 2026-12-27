# NEX Phone — Engineering bring-up procedure (draft 0.1)

Status: procedure draft only. It has not been executed. This is not a substitute for qualified electrical, battery or RF engineering supervision.

## Preconditions
- Approved schematic, PCB revision, assembly drawing and BOM match the physical board.
- Every populated component has a reviewed datasheet and footprint.
- Battery is disconnected for initial board inspection and first power checks.
- Current-limited bench supply settings are derived from the approved power-tree analysis, not guessed.
- Instruments are calibrated/in-date as required; probes and fixtures are rated for the circuit.
- ESD controls, eye protection, emergency power isolation and a safe work area are in place.
- Firmware image and recovery method are identified by version and hash.
- A test operator and reviewer are assigned; all measurements are logged with board serial number.

## Stage 0 — Unpowered inspection
1. Confirm board revision, assembly orientation and component population.
2. Inspect for solder bridges, tombstones, polarity/orientation errors, damaged parts and contamination.
3. Check connector seating, battery retention and mechanical clearances.
4. Perform approved unpowered continuity/resistance checks on rails and critical nets.
5. Compare findings with schematic and assembly records.
**Pass:** no unexplained shorts, assembly defects or mismatches. Otherwise stop and open an issue.

## Stage 1 — Power-path verification without battery
1. Keep battery and optional high-risk subsystems disconnected.
2. Apply only the approved bench input through the documented current limit.
3. Observe input current and each rail in the approved power-on sequence.
4. Check power-good, reset and enable behavior.
5. Power down before changing probes or connections.
**Pass:** every rail remains within its component-datasheet limits, sequencing is correct and measured current is within the approved budget.

## Stage 2 — Clock, reset and debug
- Verify clock frequency, amplitude and startup against the selected device specifications.
- Verify reset assertion/deassertion and reset-domain behavior.
- Confirm debug access and safe recovery entry.
**Pass:** measured waveforms and debug behavior meet the approved interface specifications.

## Stage 3 — Memory and boot
- Validate memory identification, training and retention where applicable.
- Validate boot ROM/first-stage integrity checks and recovery behavior.
- Test corrupted, unsigned and rollback images in a controlled environment.
**Pass:** only authorized images boot; failures enter the documented recovery path without corrupting persistent user data.

## Stage 4 — Subsystem-by-subsystem integration
Add one subsystem at a time: display/touch, storage, USB, audio, sensors, cameras, Wi-Fi/Bluetooth/GNSS and cellular. For each, record supply current, bus errors, temperature, functional behavior and recovery after disconnect/reconnect where supported.
**Pass:** each subsystem meets its own approved datasheet-backed and product-level acceptance criteria.

## Stage 5 — Battery and charging
Only proceed after an independent battery safety review and validated protection design. Use the approved pack, charger configuration, temperature sensing and instrumented fixtures. Verify charging states, thermal limits, fault response, connector behavior and power-path transitions. Do not intentionally create hazardous cell faults on an assembled phone.
**Pass:** all tests meet cell, pack, charger and applicable safety limits with documented margin.

## Stage 6 — System and endurance
- Boot, shutdown, restart, suspend/resume and recovery.
- Calls/data and radio coexistence under approved lab conditions.
- Display, camera, audio, sensor and haptic use cases.
- Update interruption/recovery and storage integrity.
- Thermal steady state and workload transitions.
- Long-duration and repeated-cycle tests with logs.

## Evidence required per test
Test ID, requirement ID, board serial/revision, BOM revision, firmware hash, environment, equipment IDs, procedure revision, raw measurements, pass/fail, anomalies, operator, reviewer and date.

## Stop-work criteria
Unexpected current, out-of-range rail, unstable clock/reset, excessive temperature, battery abnormality, RF exposure concern, damaged connector, smoke/odor or unexplained behavior requires immediate safe shutdown and issue review. Do not repeat a failed test until the cause and safe retest conditions are approved.
