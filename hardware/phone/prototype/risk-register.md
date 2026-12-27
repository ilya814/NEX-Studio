# NEX Phone — Prototype risk register (draft 0.1)

Status: preliminary engineering risks. Owners and ratings must be assigned during formal project review.

| ID | Risk | Consequence | Mitigation / evidence required | Gate |
|---|---|---|---|---|
| R-01 | NEX-64 ISA/RTL not frozen or verified | Toolchain and board interfaces may change late | Freeze specification; reference model, regression, formal and RTL verification | SoC readiness |
| R-02 | No complete NEX-SoC implementation/package | Mainboard cannot be finalized around actual constraints | Complete RTL, synthesis/physical feasibility, package and interface definition | Schematic freeze |
| R-03 | Memory interface not specified | RAM selection and routing may be incompatible | Define controller, PHY, timing, topology and training requirements | Component approval |
| R-04 | Component selection based on incomplete data | Electrical damage or nonfunctional integration | Manufacturer datasheet review, lifecycle check and independent BOM review | BOM approval |
| R-05 | Battery/charger design not validated | Fire, injury or equipment damage | Qualified cell/pack design, independent protection, thermal sensing and safety review | Battery power-on |
| R-06 | 65 W input target exceeds thermal/power-path capability | Excess heat, throttling or unsafe operation | Validate USB-PD contract, charger limits, cell C-rate, connector and thermal paths | Charging validation |
| R-07 | Metal enclosure detunes/blocks antennas | Poor radio performance | RF-transparent windows/insulating breaks, antenna simulation and chamber testing | RF design review |
| R-08 | High-speed interfaces lack SI margin | Intermittent or failed links | Datasheet-backed stack-up, impedance analysis, routing review and eye/BER tests | PCB release |
| R-09 | Thermal path insufficient | Performance loss or component damage | Workload power model, thermal simulation, sensor placement and chamber testing | EVT exit |
| R-10 | Secure boot/update recovery incomplete | Bricking or unauthorized firmware | Hardware root-of-trust design, signed images, rollback protection and fault-injection tests | Security gate |
| R-11 | Cellular/regulatory scope unclear | Device cannot legally be marketed or operated as intended | Define target regions/operators/bands; engage accredited labs and regulatory specialists | Product definition |
| R-12 | Supply chain or lifecycle changes | Delays, redesign or unavailable components | Approved alternates, lifecycle monitoring and procurement risk review | BOM approval |
| R-13 | Mechanical battery access conflicts with sealing/structure | Unsafe retention or poor durability | Tolerance stack, retention/drop/service tests and enclosure review | Mechanical freeze |
| R-14 | No test access or observability | Slow debugging and poor fault isolation | Add rail, clock, reset, bus and debug test points; define fixtures | PCB layout review |

## Review cadence
Review at every design gate and after any component, layout, firmware, battery or enclosure change. Record likelihood, severity, owner, mitigation status and residual risk in the project issue tracker. Do not close a risk without objective evidence.
