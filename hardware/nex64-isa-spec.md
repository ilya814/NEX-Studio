# NEX-64 Instruction Set Architecture — draft 0.3

Status: first internally consistent ISA draft. This document resolves field-use ambiguities in draft 0.2. It is not yet a frozen hardware/software contract.

## 1. Architectural state

- 64-bit general-purpose integer registers R0–R31.
- R0 is hardwired to zero; writes to R0 are discarded.
- R1–R30 are general-purpose registers.
- R31 is the link register (LR) used by CALL. Software may use it only when it has saved the return address.
- SP is an ABI alias for a general-purpose register. The exact register assignment is reserved for the ABI specification and is not yet frozen.
- PC is a 64-bit byte address of the current instruction.
- FLAGS is architectural status state; exact flag bits and write rules remain to be specified.
- Instructions are 32 bits; instruction addresses must be 4-byte aligned in this draft.
- Data memory is byte-addressed and little-endian.

## 2. Common instruction fields

All instructions are exactly 32 bits.

### R format
`opcode[31:26] | rd[25:21] | rs1[20:16] | rs2[15:11] | funct[10:0]`

Used for register-register arithmetic, logic and register control operations.

### I format
`opcode[31:26] | ra[25:21] | rb[20:16] | immediate[15:0]`

The names `ra` and `rb` deliberately describe operand roles rather than assuming a destination:
- ADDI: ra=destination, rb=source.
- LOAD: ra=destination, rb=base address register.
- STORE: ra=source data register, rb=base address register.
- BEQ/BNE: ra=first compare register, rb=second compare register.
- The immediate is sign-extended to 64 bits.
- For LOAD/STORE, effective address = GPR[rb] + sign_extend(immediate). The access width is 64 bits in this draft.
- For BEQ/BNE, immediate is a signed PC-relative displacement in bytes from PC+4. It must be divisible by 4.

### J format
`opcode[31:26] | displacement[25:0]`

- displacement is a signed 26-bit byte offset relative to PC+4.
- The displacement must be divisible by 4.
- Target = PC + 4 + sign_extend(displacement).
- Reach is approximately ±128 MiB from PC+4.
- JUMP changes PC to the target.
- CALL writes PC+4 to R31 (LR), then branches to the target.
- RET sets PC to the value in R31.

## 3. Initial opcode allocation

| Opcode | Mnemonic | Format | Semantics |
|---|---|---|---|
| 000001 | ADD | R | rd = rs1 + rs2 |
| 000010 | SUB | R | rd = rs1 - rs2 |
| 000011 | MUL | R | rd = low 64 bits of rs1 × rs2 |
| 000100 | DIV | R | signed division; divide-by-zero traps |
| 000101 | AND | R | rd = rs1 & rs2 |
| 000110 | OR | R | rd = rs1 | rs2 |
| 000111 | XOR | R | rd = rs1 ^ rs2 |
| 001000 | LOAD | I | load 64-bit value from effective address into ra |
| 001001 | STORE | I | store 64-bit value from ra at effective address |
| 001010 | ADDI | I | ra = rb + sign_extend(imm16) |
| 001011 | BEQ | I | branch if GPR[ra] == GPR[rb] |
| 001100 | BNE | I | branch if GPR[ra] != GPR[rb] |
| 001101 | JUMP | J | PC-relative unconditional branch |
| 001110 | CALL | J | save PC+4 in R31 and branch |
| 001111 | RET | R | PC = R31; all other fields reserved zero |
| 010000 | MOVE | R | rd = rs1; rs2 and funct reserved zero |
| 010001 | SHL | R | logical left shift by rs2[5:0] |
| 010010 | SHR | R | logical right shift by rs2[5:0] |
| 111111 | SYSTEM | R | system instruction suboperations; funct map TBD |

## 4. Reserved-field rules

An instruction with nonzero reserved fields is illegal. The decoder must not silently reinterpret reserved bits. The exact funct values for R-format operations and SYSTEM suboperations must be assigned in a later revision; until then the opcode table is an architectural mnemonic map, not a complete binary assembler contract.

## 5. Memory and exceptions — initial rules

- LOAD and STORE access 8 bytes.
- Effective addresses must be 8-byte aligned for these 64-bit operations; otherwise raise an alignment exception.
- Invalid opcode, invalid reserved fields, divide by zero, misaligned access and privilege violations are synchronous exceptions.
- Interrupt priority, exception registers, trap entry, return-from-trap and memory ordering are not yet fully specified.
- No virtual memory or cache-coherence contract is frozen in this revision.

## 6. ABI and toolchain work still required

The following must be designed before compiler and OS integration:
- Exact SP register alias and calling convention.
- Argument/return registers, caller/callee-saved registers and stack alignment.
- Function prologue/epilogue and LR preservation rules.
- FLAGS bit definitions and condition semantics.
- SYSTEM funct allocation and privilege checks.
- Exception cause/status/return-address registers and trap return instruction.
- Atomic operations, fences and memory-ordering rules.
- Complete R-format funct encoding and assembler syntax.

## 7. Compatibility warning

This revision clarifies the draft field roles and branch displacement rules. Any earlier experimental encoders or sample binaries may need updating. No silicon compatibility is promised until the ISA is frozen and verified against a reference simulator and RTL decoder.
