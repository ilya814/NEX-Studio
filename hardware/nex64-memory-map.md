# NEX-64 Physical Memory Map — draft 0.1

Status: logical address map proposal for a first NEX Phone platform. These are reserved windows, not selected devices or implemented bus decode. Ranges are byte-addressed and inclusive.

## Address space
- Architectural physical address width: 64 bits.
- Little-endian byte order.
- Unmapped accesses must raise a precise access-fault exception.
- Actual installed capacities are board configuration, not implied by reserved windows.

## Proposed physical regions

| Region | Start | End | Purpose | Status |
|---|---:|---:|---|---|
| Boot ROM | 0x00000000_00000000 | 0x00000000_0000FFFF | 64 KiB boot window | Proposed |
| On-chip SRAM | 0x00000000_00010000 | 0x00000000_0004FFFF | 256 KiB early boot/scratch window | Proposed |
| Reserved low | 0x00000000_00050000 | 0x00000000_7FFFFFFF | Future platform allocation | Reserved |
| Main DRAM | 0x00000000_80000000 | 0x00000000_FFFFFFFF | Up to 2 GiB address window | Proposed |
| Peripheral MMIO | 0x00000000_F0000000 | 0x00000000_FFFFFFFF | 256 MiB peripheral window | Proposed |
| High address space | 0x00000001_00000000 | 0xFFFFFFFF_FFFFFFFF | Future expansion | Reserved |

The boot ROM/SRAM sizes are reserved windows, not claims that these capacities exist in silicon. The DRAM window does not define installed capacity.

## MMIO allocation proposal

| Sub-window | Base | Purpose |
|---|---:|---|
| 0xF0000000–0xF000FFFF | Interrupt controller |
| 0xF0010000–0xF001FFFF | Timer and counters |
| 0xF0020000–0xF002FFFF | UART/debug console |
| 0xF0030000–0xF003FFFF | GPIO and pin control |
| 0xF0040000–0xF004FFFF | I2C/SPI controller group |
| 0xF0050000–0xF005FFFF | USB controller |
| 0xF0060000–0xF006FFFF | Storage controller |
| 0xF0070000–0xF007FFFF | Display controller |
| 0xF0080000–0xF008FFFF | Camera controller |
| 0xF0090000–0xF009FFFF | Audio controller |
| 0xF00A0000–0xF00AFFFF | Power/thermal monitor |
| 0xF00B0000–0xF00BFFFF | Security/crypto control |
| 0xF00C0000–0xF00CFFFF | Radio host control |
| 0xF00D0000–0xF00DFFFF | Watchdog/reset control |

This is a reserved allocation map. Register offsets, widths, reset values and privilege rules are not defined.

## Access and boot rules
- Normal memory is cacheable only when region attributes permit it.
- MMIO is device memory and must not be speculatively accessed or reordered outside its defined rules.
- Current ISA defines only aligned 64-bit LOAD/STORE. Byte/halfword/word accesses must be added before practical peripheral drivers can be written.
- Reset vector is proposed at physical address zero in the boot ROM window; SoC reset logic must implement this or specify another vector before RTL freeze.

## Open decisions and release gate
Actual ROM/SRAM implementation, DRAM technology/capacity, MMIO registers, cacheability, DMA/IOMMU, virtual layout, secure memory and reset-vector mechanism remain open. Do not implement a physical bus decoder from this draft alone.