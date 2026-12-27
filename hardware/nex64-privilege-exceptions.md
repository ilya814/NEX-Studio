# NEX-64 Privilege and Exception Architecture — draft 0.1

Status: proposed architecture. Trap entry, privilege enforcement and interrupt hardware are not implemented in current RTL.

## Privilege levels
| Level | Name | Intended software |
|---|---|---|
| U | User | Applications |
| S | Supervisor | Operating-system kernel |
| M | Machine | Firmware, reset and platform control |

M is highest privilege. Lower privilege cannot directly raise its own privilege. Higher-privilege entry occurs only through defined traps/interrupts and return instructions.

## Initial synchronous exception causes
Instruction address misaligned; illegal instruction/reserved encoding; instruction access fault; data load access fault; data store access fault; load/store address misaligned; environment call from U/S/M; breakpoint; privilege violation.

Initial interrupt classes: machine timer, supervisor timer, machine external and supervisor external. Priority and delegation remain TBD.

## Proposed trap state
Machine-level names: mstatus, mepc, mcause, mtval, mtvec, mie, mip, medeleg and mideleg.
Supervisor-level names: sstatus, sepc, scause, stval, stvec, sie and sip.
Exact bit layouts, reset values, write masks and CSR instruction encodings are not assigned. CSR access must be privilege checked.

## Trap entry and return
On a trap, capture the architecturally defined fault PC, record cause and optional fault address, save prior privilege/interrupt state, apply delegation policy, mask interrupts as specified and transfer PC to the selected trap vector. MRET is machine-only; SRET is supervisor-only. Return restores privilege and interrupt state according to the saved trap state.

## SYSTEM opcode draft
SYSTEM uses the R-format low 11-bit funct field as a suboperation. For these no-operand operations rd, rs1 and rs2 must be zero.

| funct value | Mnemonic | Meaning | Privilege |
|---|---|---|---|
| 0x001 | ECALL | Environment-call trap | U/S/M |
| 0x002 | EBREAK | Breakpoint trap | U/S/M |
| 0x003 | MRET | Return from machine trap | M only |
| 0x004 | SRET | Return from supervisor trap | S or higher |
| 0x005 | WFI | Wait for interrupt/event | S or higher; policy TBD |
| 0x006 | FENCE | Order prior memory/device operations before later operations | U/S/M subject to memory policy |

These encodings are a draft contract. Decoder recognition does not mean the CPU implements trap, privilege or memory-order behavior.

## Security and unresolved work
Unknown SYSTEM suboperations trap as illegal. User mode cannot access machine CSRs or execute MRET. Trap handling must be precise: no younger instruction may commit after an accepted synchronous exception. Reset enters M privilege at the defined reset vector. CSR encodings, vector modes, delegation, priority, nested traps, NMI, debug mode, page faults and precise exception implementation remain TBD.