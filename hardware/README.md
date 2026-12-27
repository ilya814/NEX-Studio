# NEX-64 RTL hardware blocks

Status: early RTL implementation. No HDL compiler, simulator or synthesis tool was available in the work session, so the RTL has not been compiled, simulated or synthesized. These files do not represent fabricated or physically validated silicon.

## Implemented RTL

| File | Function | Current status |
|---|---|---|
| nex_isa_pkg.sv | Opcode constants, architectural widths, sign extension | ISA draft 0.3 |
| nex_alu.sv | 64-bit arithmetic, logic, shifts and compare operation | RTL present; verification pending |
| nex_register_file.sv | 32 x 64-bit GPRs, two combinational read ports, one synchronous write port; R0 hardwired zero | RTL present; testbench written, not run |
| nex_decoder.sv | Initial opcode/control decoder | Partial; SYSTEM and full funct contract pending |
| nex_address_unit.sv | PC+4, effective address and relative branch target | RTL present; verification pending |
| nex_cpu_datapath.sv | Decoder, register-file, ALU and address-unit integration slice | RTL present; external writeback and memory interfaces; verification pending |
| nex_pipeline_control.sv | Load-use interlock, EX forwarding selectors, redirect/exception flush controls | RTL present; integrated at the fetch/IF-ID boundary; verification pending |
| tb_nex_register_file.sv | Basic register-file testbench | Written; simulation result not yet known |

## Datapath correction

The BEQ/BNE datapath now compares the two register-file operands. The signed 16-bit immediate is not used as the compare operand; the branch displacement remains dedicated to branch-target generation. This corrects the earlier operand-selection mistake in the integration slice.

## Pipeline control behavior

- Load-use dependency: stalls PC and IF/ID and flushes the instruction entering ID/EX.
- Redirect or exception redirect: flushes IF/ID and ID/EX.
- Forwarding priority: EX/MEM before MEM/WB.
- EX/MEM forwarding is suppressed for loads because load data is not ready in that stage.
- Forwarding selectors are 00 = register file, 10 = EX/MEM, 01 = MEM/WB.
- This module only generates control signals. The CPU top-level must provide correct source-register IDs/use flags and implement the forwarding data muxes and pipeline registers.

## Architecture contracts added in ISA draft 0.4

| File | Scope | Status |
|---|---|---|
| nex64-abi.md | Register roles, calling convention and stack rules | Draft; compiler compatibility not tested |
| nex64-privilege-exceptions.md | U/S/M privilege model, trap causes and SYSTEM suboperations | Draft; trap hardware not implemented |
| nex64-memory-map.md | Proposed physical memory and MMIO windows | Draft; no bus decoder or peripherals implemented |
| nex64-memory-architecture.md | Cache/MMU/DRAM/interconnect direction | Proposal; no cache, MMU or DRAM controller implemented |

The ISA draft 0.4 defines R-format funct=0 and the initial SYSTEM suboperation encodings. The decoder now recognizes those SYSTEM encodings and exposes the operation field. Recognition is not execution: privilege checks, trap entry/return, WFI and FENCE behavior are not implemented.

## Known limitations

The decoder currently recognizes MUL and DIV and exposes separate control signals, but multiply/divide execution units are not implemented. The R-format funct field remains provisional/reserved by ISA draft 0.3. SYSTEM remains illegal until its suboperation encoding is specified. The datapath is an integration slice, not a complete pipelined CPU. CALL link-register writeback, RET/branch PC selection, memory response timing, precise exceptions and complete writeback selection remain unfinished.

## Pipeline construction added

The following modules now provide the first structural pipeline layer:

| File | Function | Status |
|---|---|---|
| nex_fetch_unit.sv | Reset-vector PC, sequential PC, redirect and alignment indication | RTL written; instruction-memory timing not verified |
| nex_pipe_if_id.sv | IF/ID state with stall and flush | RTL written; verification pending |
| nex_pipe_id_ex.sv | ID/EX operands, register IDs and control bundle | RTL written; verification pending |
| nex_pipe_ex_mem.sv | EX/MEM result, store data and memory controls | RTL written; verification pending |
| nex_pipe_mem_wb.sv | MEM/WB result and writeback controls | RTL written; verification pending |
| nex_forwarding_unit.sv | EX/MEM and MEM/WB forwarding priority plus data mux | RTL written; verification pending |
| nex_load_store_unit.sv | Single-outstanding aligned 64-bit memory request adapter | RTL written; bus timing verification pending |
| nex_cpu_pipeline_top.sv | Fetch + IF/ID + hazard/forwarding-control integration boundary | Partial top-level; later stages not connected |

The top-level currently assumes `instruction_data` is already available for the requested address in the same cycle. It does not implement instruction-memory latency, decode/register-file integration, EX execution, data-memory arbitration, writeback, or trap sequencing. The standalone forwarding unit is available for stage integration; the current top-level uses the selectors from `nex_pipeline_control`.

## Missing before a complete CPU

- Instruction memory interface with an explicit ready/valid or fixed-latency contract.
- Full decode/register-file integration and source-use generation.
- EX-stage ALU, branch decision/redirect and CALL/RET link-register writeback.
- Actual connection of ID/EX, EX/MEM and MEM/WB pipeline registers to stage datapaths.
- Data-memory bus protocol, response/error handling and LSU integration.
- Integration of nex_pipeline_control stall/flush outputs with all pipeline state.
- Branch/jump PC control and CALL link-register writeback.
- Load/store alignment exception propagation and exception sequencing.
- Multiply and divide execution units.
- Privilege checks, interrupt and trap controller, SYSTEM instructions.
- Complete ABI/toolchain validation, CSR encodings, privilege enforcement and architectural state implementation.
- Automated simulation, lint, synthesis and formal verification.

## Test status

A basic register-file testbench is provided in tb_nex_register_file.sv. It checks an ordinary register write/read, R0 read-as-zero, ignored writes to R0 and access to R31. It has not been executed. No passing verification result is claimed for any RTL block.

## Compile dependency order

Compile design files in this order, then select the desired testbench/top-level:

1. nex_isa_pkg.sv
2. nex_alu.sv
3. nex_register_file.sv
4. nex_decoder.sv
5. nex_address_unit.sv
6. nex_cpu_datapath.sv
7. nex_pipeline_control.sv
8. nex_fetch_unit.sv
9. nex_pipe_if_id.sv
10. nex_pipe_id_ex.sv
11. nex_pipe_ex_mem.sv
12. nex_pipe_mem_wb.sv
13. nex_forwarding_unit.sv
14. nex_load_store_unit.sv
15. nex_cpu_pipeline_top.sv
16. tb_nex_register_file.sv as a testbench top (when testing the register file)

This is a modular engineering foundation, not a finished SoC or phone processor.
