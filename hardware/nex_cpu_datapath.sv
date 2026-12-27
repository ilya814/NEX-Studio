// NEX-64 datapath integration slice, ISA draft 0.3.
// Connects decode, architectural register file, ALU and address generation.
// Memory, pipeline registers, branch commit and exception control remain external.
module nex_cpu_datapath (
    input logic clk,
    input logic reset,
    input logic [63:0] pc,
    input logic [31:0] instruction,

    // Writeback interface from the future memory/execute pipeline.
    input logic wb_enable,
    input logic [4:0] wb_register,
    input logic [63:0] wb_data,

    output logic instruction_valid,
    output logic illegal_instruction,
    output logic [5:0] decoded_opcode,
    output logic [63:0] operand_a,
    output logic [63:0] operand_b,
    output logic [63:0] alu_result,
    output logic alu_zero,
    output logic alu_negative,
    output logic alu_carry,
    output logic alu_overflow,
    output logic memory_read,
    output logic memory_write,
    output logic [63:0] memory_address,
    output logic [63:0] memory_write_data,
    output logic memory_address_aligned,
    output logic [63:0] next_sequential_pc,
    output logic [63:0] branch_target,
    output logic branch_offset_aligned,
    output logic branch_equal,
    output logic branch_not_equal,
    output logic jump,
    output logic call,
    output logic ret,
    output logic system_instruction,
    output logic [10:0] system_operation,
    output logic multiply,
    output logic divide
);
    import nex_isa_pkg::*;

    logic [4:0] field_a, field_b, field_c;
    logic signed [15:0] immediate;
    logic signed [25:0] displacement;
    logic reg_write, use_immediate, move;
    logic [3:0] alu_operation, selected_alu_operation;
    logic [63:0] register_data_a, register_data_b;
    logic [63:0] alu_input_b;

    nex_decoder decoder (
        .instruction(instruction),
        .valid(instruction_valid),
        .illegal(illegal_instruction),
        .opcode(decoded_opcode),
        .field_a(field_a), .field_b(field_b), .field_c(field_c),
        .immediate(immediate), .displacement(displacement),
        .reg_write(reg_write),
        .mem_read(memory_read), .mem_write(memory_write),
        .branch_equal(branch_equal), .branch_not_equal(branch_not_equal),
        .jump(jump), .call(call), .ret(ret),
        .use_immediate(use_immediate), .move(move),
        .multiply(multiply), .divide(divide),
        .system_instruction(system_instruction),
        .system_operation(system_operation),
        .alu_operation(alu_operation)
    );

    nex_register_file registers (
        .clk(clk), .reset(reset),
        .read_addr_a(field_b),
        .read_addr_b((decoded_opcode == NEX_OP_STORE ||
                      decoded_opcode == NEX_OP_BEQ ||
                      decoded_opcode == NEX_OP_BNE) ? field_a : field_c),
        .read_data_a(register_data_a),
        .read_data_b(register_data_b),
        .write_enable(wb_enable),
        .write_addr(wb_register),
        .write_data(wb_data)
    );

    always_comb begin
        // BEQ/BNE compare two GPRs. Their immediate is only the PC displacement.
        // STORE uses field_a as source data and field_b as its base register.
        operand_a = register_data_a;
        operand_b = register_data_b;
        memory_write_data = 64'd0;
        alu_input_b = use_immediate ?
                      {{48{immediate[15]}}, immediate} : register_data_b;
        selected_alu_operation = alu_operation;

        if (decoded_opcode == NEX_OP_BEQ || decoded_opcode == NEX_OP_BNE) begin
            alu_input_b = register_data_b;
            selected_alu_operation = 4'd7; // ALU compare/equality operation
        end

        if (decoded_opcode == NEX_OP_STORE) begin
            operand_a = register_data_b;
            memory_write_data = register_data_b;
        end

        if (move) alu_input_b = 64'd0;
    end

    nex_alu alu (
        .a(register_data_a),
        .b(alu_input_b),
        .operation(selected_alu_operation),
        .result(alu_result),
        .zero(alu_zero),
        .negative(alu_negative),
        .carry(alu_carry),
        .overflow(alu_overflow)
    );

    nex_address_unit address_unit (
        .pc(pc),
        .base_register(register_data_a),
        .immediate(immediate),
        .displacement(displacement),
        .sequential_pc(next_sequential_pc),
        .effective_address(memory_address),
        .branch_target(branch_target),
        .branch_displacement_aligned(branch_offset_aligned),
        .data_address_aligned(memory_address_aligned)
    );
endmodule
