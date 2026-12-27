// NEX-64 pipeline integration boundary, draft.
// Integrates fetch, IF/ID state and the shared hazard/forwarding controller.
// The later decode/execute/memory/writeback stages remain explicit interfaces.
module nex_cpu_pipeline_top #(
    parameter logic [63:0] RESET_VECTOR = 64'h0
) (
    input logic clk, reset,
    input logic [31:0] instruction_data,
    output logic instruction_request,
    output logic [63:0] instruction_address,

    input logic decode_stall_request,
    input logic [4:0] id_ex_destination,
    input logic id_ex_is_load,
    input logic [4:0] if_id_source_a, if_id_source_b,
    input logic if_id_uses_source_a, if_id_uses_source_b,
    input logic [4:0] ex_source_a, ex_source_b,
    input logic ex_uses_source_a, ex_uses_source_b,
    input logic [4:0] ex_mem_destination,
    input logic ex_mem_reg_write, ex_mem_is_load,
    input logic [4:0] mem_wb_destination,
    input logic mem_wb_reg_write,
    input logic control_redirect, exception_redirect,
    input logic [63:0] redirect_pc,

    output logic [63:0] decode_pc, decode_pc4,
    output logic [31:0] decode_instruction,
    output logic decode_valid,
    output logic [1:0] forward_a, forward_b,
    output logic stall_pc, stall_if_id, flush_if_id, flush_id_ex,
    output logic fetch_alignment_fault
);
    logic [63:0] fetch_pc, fetch_pc4;
    logic hold_fetch;

    assign hold_fetch = stall_pc || decode_stall_request;

    nex_fetch_unit #(.RESET_VECTOR(RESET_VECTOR)) fetch (
        .clk(clk), .reset(reset), .stall(hold_fetch),
        .redirect_valid(control_redirect || exception_redirect),
        .redirect_pc(redirect_pc),
        .instruction_address(instruction_address),
        .instruction_request(instruction_request),
        .current_pc(fetch_pc), .sequential_pc(fetch_pc4),
        .pc_alignment_fault(fetch_alignment_fault)
    );

    nex_pipe_if_id if_id (
        .clk(clk), .reset(reset),
        .stall(stall_if_id || decode_stall_request),
        .flush(flush_if_id),
        .in_valid(instruction_request && !fetch_alignment_fault),
        .in_pc(fetch_pc), .in_pc4(fetch_pc4), .in_instruction(instruction_data),
        .out_valid(decode_valid), .out_pc(decode_pc), .out_pc4(decode_pc4),
        .out_instruction(decode_instruction)
    );

    nex_pipeline_control hazards (
        .id_ex_destination(id_ex_destination), .id_ex_is_load(id_ex_is_load),
        .if_id_source_a(if_id_source_a), .if_id_source_b(if_id_source_b),
        .if_id_uses_source_a(if_id_uses_source_a), .if_id_uses_source_b(if_id_uses_source_b),
        .ex_source_a(ex_source_a), .ex_source_b(ex_source_b),
        .ex_uses_source_a(ex_uses_source_a), .ex_uses_source_b(ex_uses_source_b),
        .ex_mem_destination(ex_mem_destination), .ex_mem_reg_write(ex_mem_reg_write),
        .ex_mem_is_load(ex_mem_is_load), .mem_wb_destination(mem_wb_destination),
        .mem_wb_reg_write(mem_wb_reg_write),
        .control_redirect(control_redirect), .exception_redirect(exception_redirect),
        .stall_pc(stall_pc), .stall_if_id(stall_if_id),
        .flush_if_id(flush_if_id), .flush_id_ex(flush_id_ex),
        .forward_a(forward_a), .forward_b(forward_b)
    );
endmodule
