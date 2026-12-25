# NEX-64 RTL hardware blocks

Status: early RTL implementation, not yet simulated or synthesized. These files do not represent a fabricated or physically validated processor.

## Implemented RTL

| File | Function | Current status |
|---|---|---|
| nex_isa_pkg.sv | Opcode constants, architectural widths, sign extension | Draft 0.3 |
| nex_alu.sv | 64-bit arithmetic, logic and shifts | RTL present; verification pending |
| nex_register_file.sv | 32 x 64-bit GPRs, two combinational read ports, one synchronous write port; R0 hardwired zero | RTL present; testbench present, not run |
| nex_decoder.sv | Initial opcode/control decoder | Partial; SYSTEM and full funct contract pending |
| nex_address_unit.sv | PC+4, effective address and relative branch target | RTL present; verification pending |
| tb_nex_register_file.sv | Basic register-file testbench | Written; simulation result not yet known |

## Decoder limitations

The decoder currently recognizes MUL and DIV and exposes separate control signals, but the multiply/divide execution units are not implemented. MOVE is exposed as its own control signal and requires a datapath selection path in the future CPU top-level. SYSTEM remains illegal until its suboperation encoding is specified. The R-format funct field is still reserved by ISA draft 0.3.

## Missing before a complete CPU

- CPU top-level connecting fetch, decode, execute, memory and writeback.
- Instruction fetch interface and instruction memory.
- Data memory controller and defined bus protocol.
- Register/ALU operand muxes and writeback selection.
- Pipeline hazard detection, forwarding, stalls and flushes.
- Branch/jump PC control and CALL link-register writeback.
- Load/store alignment exception propagation.
- Multiply and divide execution units.
- Privilege checks, interrupt and trap controller, SYSTEM instructions.
- Shared control-signal package and complete ISA encoding contract.
- Automated simulation, lint, synthesis and formal verification.

## Testbench

A basic register-file testbench is provided in tb_nex_register_file.sv. It checks an ordinary register write/read, R0 read-as-zero, ignored writes to R0 and access to R31. It has not been executed in a simulator in this work session. Do not treat the test as a passing verification result until a simulator run confirms it.

## Compile dependency order

1. nex_isa_pkg.sv
2. nex_alu.sv
3. nex_register_file.sv
4. nex_decoder.sv
5. nex_address_unit.sv
6. tb_nex_register_file.sv as the testbench top

This is a modular foundation, not a finished SoC or phone processor.
