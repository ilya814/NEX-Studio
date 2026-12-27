# NEX Phone storage, updates and recovery — draft 0.2

Status: design specification. No storage controller, filesystem or updater is implemented.

## Storage layout (logical; sizes TBD)
- Boot control metadata: redundant, checksummed records with generation counters.
- Slot A and Slot B: independently signed boot sets.
- User data: encrypted volume, separate from system slots.
- Recovery: small signed recovery environment or immutable recovery entry.
- Diagnostics: bounded, privacy-filtered crash and update logs.

## A/B update protocol
1. Download into the inactive slot only.
2. Verify package signature, device compatibility, image hashes, lengths and rollback index before activation.
3. Write all payloads; flush and read back critical metadata.
4. Atomically mark the candidate slot pending using redundant metadata records.
5. Reboot; bootloader verifies the complete boot set.
6. Kernel health service marks the slot successful only after defined health checks.
7. If the candidate fails or does not confirm, bootloader reverts to last known-good slot.

Power loss at every write boundary must leave either the previous valid slot or a fully verifiable candidate. Update metadata must be journaled or dual-recorded; never trust a partially written flag.

## Data protection
- User data encryption uses a hardware-backed device key when available, with per-volume key derivation.
- Keys are never stored as plaintext in logs or ordinary configuration files.
- Factory reset destroys or rotates the data-encryption key, not merely file references.
- Recovery tools require explicit authorization for destructive operations.

## Filesystem requirements
The initial system volume is read-only and integrity-verified. User data uses a journaled or copy-on-write filesystem selected after storage-media evaluation. The filesystem must define flush/barrier semantics and recover safely after sudden power loss.

## Update security
Packages are signed; transport encryption alone is not sufficient. Enforce anti-rollback, hardware compatibility, dependency checks, free-space checks, battery/thermal preconditions and interrupted-update recovery. Cellular data use and metered-network policy are user-configurable.

## Open decisions
Storage medium, capacity, controller, filesystem, encryption engine, secure key store, RPMB/monotonic counter availability and partition sizes require actual component selection.
