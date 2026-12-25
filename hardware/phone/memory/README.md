# NEX Phone — Memory and Storage Architecture (draft 0.1)

Status: requirements and topology only. No memory part or bus is selected.

## Memory classes
1. **Working memory (RAM):** volatile memory for running the OS, applications and graphics workloads.
2. **Boot firmware storage:** non-volatile storage for immutable/minimal boot stages and recovery.
3. **System/user storage:** persistent OS, applications, user files and update slots.
4. **Secure non-volatile storage:** protected keys and device identity material, implemented using an appropriate security component or SoC security capability after threat modelling.
5. **Caches and internal SRAM:** on-chip memory designed as part of NEX-SoC, with sizes and coherency behavior defined by the processor architecture.

## NEX-SoC dependencies
Before selecting external memory, NEX-SoC must specify:
- Supported memory controller and protocol.
- Data width, address mapping and maximum supported capacity.
- Clocking, training/calibration and timing constraints.
- Required voltage rails and power-up sequence.
- ECC/parity policy and error reporting.
- Boot source and recovery behavior.
- Package pinout and routing constraints.

## Capacity requirements
RAM and storage capacities remain TBD until OS footprint, application targets, camera/video needs, graphics, update strategy and cost are quantified. Avoid arbitrary capacity promises.

## Reliability and security
Define ECC policy where supported, bad-block handling for flash, wear management, filesystem integrity, encryption-at-rest, secure key storage, verified boot and recovery from interrupted updates.

## Validation
Use vendor models/datasheets, memory timing analysis, boot tests, retention and endurance tests, power-failure tests, thermal characterization and long-duration stress testing.