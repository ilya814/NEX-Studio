// NEX-64 draft 0.4 decoder.
// SYSTEM encodings are recognized; the execution/trap machinery is not implemented.
module nex_decoder (
    input logic [31:0] instruction,
    output logic valid, illegal,
    output logic [5:0] opcode,
    output logic [4:0] field_a, field_b, field_c,
    output logic signed [15:0] immediate,
    output logic signed [25:0] displacement,
    output logic reg_write, mem_read, mem_write,
    output logic branch_equal, branch_not_equal,
    output logic jump, call, ret, use_immediate, move, multiply, divide,
    output logic system_instruction,
    output logic [10:0] system_operation,
    output logic [3:0] alu_operation
);
    import nex_isa_pkg::*;
    localparam logic [3:0] ALU_ADD=0, ALU_SUB=1, ALU_AND=2,
                           ALU_OR=3, ALU_XOR=4, ALU_SHL=5, ALU_SHR=6;
    assign opcode = instruction[31:26];
    assign field_a = instruction[25:21];
    assign field_b = instruction[20:16];
    assign field_c = instruction[15:11];
    assign immediate = instruction[15:0];
    assign displacement = instruction[25:0];
    assign system_operation = instruction[10:0];

    always_comb begin
        valid=0; illegal=0; reg_write=0; mem_read=0; mem_write=0;
        branch_equal=0; branch_not_equal=0; jump=0; call=0; ret=0;
        use_immediate=0; move=0; multiply=0; divide=0;
        system_instruction=0; alu_operation=ALU_ADD;
        case (opcode)
            NEX_OP_ADD, NEX_OP_SUB, NEX_OP_AND, NEX_OP_OR,
            NEX_OP_XOR, NEX_OP_SHL, NEX_OP_SHR, NEX_OP_MOVE,
            NEX_OP_MUL, NEX_OP_DIV: begin
                if (instruction[10:0] == 0) begin
                    valid=1; reg_write=1;
                    if (opcode == NEX_OP_MOVE) move=1;
                    if (opcode == NEX_OP_MUL) multiply=1;
                    if (opcode == NEX_OP_DIV) divide=1;
                    case(opcode)
                        NEX_OP_SUB: alu_operation=ALU_SUB;
                        NEX_OP_AND: alu_operation=ALU_AND;
                        NEX_OP_OR: alu_operation=ALU_OR;
                        NEX_OP_XOR: alu_operation=ALU_XOR;
                        NEX_OP_SHL: alu_operation=ALU_SHL;
                        NEX_OP_SHR: alu_operation=ALU_SHR;
                        default: alu_operation=ALU_ADD;
                    endcase
                end else illegal=1;
            end
            NEX_OP_LOAD: begin valid=1; reg_write=1; mem_read=1; use_immediate=1; end
            NEX_OP_STORE: begin valid=1; mem_write=1; use_immediate=1; end
            NEX_OP_ADDI: begin valid=1; reg_write=1; use_immediate=1; end
            NEX_OP_BEQ: begin valid=1; branch_equal=1; use_immediate=1; end
            NEX_OP_BNE: begin valid=1; branch_not_equal=1; use_immediate=1; end
            NEX_OP_JUMP: begin valid=1; jump=1; end
            NEX_OP_CALL: begin valid=1; call=1; end
            NEX_OP_RET: begin
                if (instruction[25:11] == 0 && instruction[10:0] == 0) begin valid=1; ret=1; end
                else illegal=1;
            end
            NEX_OP_SYSTEM: begin
                if (instruction[25:11] == 0 &&
                    (instruction[10:0] == NEX_SYS_ECALL  ||
                     instruction[10:0] == NEX_SYS_EBREAK ||
                     instruction[10:0] == NEX_SYS_MRET   ||
                     instruction[10:0] == NEX_SYS_SRET   ||
                     instruction[10:0] == NEX_SYS_WFI    ||
                     instruction[10:0] == NEX_SYS_FENCE)) begin
                    valid=1; system_instruction=1;
                end else illegal=1;
            end
            default: illegal=1;
        endcase
    end
endmodule
