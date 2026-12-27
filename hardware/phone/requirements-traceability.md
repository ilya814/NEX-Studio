# NEX Phone — Requirements Traceability Matrix — draft 0.1

Status: initial traceability baseline. A requirement is not verified merely because it appears here.

## 1. Status definitions
- Recorded: user/product target captured.
- Drafted: architecture or design document exists.
- TBD: decision remains open.
- Planned: verification method identified but not executed.
- Verified: objective evidence reviewed. No hardware requirement is currently Verified.

## 2. Product requirements

| ID | Requirement | Current target/decision | Verification | Status |
|---|---|---|---|---|
| NEX-PROD-001 | Original NEX smartphone | Custom NEX architecture; no existing phone mainboard/SBC as device core | Architecture review | Recorded |
| NEX-DISP-001 | Display diagonal | 6.6-inch full rectangle | Panel datasheet and mechanical measurement | Recorded |
| NEX-DISP-002 | Resolution | 1080 × 2340 target | Panel datasheet and bring-up | Recorded |
| NEX-DISP-003 | Panel technology | AMOLED target | Panel datasheet | Recorded |
| NEX-DISP-004 | Refresh | Up to 120 Hz target | Panel/controller datasheets and test | Recorded |
| NEX-ID-001 | Rear camera design | One large integrated camera island | CAD/mechanical review | Recorded |
| NEX-ID-002 | Rear finish | Black titanium look, subtle fine shimmer, matte/satin intent | Material samples and durability tests | Recorded |
| NEX-PWR-001 | Battery energy class | 6000 mAh single-cell-equivalent; ~23.1 Wh at 3.85 V reference | Pack datasheet and capacity test | Recorded |
| NEX-PWR-002 | Charging input | Up to 65 W USB-C target | PD and power-analyzer test | Recorded |
| NEX-PWR-003 | Serviceability | Battery removable without motherboard disassembly | Mechanical review | Recorded |
| NEX-PWR-004 | Hot swap | Not required initially; power off before removal | Product review and safe removal test | Assumption |
| NEX-SOC-001 | Application processor | Original 64-bit NEX-64 | RTL verification, synthesis, implementation | Drafted |
| NEX-RF-001 | Cellular | Modem/RF required; bands/standards TBD | Datasheet, RF lab and regulatory tests | TBD |
| NEX-CONN-001 | Wi-Fi/BT/GNSS | Required; standards/modules TBD | Module datasheets and RF/function tests | TBD |
| NEX-MEM-001 | RAM | Type and capacity TBD | Component selection and stress test | TBD |
| NEX-STOR-001 | Storage | Boot/user storage TBD | Datasheet and storage test | TBD |
| NEX-CAM-001 | Camera capability | Sensor count/specification TBD | Sensor/lens datasheets and image tests | TBD |
| NEX-AUD-001 | Audio | Codec, microphones, speakers and amps TBD | Datasheets and acoustic tests | TBD |
| NEX-MECH-001 | Dimensions/mass | TBD | CAD and prototype measurement | TBD |
| NEX-THERM-001 | Thermal limits | TBD | Thermal simulation and instrumented load test | TBD |
| NEX-COST-001 | BOM cost/volume | TBD | Supplier quotes and manufacturing review | TBD |

## 3. Architecture requirements

| ID | Requirement | Design record | Verification | Status |
|---|---|---|---|---|
| NEX-ARCH-001 | Document subsystem boundaries | system-block-diagram.md | Architecture review | Drafted |
| NEX-ARCH-002 | Control every electrical interface | interface-control.md | Datasheet-backed pin/interface review | Drafted |
| NEX-ARCH-003 | Define clock/reset dependencies | clock-reset-map.md | Clock/reset and CDC review | Drafted |
| NEX-ARCH-004 | Budget power domains before schematic | power-domain-rail-budget.md | Rail and sequencing review | Drafted |
| NEX-SEC-001 | Threat-model boot and trust boundaries | security-threat-model.md | Security architecture review | Drafted |
| NEX-SEC-002 | Battery safety independent of OS | Power architecture and threat model | Protection review and fault testing | Planned |
| NEX-PCB-001 | Back PCB with footprints/routing constraints | Future schematic/PCB package | ERC/DRC, SI/PI and layout review | TBD |
| NEX-REG-001 | Complete radio/EMC/safety approvals | Qualification evidence | Accredited lab/regulatory records | Planned |

## 4. Verification evidence policy
For every Verified status attach test ID, hardware/component revisions, setup and calibrated instruments where relevant, procedure/pass criteria, raw results/logs, reviewer sign-off, deviations and retest evidence. A design note, code file, simulation plan or unverified prototype is not verification evidence.

## 5. Immediate blockers
1. Freeze dimensions, performance, camera, memory, radio and cost requirements.
2. Complete NEX-64 external interfaces and memory architecture.
3. Select candidate parts with complete manufacturer datasheets.
4. Close ICD, clock/reset and rail budget against exact parts.
5. Complete schematic and PCB only after electrical compatibility review.