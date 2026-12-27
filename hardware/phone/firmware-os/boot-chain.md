# NEX Phone boot chain — draft 0.2

Status: architecture contract only. No NEX-64 boot ROM or bootable firmware exists yet.

## Security goals
- Execute only authenticated boot stages after the immutable reset stage.
- Bind every image to a hardware target, image type and compatible minimum boot version.
- Prevent downgrade below a monotonic security version once hardware-backed rollback storage exists.
- Fail closed: invalid signatures, malformed lengths, unsupported versions and out-of-range addresses never execute.
- Keep recovery entry available without disabling signature verification.

## Proposed stages
1. **Mask ROM (immutable):** reset entry, minimal clock setup, select an approved boot source, read a bounded first-stage image into protected SRAM, validate its manifest and signature using a ROM trust anchor, then transfer control.
2. **Stage 1 loader:** initialize SRAM/DRAM controller and essential clocks; establish a minimal watchdog and timer; locate the signed second-stage image.
3. **Verified bootloader:** verify kernel, device-tree/platform description and initramfs as a single signed boot set; validate load ranges and entry point; record boot attempt; hand off a versioned boot-info structure.
4. **Kernel:** validate boot-info again, establish exception vectors, memory protection and timer, initialize console and core drivers, mount verified system volume, start init.
5. **Userspace:** launch system services, security broker, power manager, UI shell and applications.

## Image manifest (wire format to be frozen)
- magic and manifest format version
- image type and hardware/SoC compatibility ID
- image length and load address constraints
- entry-point offset
- cryptographic hash algorithm identifier and digest
- signature algorithm/key identifier and signature
- security version / rollback index
- optional dependency hashes for kernel, platform description and initramfs

All integer fields must have defined endianness and checked arithmetic. The parser must reject integer overflow, truncated fields, overlapping ranges and images outside the permitted memory map.

## Trust and key lifecycle
- Production root public key is provisioned in immutable ROM or a one-time-programmable trust store.
- Development keys are separate and must not be accepted by production devices.
- Key rotation requires a root-authorized key manifest and an auditable recovery path.
- Private signing keys never ship in the phone or source repository.
- Debug unlock is an explicit lifecycle transition and must erase or protect user data before allowing unsigned boot.

## Boot failure and recovery
- A failed candidate slot increments a bounded boot-attempt counter.
- After the configured failure threshold, select the last known-good signed slot or signed recovery image.
- Recovery may reinstall signed images but cannot bypass signature, compatibility or rollback checks.
- Persist a compact reason code and stage identifier for diagnostics; never log secret key material.

## Handoff contract
Boot-info contains version/size, memory map, chosen boot slot, image digests, hardware revision, boot reason, timer frequency, entropy availability and validated platform data pointer/length. Kernel validates every pointer and length before use.

## Open hardware dependencies
ROM size, SRAM reservation, boot-source controller, OTP/eFuse mechanism, hardware crypto accelerator, secure counter, DRAM initialization sequence and reset vector remain TBD. This document is not a production secure-boot implementation.
