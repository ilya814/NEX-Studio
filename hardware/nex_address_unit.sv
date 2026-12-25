// NEX-64 PC-relative and effective-address calculations.
module nex_address_unit (
    input logic [63:0] pc,
    input logic [63:0] base_register,
    input logic signed [15:0] immediate,
    input logic signed [25:0] displacement,
    output logic [63:0] sequential_pc,
    output logic [63:0] effective_address,
    output logic [63:0] branch_target,
    output logic branch_displacement_aligned,
    output logic data_address_aligned
);
    logic signed [63:0] imm_ext, disp_ext;
    always_comb begin
        imm_ext = {{48{immediate[15]}}, immediate};
        disp_ext = {{38{displacement[25]}}, displacement};
        sequential_pc = pc + 64'd4;
        effective_address = base_register + imm_ext;
        branch_target = sequential_pc + disp_ext;
        branch_displacement_aligned = (displacement[1:0] == 2'b00);
        data_address_aligned = (effective_address[2:0] == 3'b000);
    end
endmodule
