// IF/ID pipeline register. Flush has priority over stall.
module nex_pipe_if_id (
    input logic clk, reset, stall, flush,
    input logic in_valid,
    input logic [63:0] in_pc, in_pc4,
    input logic [31:0] in_instruction,
    output logic out_valid,
    output logic [63:0] out_pc, out_pc4,
    output logic [31:0] out_instruction
);
    always_ff @(posedge clk) begin
        if (reset || flush) begin
            out_valid <= 1'b0; out_pc <= 64'd0; out_pc4 <= 64'd0; out_instruction <= 32'd0;
        end else if (!stall) begin
            out_valid <= in_valid; out_pc <= in_pc; out_pc4 <= in_pc4; out_instruction <= in_instruction;
        end
    end
endmodule
