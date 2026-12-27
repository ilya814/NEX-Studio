// NEX-64 instruction fetch unit, draft microarchitecture.
// Synchronous PC state with a combinational instruction-memory request.
module nex_fetch_unit #(
    parameter logic [63:0] RESET_VECTOR = 64'h0000_0000_0000_0000
) (
    input logic clk, reset,
    input logic stall,
    input logic redirect_valid,
    input logic [63:0] redirect_pc,
    output logic [63:0] instruction_address,
    output logic instruction_request,
    output logic [63:0] current_pc,
    output logic [63:0] sequential_pc,
    output logic pc_alignment_fault
);
    always_comb begin
        instruction_address = current_pc;
        instruction_request = !stall;
        sequential_pc = current_pc + 64'd4;
        pc_alignment_fault = (current_pc[1:0] != 2'b00);
    end

    always_ff @(posedge clk) begin
        if (reset) current_pc <= RESET_VECTOR;
        else if (redirect_valid) current_pc <= redirect_pc;
        else if (!stall) current_pc <= sequential_pc;
    end
endmodule
