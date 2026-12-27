# NEX Phone — Verification and acceptance matrix (draft 0.1)

Status: criteria framework only. Thresholds requiring selected parts, standards or product requirements remain TBD. No test results are recorded.

| Area | Verification evidence | Acceptance basis | Current status |
|---|---|---|---|
| NEX-64 CPU | ISA tests, RTL simulation, assertions, formal results, FPGA/physical validation | Frozen ISA/ABI and coverage plan | Not implemented/verified |
| Boot and security | Secure-boot negative/positive tests, key lifecycle, rollback and recovery logs | Threat model and signed-image policy | Architecture only |
| Memory | Interface timing, training, stress, retention and error handling | Selected memory datasheet and SoC timing | TBD |
| Power rails | Startup/shutdown waveforms, load transients, ripple and efficiency | Approved power tree and component limits | TBD |
| Battery pack | Cell/pack qualification, protection response, temperature and cycle data | Cell/pack datasheets and applicable standards | Requirements drafted; no pack selected |
| Charging | USB-PD negotiation, charger states, thermal behavior and fault handling | Selected controller/charger documentation and product limits | Architecture only |
| Display/touch | Resolution, refresh, luminance, touch accuracy and power | Selected panel/touch datasheets and product requirements | Target defined; panel TBD |
| Cameras | Image quality, synchronization, power and thermal tests | Selected module datasheets and image-quality requirements | TBD |
| Audio | Frequency response, noise, output, microphone and acoustic tests | Selected codec/transducer specifications | TBD |
| Cellular/RF | Conducted/radiated performance, coexistence, antenna efficiency and SAR where applicable | Target regions, bands and regulatory standards | No radio selected |
| Wi-Fi/BT/GNSS | Throughput, range, coexistence, sensitivity and location tests | Selected radio specifications and regional requirements | TBD |
| USB/connectors | Protocol compliance, ESD, insertion and retention cycles | Selected connector/controller specs and applicable standards | TBD |
| Thermal | Component temperatures and skin-temperature mapping at workloads/ambient extremes | Component ratings and product safety limits | TBD |
| Mechanical | Drop, torsion, vibration, ingress and serviceability | Frozen enclosure and product requirements | TBD |
| Software/update | Boot, suspend/resume, update interruption, rollback and data integrity | Phase 4 architecture and implementation requirements | Architecture only |
| Manufacturing | DFM/DFT, yield, fixture repeatability, traceability and repair | Approved production process and quality plan | Not started |

## Gate decision
A row can be marked passed only when the exact hardware/firmware revision, approved procedure, raw evidence and reviewer sign-off are attached. A design document or simulation alone cannot satisfy a physical qualification gate. Regulatory claims require the applicable accredited test reports and approvals.
