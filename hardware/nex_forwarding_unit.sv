// EX-stage forwarding selection. 00=ID/EX value, 10=EX/MEM, 01=MEM/WB.
module nex_forwarding_unit (
    input logic [4:0] id_ex_rs1, id_ex_rs2,
    input logic id_ex_uses_rs1, id_ex_uses_rs2,
    input logic ex_mem_reg_write, ex_mem_is_load,
    input logic [4:0] ex_mem_rd,
    input logic mem_wb_reg_write,
    input logic [4:0] mem_wb_rd,
    output logic [1:0] forward_a, forward_b
);
    always_comb begin
        forward_a=2'b00; forward_b=2'b00;
        if (id_ex_uses_rs1 && ex_mem_reg_write && !ex_mem_is_load &&
            ex_mem_rd!=0 && ex_mem_rd==id_ex_rs1) forward_a=2'b10;
        else if (id_ex_uses_rs1 && mem_wb_reg_write && mem_wb_rd!=0 &&
                 mem_wb_rd==id_ex_rs1) forward_a=2'b01;

        if (id_ex_uses_rs2 && ex_mem_reg_write && !ex_mem_is_load &&
            ex_mem_rd!=0 && ex_mem_rd==id_ex_rs2) forward_b=2'b10;
        else if (id_ex_uses_rs2 && mem_wb_reg_write && mem_wb_rd!=0 &&
                 mem_wb_rd==id_ex_rs2) forward_b=2'b01;
    end
endmodule

module nex_forwarding_mux (
    input logic [63:0] register_value, ex_mem_value, mem_wb_value,
    input logic [1:0] select,
    output logic [63:0] value
);
    always_comb begin
        case (select)
            2'b10: value=ex_mem_value;
            2'b01: value=mem_wb_value;
            default: value=register_value;
        endcase
    end
endmodule
