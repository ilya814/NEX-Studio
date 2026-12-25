// NEX-64 architectural integer register file, draft 0.3.
// Two asynchronous read ports, one rising-edge write port.
// R0 is hardwired to zero; reset clears R1-R31.
module nex_register_file (
    input logic clk, reset,
    input logic [4:0] read_addr_a, read_addr_b,
    output logic [63:0] read_data_a, read_data_b,
    input logic write_enable,
    input logic [4:0] write_addr,
    input logic [63:0] write_data
);
    logic [63:0] registers [1:31];
    integer i;
    always_ff @(posedge clk) begin
        if (reset) begin
            for (i=1; i<32; i=i+1) registers[i] <= 64'd0;
        end else if (write_enable && write_addr != 5'd0) begin
            registers[write_addr] <= write_data;
        end
    end
    always_comb begin
        read_data_a = (read_addr_a == 5'd0) ? 64'd0 : registers[read_addr_a];
        read_data_b = (read_addr_b == 5'd0) ? 64'd0 : registers[read_addr_b];
    end
endmodule
