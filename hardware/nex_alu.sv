module nex_alu (
    input  logic [63:0] a,
    input  logic [63:0] b,
    input  logic [3:0]  operation,

    output logic [63:0] result,
    output logic        zero,
    output logic        negative,
    output logic        carry,
    output logic        overflow
);

    localparam logic [3:0] ALU_ADD     = 4'd0;
    localparam logic [3:0] ALU_SUB     = 4'd1;
    localparam logic [3:0] ALU_AND     = 4'd2;
    localparam logic [3:0] ALU_OR      = 4'd3;
    localparam logic [3:0] ALU_XOR     = 4'd4;
    localparam logic [3:0] ALU_SHL     = 4'd5;
    localparam logic [3:0] ALU_SHR     = 4'd6;
    localparam logic [3:0] ALU_COMPARE = 4'd7;

    logic [64:0] extended_result;

    always_comb begin
        result          = 64'd0;
        extended_result = 65'd0;
        carry           = 1'b0;
        overflow        = 1'b0;

        case (operation)
            ALU_ADD: begin
                extended_result = {1'b0, a} + {1'b0, b};
                result = extended_result[63:0];
                carry = extended_result[64];
                overflow = (~(a[63] ^ b[63])) &
                           (result[63] ^ a[63]);
            end

            ALU_SUB: begin
                extended_result = {1'b0, a} - {1'b0, b};
                result = extended_result[63:0];
                carry = (a >= b);
                overflow = (a[63] ^ b[63]) &
                           (result[63] ^ a[63]);
            end

            ALU_AND: result = a & b;
            ALU_OR:  result = a | b;
            ALU_XOR: result = a ^ b;
            ALU_SHL: result = a << b[5:0];
            ALU_SHR: result = a >> b[5:0];

            ALU_COMPARE:
                result = (a == b) ? 64'd1 : 64'd0;

            default: result = 64'd0;
        endcase

        zero = (result == 64'd0);
        negative = result[63];
    end

endmodule
