# NEX Phone kernel architecture — draft 0.2

Status: kernel architecture and interfaces; not a bootable kernel.

## Kernel model
Initial target: 64-bit, single-SoC, preemptible, priority-aware kernel with a small privileged core and user-space system services. SMP support is reserved in the interfaces but is not assumed until NEX-64 interrupt, atomic and cache-coherency contracts are verified.

## Kernel responsibilities
- exception/interrupt entry and return, privilege transitions and system calls
- physical memory discovery, page allocator, virtual memory and user/kernel isolation
- scheduler, threads, timers, wait queues and synchronization primitives
- capability-based handles and permission checks
- driver lifecycle and interrupt-safe deferred work
- VFS mount points, block-device abstraction and verified system-image access
- power-state coordination, suspend/resume and watchdog integration
- crash records, diagnostics and controlled reboot/recovery

## Initial boot sequence
1. Validate boot-info and memory map.
2. Establish exception vectors and a minimal panic console.
3. Initialize physical page allocator and kernel virtual map.
4. Initialize interrupt controller and monotonic timer.
5. Start scheduler and kernel worker thread.
6. Enumerate platform devices from signed platform data.
7. Initialize storage and mount read-only verified system image.
8. Start init/system manager in user mode.

## Scheduling contract
Threads have explicit states: NEW, READY, RUNNING, BLOCKED, SLEEPING, TERMINATED. The first implementation may use fixed-priority round-robin queues. Priority inheritance is required for mutexes used across priority levels. Interrupt handlers do minimal acknowledgement and defer work to kernel workers.

## Memory and isolation
- Kernel and user address ranges are disjoint and enforced by MMU page permissions.
- W^X: pages are not simultaneously writable and executable.
- User pointers are validated/copied through checked accessors.
- DMA buffers are explicitly mapped and bounded.
- ASLR, guard pages and stack canaries are production hardening goals.
- Page size, virtual address layout and page-table format must match the final NEX-64 MMU contract.

## System-call policy
System calls use a versioned ABI, validate argument count and pointer ranges, and return explicit negative error codes. User processes cannot access MMIO directly; they request operations through capability-checked driver services.

## Driver framework
Drivers declare compatible device IDs, resource requirements, dependencies, init/shutdown callbacks and power-management callbacks. A driver cannot claim a device until resources and compatibility are validated. DMA and interrupt resources are granted by the kernel.

## Not yet implemented
Context switch assembly, trap entry, page tables, scheduler, syscall dispatcher, VFS, IPC, user process loader and real drivers require a stable ISA, interrupt controller and memory subsystem. No hardware execution is claimed.
