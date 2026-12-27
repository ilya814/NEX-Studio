# NEX-64 Memory Hierarchy and External Interface — draft 0.1

Status: architecture proposal. No cache, SRAM macro, DRAM controller, PHY, MMU or interconnect is implemented by this document.

## Proposed hierarchy
1. Architectural integer register file: 32 × 64-bit.
2. L1 instruction cache candidate: 32 KiB, 64-byte lines, 2-way set associative.
3. L1 data cache candidate: 32 KiB, 64-byte lines, 2-way set associative.
4. Optional shared L2 candidate: 512 KiB, 8-way set associative.
5. On-chip SRAM for early boot, exception scratch and low-latency buffers.
6. External DRAM for main memory; technology, width, rate and capacity TBD.
7. Boot ROM and non-volatile storage for firmware and user data.

Cache sizes and associativity are exploration targets, not frozen requirements. Area, power, timing and phone workloads must guide selection.

## Cache policy proposal
- Separate L1 instruction and data caches.
- Initial data-cache candidate: write-back, write-allocate.
- Code updates require a defined data-cache clean and instruction-cache invalidate sequence.
- MMIO maps as uncached/device-type and must not be speculatively accessed.
- DMA coherence is not assumed; drivers need explicit cache maintenance and ownership handoff until coherent interconnect support exists.
- Cache line size and maintenance granularity must be consistent across software-visible operations.

## MMU and address translation
- 64-bit virtual address capability is a long-term goal, not a fully specified format.
- Initial implementation should support a documented physical-address subset and a page-based virtual memory design.
- Candidate page size: 4 KiB; page-table geometry and huge pages TBD.
- TLBs are required if translation is implemented; separate instruction/data TLBs are candidates.
- Page permissions must include read/write/execute and privilege controls.
- No virtual memory is implemented until page tables, TLB behavior, page-fault causes, ASID policy and invalidation are specified and tested.

## External memory controller requirements
Memory initialization/training, PHY compatible with selected DRAM, timing/refresh, ECC policy, arbitration among CPU/display/camera/storage/DMA, error reporting, timeout handling, test hooks and reset/low-power behavior are required. No DRAM protocol is selected; LPDDR generation, package, channel width and speed grade remain TBD.

## Interconnect proposal
Use a request/response internal fabric with transaction IDs, privilege attributes and error responses. An initial CPU may use a simpler single-master fabric. DMA peripherals must be explicit bus masters with access control.

## Open decisions and verification
Cache sizes/policies, coherence, MMU geometry, TLB sizes, ASIDs, DRAM standard/PHY, ECC, arbitration QoS and DMA isolation remain open. Verification must cover cache hits/misses, eviction, dirty writeback, ordering, MMIO attributes, page permissions, TLB invalidation, DRAM initialization and concurrent masters.