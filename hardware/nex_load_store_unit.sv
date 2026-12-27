// Simple 64-bit load/store request adapter.
// One outstanding transaction; request remains asserted until ready.
// Memory bus is byte-addressed and transfers one 64-bit aligned word.
module nex_load_store_unit (
    input logic clk, reset,
    input logic request_valid, request_write,
    input logic [63:0] address, write_data,
    input logic memory_ready,
    input logic [63:0] memory_read_data,
    output logic memory_request, memory_write,
    output logic [63:0] memory_address, memory_write_data,
    output logic busy, response_valid,
    output logic [63:0] read_data,
    output logic alignment_fault
);
    logic pending;
    logic pending_write;
    logic [63:0] held_address, held_write_data;

    always_comb begin
        alignment_fault = (address[2:0] != 3'b000);
        memory_request = pending || (request_valid && !alignment_fault && !pending);
        memory_write = pending ? pending_write : request_write;
        memory_address = pending ? held_address : address;
        memory_write_data = pending ? held_write_data : write_data;
        busy = pending || (request_valid && !alignment_fault && !memory_ready);
        response_valid = memory_ready && (pending || (request_valid && !alignment_fault));
        read_data = memory_read_data;
    end

    always_ff @(posedge clk) begin
        if (reset) begin
            pending<=0; pending_write<=0; held_address<=0; held_write_data<=0;
        end else begin
            if (!pending && request_valid && !alignment_fault && !memory_ready) begin
                pending<=1; pending_write<=request_write; held_address<=address; held_write_data<=write_data;
            end else if (pending && memory_ready) pending<=0;
        end
    end
endmodule
