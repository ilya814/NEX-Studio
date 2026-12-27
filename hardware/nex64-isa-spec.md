# NEX-64 Instruction Set Architecture — draft 0.4

Status: encoding contract expanded from draft 0.3. This is still a draft, not a frozen silicon/software contract. RTL execution support is incomplete.

## 1. Architectural state
- 64-bit general-purpose integer registers R0–R31.
- R0 is hardwired to zero; writes are discarded.
- R1–R30 are general-purpose subject to ABI conventions.
- R31 is the link register (LR); CALL writes PC+4.
- SP is ABI alias R30. FP is ABI alias R29. GP is ABI-reserved R28.
- PC is a 64-bit byte address of the current instruction.
- Instructions are 32 bits and instruction addresses are 4-byte aligned.
- Data memory is byte-addressed and little-endian.
- Privilege levels are User (U), Supervisor (S) and Machine (M), subject to the privilege architecture specification.

## 2. Instruction formats
All instructions are exactly 32 bits.

### R format
opcode[31:26] | rd[25:21] | rs1[20:16] | rs2[15:11] | funct[10:0]

For arithmetic, logic, shift and MOVE instructions, funct must be zero in this revision. Opcode selects the operation. Nonzero funct is illegal. RET requires bits [25:11] to be zero and funct zero.

### I format
opcode[31:26] | ra[25:21] | rb[20:16] | immediate[15:0]

The immediate is signed and sign-extended to 64 bits.
- ADDI: ra is destination; rb is source.
- LOAD: ra is destination; rb is base register.
- STORE: ra is source data; rb is base register.
- BEQ/BNE: ra and rb are compared; immediate is signed byte displacement from PC+4.

### J format
opcode[31:26] | displacement[25:0]

Displacement is signed, in bytes, relative to PC+4, and must be divisible by four. Target = PC+4+sign_extend(displacement). JUMP branches; CALL also writes PC+4 to R31.

## 3. Opcode allocation

| Opcode | Mnemonic | Format | Semantics |
|---|---|---|---|
| 000001 | ADD | R | rd = rs1 + rs2 modulo 2^64 |
| 000010 | SUB | R | rd = rs1 - rs2 modulo 2^64 |
| 000011 | MUL | R | rd = low 64 bits of rs1 × rs2 |
| 000100 | DIV | R | signed division; divide-by-zero and signed overflow behavior must trap |
| 000101 | AND | R | rd = rs1 AND rs2 |
| 000110 | OR | R | rd = rs1 OR rs2 |
| 000111 | XOR | R | rd = rs1 XOR rs2 |
| 001000 | LOAD | I | load aligned 64-bit value from base+signed offset into ra |
| 001001 | STORE | I | store 64-bit value in ra at base+signed offset |
| 001010 | ADDI | I | ra = rb + sign_extend(imm16), modulo 2^64 |
| 001011 | BEQ | I | branch if GPR[ra] == GPR[rb] |
| 001100 | BNE | I | branch if GPR[ra] != GPR[rb] |
| 001101 | JUMP | J | PC-relative unconditional branch |
| 001110 | CALL | J | R31=PC+4, then PC-relative branch |
| 001111 | RET | R | PC=R31; all other fields zero |
| 010000 | MOVE | R | rd=rs1; rs2 and funct zero |
| 010001 | SHL | R | logical left shift by rs2[5:0] |
| 010010 | SHR | R | logical right shift by rs2[5:0] |
| 111111 | SYSTEM | R | funct field selects system operation |

## 4. SYSTEM suboperations
SYSTEM uses funct[10:0] as suboperation. For the initial no-operand operations, rd, rs1 and rs2 must all be zero.

| funct | Mnemonic | Meaning |
|---|---|---|
| 0x001 | ECALL | Environment-call synchronous trap |
| 0x002 | EBREAK | Breakpoint synchronous trap |
| 0x003 | MRET | Return from machine trap; M privilege only |
| 0x004 | SRET | Return from supervisor trap; S or higher |
| 0x005 | WFI | Wait for interrupt/event; privilege policy applies |
| 0x006 | FENCE | Order prior memory/device operations before later operations |

Unknown SYSTEM suboperations or nonzero reserved operand fields are illegal. Recognition by the decoder does not mean the CPU implements the operation.

## 5. Memory and control semantics
- LOAD and STORE access 8 bytes and require 8-byte alignment.
- Effective address = GPR[rb] + sign_extend(imm16), modulo 2^64; address-wrap policy must be checked by the address-fault architecture.
- BEQ/BNE compare two registers; their immediate is only the PC-relative branch displacement.
- JUMP/CALL target displacement and BEQ/BNE displacement must be divisible by four. Misaligned targets raise instruction-address-misaligned.
- Invalid opcode/reserved fields, divide by zero, misaligned accesses and privilege violations are synchronous exceptions.
- Memory ordering, atomics, cache maintenance and precise trap behavior are not yet fully implemented.

## 6. ABI and platform contracts
- Register roles, stack alignment and calling convention are specified in nex64-abi.md.
- Privilege/trap state is specified in nex64-privilege-exceptions.md.
- Proposed physical address regions are specified in nex64-memory-map.md.
- Memory hierarchy and external memory remain proposals in nex64-memory-architecture.md.
- The ISA does not yet define byte/halfword/word loads/stores, floating point, vectors, atomics, CSR read/write instructions or a complete assembler syntax.

## 7. Compatibility and verification
This revision defines R-format funct=0 and the initial SYSTEM suboperation values. Existing experimental encoders may need updating. Before freezing the ISA, create a reference simulator and exhaustive decoder tests for every opcode, reserved field, branch boundary, immediate sign extension and SYSTEM privilege case. No silicon compatibility or RTL pass is claimed.
