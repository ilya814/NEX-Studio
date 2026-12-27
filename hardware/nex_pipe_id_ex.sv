// ID/EX pipeline register carrying decoded controls and operands.
// Flush injects a bubble; stall holds all fields.
module nex_pipe_id_ex (
    input logic clk, reset, stall, flush,
    input logic in_valid,
    input logic [63:0] in_pc, in_pc4, in_operand_a, in_operand_b, in_immediate,
    input logic [4:0] in_rs1, in_rs2, in_rd,
    input logic in_uses_rs1, in_uses_rs2,
    input logic in_reg_write, in_mem_read, in_mem_write, in_mem_to_reg,
    input logic in_alu_src_imm, in_branch_eq, in_branch_ne, in_jump, in_call, in_ret,
    input logic [3:0] in_alu_operation,
    output logic out_valid,
    output logic [63:0] out_pc, out_pc4, out_operand_a, out_operand_b, out_immediate,
    output logic [4:0] out_rs1, out_rs2, out_rd,
    output logic out_uses_rs1, out_uses_rs2,
    output logic out_reg_write, out_mem_read, out_mem_write, out_mem_to_reg,
    output logic out_alu_src_imm, out_branch_eq, out_branch_ne, out_jump, out_call, out_ret,
    output logic [3:0] out_alu_operation
);
    always_ff @(posedge clk) begin
        if (reset || flush) begin
            out_valid<=0; out_pc<=0; out_pc4<=0; out_operand_a<=0; out_operand_b<=0; out_immediate<=0;
            out_rs1<=0; out_rs2<=0; out_rd<=0; out_uses_rs1<=0; out_uses_rs2<=0;
            out_reg_write<=0; out_mem_read<=0; out_mem_write<=0; out_mem_to_reg<=0;
            out_alu_src_imm<=0; out_branch_eq<=0; out_branch_ne<=0; out_jump<=0; out_call<=0; out_ret<=0;
            out_alu_operation<=0;
        end else if (!stall) begin
            out_valid<=in_valid; out_pc<=in_pc; out_pc4<=in_pc4; out_operand_a<=in_operand_a;
            out_operand_b<=in_operand_b; out_immediate<=in_immediate; out_rs1<=in_rs1; out_rs2<=in_rs2;
            out_rd<=in_rd; out_uses_rs1<=in_uses_rs1; out_uses_rs2<=in_uses_rs2;
            out_reg_write<=in_reg_write; out_mem_read<=in_mem_read; out_mem_write<=in_mem_write;
            out_mem_to_reg<=in_mem_to_reg; out_alu_src_imm<=in_alu_src_imm; out_branch_eq<=in_branch_eq;
            out_branch_ne<=in_branch_ne; out_jump<=in_jump; out_call<=in_call; out_ret<=in_ret;
            out_alu_operation<=in_alu_operation;
        end
    end
endmodule
