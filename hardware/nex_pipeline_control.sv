// NEX-64 pipeline hazard, forwarding and redirect control.
// Selector encoding: 00 = register-file value, 10 = EX/MEM, 01 = MEM/WB.
// This block is combinational policy only; pipeline registers and data muxes
// are implemented by the CPU top-level.
module nex_pipeline_control (
    input logic [4:0] id_ex_destination,
    input logic id_ex_is_load,
    input logic [4:0] if_id_source_a,
    input logic [4:0] if_id_source_b,
    input logic if_id_uses_source_a,
    input logic if_id_uses_source_b,

    input logic [4:0] ex_source_a,
    input logic [4:0] ex_source_b,
    input logic ex_uses_source_a,
    input logic ex_uses_source_b,

    input logic [4:0] ex_mem_destination,
    input logic ex_mem_reg_write,
    input logic ex_mem_is_load,
    input logic [4:0] mem_wb_destination,
    input logic mem_wb_reg_write,

    input logic control_redirect,
    input logic exception_redirect,

    output logic stall_pc,
    output logic stall_if_id,
    output logic flush_if_id,
    output logic flush_id_ex,
    output logic [1:0] forward_a,
    output logic [1:0] forward_b
);
    logic load_use_hazard;

    always_comb begin
        load_use_hazard = id_ex_is_load &&
                          (id_ex_destination != 5'd0) &&
                          ((if_id_uses_source_a && if_id_source_a == id_ex_destination) ||
                           (if_id_uses_source_b && if_id_source_b == id_ex_destination));

        stall_pc = load_use_hazard;
        stall_if_id = load_use_hazard;

        // A redirect discards younger fetched/decode instructions. Exceptions
        // take priority and also invalidate the instruction entering EX.
        flush_if_id = control_redirect || exception_redirect;
        flush_id_ex = load_use_hazard || control_redirect || exception_redirect;

        forward_a = 2'b00;
        forward_b = 2'b00;

        // EX/MEM has priority over MEM/WB when both target the same source.
        // Loads are excluded from EX/MEM forwarding: their value is not ready
        // until the later MEM/WB stage.
        if (ex_uses_source_a && ex_source_a != 5'd0) begin
            if (ex_mem_reg_write && !ex_mem_is_load &&
                ex_mem_destination != 5'd0 &&
                ex_mem_destination == ex_source_a)
                forward_a = 2'b10;
            else if (mem_wb_reg_write && mem_wb_destination != 5'd0 &&
                     mem_wb_destination == ex_source_a)
                forward_a = 2'b01;
        end

        if (ex_uses_source_b && ex_source_b != 5'd0) begin
            if (ex_mem_reg_write && !ex_mem_is_load &&
                ex_mem_destination != 5'd0 &&
                ex_mem_destination == ex_source_b)
                forward_b = 2'b10;
            else if (mem_wb_reg_write && mem_wb_destination != 5'd0 &&
                     mem_wb_destination == ex_source_b)
                forward_b = 2'b01;
        end
    end
endmodule
