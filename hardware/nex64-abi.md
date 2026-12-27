# NEX-64 Application Binary Interface — draft 0.1

Status: proposed software contract for ISA draft 0.4. No compiler implementation or executable ABI tests exist yet.

## Register convention

| Register | ABI name | Role | Preservation |
|---|---|---|---|
| R0 | zero | Constant zero | Fixed |
| R1 | a0 | Argument 0; primary integer return | Caller-saved |
| R2 | a1 | Argument 1; secondary integer return | Caller-saved |
| R3–R7 | a2–a6 | Integer arguments 2–6 | Caller-saved |
| R8–R15 | t0–t7 | Temporaries | Caller-saved |
| R16–R27 | s0–s11 | Saved registers | Callee-saved |
| R28 | gp | Global pointer, reserved | Reserved |
| R29 | fp | Frame pointer; otherwise saved register | Callee-saved |
| R30 | sp | Stack pointer | Callee-saved |
| R31 | lr | Link register written by CALL | Caller-saved |

## Calling convention
- Integer/pointer arguments 0–6 use R1–R7. Further arguments use stack slots in increasing order.
- Integer return values use R1 and optionally R2.
- CALL writes PC+4 to R31. A non-leaf function must preserve its incoming LR before another CALL.
- The callee restores modified R16–R27 and R30 before return.
- R1–R15 may be clobbered by a called function. R28 is reserved for runtime/global-pointer use.
- R0 always reads as zero.

## Stack and data layout
- Stack grows toward lower addresses; SP (R30) points to the lowest address of the allocated stack area.
- SP is 16-byte aligned at public call boundaries.
- A function restores SP before return.
- Byte order is little-endian. Integer and pointer registers are 64-bit.
- Scalar widths follow conventional 8/16/32/64-bit signed and unsigned types.
- 64-bit scalar alignment is 8 bytes; stack alignment is 16 bytes.
- Floating-point/vector ABI, aggregate layout, variadic calls, TLS and unwind format remain TBD.

## Privilege and system calls
User applications request kernel services with ECALL. The kernel validates arguments and pointers. User code may not execute MRET. Privilege behavior is specified in nex64-privilege-exceptions.md.

## Open items and verification
ELF relocations, syscall numbers, dynamic linking, floating-point/vector calling convention and debug format remain open. Before claiming ABI compatibility, implement assembler/disassembler support, compile calling-convention tests, inspect prologues/epilogues and run caller/callee preservation tests in a reference simulator and RTL.