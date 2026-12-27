// NEX-64 ISA constants — draft 0.4.
// SYSTEM funct values are defined, but execution/trap support is not complete.
package nex_isa_pkg;
    localparam logic [5:0] NEX_OP_ADD    = 6'b000001;
    localparam logic [5:0] NEX_OP_SUB    = 6'b000010;
    localparam logic [5:0] NEX_OP_MUL    = 6'b000011;
    localparam logic [5:0] NEX_OP_DIV    = 6'b000100;
    localparam logic [5:0] NEX_OP_AND    = 6'b000101;
    localparam logic [5:0] NEX_OP_OR     = 6'b000110;
    localparam logic [5:0] NEX_OP_XOR    = 6'b000111;
    localparam logic [5:0] NEX_OP_LOAD   = 6'b001000;
    localparam logic [5:0] NEX_OP_STORE  = 6'b001001;
    localparam logic [5:0] NEX_OP_ADDI   = 6'b001010;
    localparam logic [5:0] NEX_OP_BEQ    = 6'b001011;
    localparam logic [5:0] NEX_OP_BNE    = 6'b001100;
    localparam logic [5:0] NEX_OP_JUMP   = 6'b001101;
    localparam logic [5:0] NEX_OP_CALL   = 6'b001110;
    localparam logic [5:0] NEX_OP_RET    = 6'b001111;
    localparam logic [5:0] NEX_OP_MOVE   = 6'b010000;
    localparam logic [5:0] NEX_OP_SHL    = 6'b010001;
    localparam logic [5:0] NEX_OP_SHR    = 6'b010010;
    localparam logic [5:0] NEX_OP_SYSTEM = 6'b111111;

    localparam logic [10:0] NEX_SYS_ECALL  = 11'h001;
    localparam logic [10:0] NEX_SYS_EBREAK = 11'h002;
    localparam logic [10:0] NEX_SYS_MRET   = 11'h003;
    localparam logic [10:0] NEX_SYS_SRET   = 11'h004;
    localparam logic [10:0] NEX_SYS_WFI    = 11'h005;
    localparam logic [10:0] NEX_SYS_FENCE  = 11'h006;

    localparam int NEX_INSTRUCTION_BITS = 32;
    localparam int NEX_REGISTER_BITS = 64;
    localparam int NEX_REGISTER_COUNT = 32;
    localparam logic [4:0] NEX_ZERO_REG = 5'd0;
    localparam logic [4:0] NEX_STACK_REG = 5'd30;
    localparam logic [4:0] NEX_FRAME_REG = 5'd29;
    localparam logic [4:0] NEX_GLOBAL_REG = 5'd28;
    localparam logic [4:0] NEX_LINK_REG = 5'd31;

    function automatic logic signed [63:0] nex_sign_extend_imm16(input logic [15:0] immediate);
        nex_sign_extend_imm16 = {{48{immediate[15]}}, immediate};
    endfunction

    function automatic logic signed [63:0] nex_sign_extend_disp26(input logic [25:0] displacement);
        nex_sign_extend_disp26 = {{38{displacement[25]}}, displacement};
    endfunction
endpackage
