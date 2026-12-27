// MEM/WB pipeline register.
module nex_pipe_mem_wb (
    input logic clk, reset, stall, flush,
    input logic in_valid,
    input logic [63:0] in_alu_result, in_load_data, in_pc4,
    input logic [4:0] in_rd,
    input logic in_reg_write, in_mem_to_reg,
    output logic out_valid,
    output logic [63:0] out_alu_result, out_load_data, out_pc4,
    output logic [4:0] out_rd,
    output logic out_reg_write, out_mem_to_reg
);
    always_ff @(posedge clk) begin
        if (reset || flush) begin
            out_valid<=0; out_alu_result<=0; out_load_data<=0; out_pc4<=0; out_rd<=0;
            out_reg_write<=0; out_mem_to_reg<=0;
        end else if (!stall) begin
            out_valid<=in_valid; out_alu_result<=in_alu_result; out_load_data<=in_load_data;
            out_pc4<=in_pc4; out_rd<=in_rd; out_reg_write<=in_reg_write; out_mem_to_reg<=in_mem_to_reg;
        end
    end
endmodule
