timescale 1ns/1ps
module tb_nex_register_file;
    logic clk=0, reset=1, write_enable=0;
    logic [4:0] read_addr_a=0, read_addr_b=0, write_addr=0;
    logic [63:0] read_data_a, read_data_b, write_data=0;
    nex_register_file dut(.*);
    always #5 clk=~clk;
    initial begin
        repeat(2) @(posedge clk);
        #1 reset=0;
        @(negedge clk);
        write_enable=1; write_addr=5; write_data=64'h0123456789ABCDEF;
        @(posedge clk); #1;
        read_addr_a=5; read_addr_b=0; #1;
        if(read_data_a !== 64'h0123456789ABCDEF) $fatal(1,"R5 readback failed");
        if(read_data_b !== 0) $fatal(1,"R0 read failed");
        @(negedge clk); write_addr=0; write_data='1;
        @(posedge clk); #1; read_addr_a=0; #1;
        if(read_data_a !== 0) $fatal(1,"R0 write was not ignored");
        @(negedge clk); write_addr=31; write_data=64'hDEADBEEFCAFE0123;
        @(posedge clk); #1; read_addr_a=31; #1;
        if(read_data_a !== 64'hDEADBEEFCAFE0123) $fatal(1,"R31 readback failed");
        $display("PASS: NEX register file basic tests");
        $finish;
    end
endmodule
