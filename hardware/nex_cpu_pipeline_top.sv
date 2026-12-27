// NEX-64 pipeline integration boundary, draft.
// Integrates fetch, IF/ID state and the existing pipeline hazard controller.
// Decode/execute/memory/writeback datapaths are deliberately exposed as stage
// interfaces until their architectural contracts and verification are complete.
module nex_cpu_pipeline_top #(
    parameter logic [63:0] RESET_VECTOR = 64'h0
) (
    input logic clk, reset,
    input logic [31:0] instruction_data,
    output logic instruction_request,
    output logic [63:0] instruction_address,
    input logic redirect_valid,
    input logic [63:0] redirect_pc,
    input logic decode_stall_request,
    input logic load_use_hazard,
    input logic [4:0] hazard_load_rd, hazard_rs1, hazard_rs2,
    input logic hazard_uses_rs1, hazard_uses_rs2,
    input logic ex_mem_reg_write, ex_mem_is_load,
    input logic [4:0] ex_mem_rd,
    input logic mem_wb_reg_write,
    input logic [4:0] mem_wb_rd,
    output logic [63:0] decode_pc, decode_pc4,
    output logic [31:0] decode_instruction,
    output logic decode_valid,
    output logic [1:0] forward_a, forward_b,
    output logic stall_pc, stall_if_id, flush_if_id, flush_id_ex
);
    logic [63:0] fetch_pc, fetch_pc4;
    logic fetch_alignment_fault;
    logic hold_fetch;
    logic ignored_stall_id_ex, ignored_flush_ex_mem, ignored_flush_mem_wb;

    assign hold_fetch = stall_pc || decode_stall_request;

    nex_fetch_unit #(.RESET_VECTOR(RESET_VECTOR)) fetch (
        .clk(clk), .reset(reset), .stall(hold_fetch),
        .redirect_valid(redirect_valid), .redirect_pc(redirect_pc),
        .instruction_address(instruction_address), .instruction_request(instruction_request),
        .current_pc(fetch_pc), .sequential_pc(fetch_pc4),
        .pc_alignment_fault(fetch_alignment_fault)
    );

    nex_pipe_if_id if_id (
        .clk(clk), .reset(reset), .stall(stall_if_id), .flush(flush_if_id),
        .in_valid(instruction_request && !fetch_alignment_fault),
        .in_pc(fetch_pc), .in_pc4(fetch_pc4), .in_instruction(instruction_data),
        .out_valid(decode_valid), .out_pc(decode_pc), .out_pc4(decode_pc4),
        .out_instruction(decode_instruction)
    );

    nex_pipeline_control hazards (
        .load_use_hazard(load_use_hazard),
        .load_rd(hazard_load_rd), .rs1(hazard_rs1), .rs2(hazard_rs2),
        .uses_rs1(hazard_uses_rs1), .uses_rs2(hazard_uses_rs2),
        .redirect(redirect_valid), .exception_redirect(1'b0),
        .stall_pc(stall_pc), .stall_if_id(stall_if_id),
        .flush_if_id(flush_if_id), .flush_id_ex(flush_id_ex),
        .stall_id_ex(ignored_stall_id_ex),
        .flush_ex_mem(ignored_flush_ex_mem), .flush_mem_wb(ignored_flush_mem_wb)
    );

    nex_forwarding_unit forwarding (
        .id_ex_rs1(hazard_rs1), .id_ex_rs2(hazard_rs2),
        .id_ex_uses_rs1(hazard_uses_rs1), .id_ex_uses_rs2(hazard_uses_rs2),
        .ex_mem_reg_write(ex_mem_reg_write), .ex_mem_is_load(ex_mem_is_load),
        .ex_mem_rd(ex_mem_rd), .mem_wb_reg_write(mem_wb_reg_write), .mem_wb_rd(mem_wb_rd),
        .forward_a(forward_a), .forward_b(forward_b)
    );
endmodule
