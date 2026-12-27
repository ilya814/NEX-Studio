# NEX Phone EVT-A — Power-stage design package (draft 0.1)

**Purpose:** convert the current power architecture into the first board-level engineering work package.
**Status:** design definition only. This is not a released schematic, PCB, or safe-to-build circuit.

## 1. Board-level goal

The first engineering board must establish a safe, measurable power path for later NEX compute integration:

- USB-C power input and negotiated PD sink contract.
- Input protection and measurement.
- Charger/power-path controller.
- Removable protected battery-pack interface.
- A separately defined system output for later PMIC/compute stages.
- Hardware enable, fault indication, current measurement and test access.

The EVT-A board is a subsystem validation board, not a finished phone motherboard. It must not be connected to an unprotected lithium cell.

## 2. Candidate architecture under review

```text
USB-C receptacle
  ├─ CC1 / CC2 ──> USB-C PD controller (TPS25751D candidate)
  ├─ D+ / D- ────> USB data path (not yet designed)
  └─ VBUS
       └─ ESD / surge / over-voltage protection (part TBD)
            └─ input current / voltage measurement
                 └─ PD-controlled power path
                      └─ charger + system power path (BQ25798 candidate)
                           ├─ BAT+ / BAT- ── removable protected 2S pack
                           └─ SYS output ──── system load / electronic load
```

The TPS25751D and BQ25798 are candidates only. Their presence in this architecture does not establish a validated reference schematic or guarantee compatibility for the exact NEX operating mode.

## 3. First-pass electrical envelope

| Parameter | Design target / known value | Engineering status |
|---|---:|---|
| Maximum USB input power | 65 W | Product target |
| Example PD operating point | 20 V × 3.25 A = 65 W | Arithmetic only; contract depends on source/cable/controller configuration |
| Candidate input-path ceiling | 20 V / 5 A | Candidate-device capability; system design must verify every element |
| Battery energy class | ~23.1 Wh | Derived from 6 Ah × 3.85 V reference |
| Candidate pack topology | 2S | Not frozen |
| Candidate nominal pack voltage | ~7.7 V | Example only; exact cell chemistry and datasheet TBD |
| Pack charge current | Not assigned | Must follow selected cell datasheet and charger thermal design |
| SYS output voltage | Not assigned | Must be defined from selected PMIC/load architecture |
| USB-C receptacle | Not selected | Exact part and footprint required |
| Input protection | Not selected | Exact part and ratings required |

## 4. Required design blocks and release evidence

| Ref | Block | Required design evidence before schematic release |
|---|---|---|
| J1 | USB-C receptacle | Exact orderable part, footprint, pin map, current rating, mating-cycle and thermal data |
| D1 | USB-C ESD protection | Exact part, protected pins, capacitance, clamp ratings and layout guidance |
| Q1 | VBUS input protection / switch | Operating voltage, current, SOA, reverse-current behavior, thermal calculations |
| U1 | USB-C PD controller | Exact TPS25751 variant, configuration, strap/NVM settings, CC wiring and fault behavior |
| U2 | Charger / power path | BQ25798 operating configuration, external component calculations, limits and sequencing |
| L1 | Charger inductor | Saturation current, RMS current, DCR, core loss and manufacturer footprint |
| Cx | Input / switching / battery capacitors | Voltage derating, ripple current, ESR, package and placement |
| J2 | Battery connector | Exact part, keyed mating, contact rating, retention and safe insertion/removal behavior |
| BAT | Protected removable pack | Exact cells, pack protection, temperature sensing, fuse/protection and pack documentation |
| TPx | Test points | VBUS, protected input, SYS, BAT, GND, I2C, enable and fault signals |
| J3 | Debug / control | Accessible programming and measurement interface; pinout TBD |

## 5. Net naming proposal

Names are provisional and must be reconciled with the selected datasheets and schematic:

- `USB_VBUS_RAW` — receptacle VBUS before protection.
- `USB_VBUS_PROT` — protected VBUS.
- `USB_CC1`, `USB_CC2` — Type-C configuration channel signals.
- `PD_I2C_SCL`, `PD_I2C_SDA` — controller/charger control bus, subject to the selected topology.
- `CHG_SW` — charger switching node; keep local and compact, never route as a general rail.
- `BAT_P`, `BAT_N` — protected battery connector terminals.
- `BAT_NTC` — pack temperature input.
- `SYS_PWR` — charger system output; voltage TBD.
- `PWR_GOOD`, `CHG_FAULT`, `PACK_PRESENT` — status/control signals, subject to actual device pin functions.
- `GND` — ground reference, with return-current and high-current layout planned explicitly.

These names do not assert that a pin with the same name exists on either candidate IC.

## 6. Mandatory design calculations

Before releasing a schematic, calculate and record:

1. PD operating points and cable/current requirements for 65 W.
2. Worst-case input current at minimum supported input voltage.
3. Input switch and protection dissipation at continuous and transient load.
4. Charger switching frequency, inductor ripple, saturation margin and losses.
5. Capacitor RMS ripple, voltage derating and transient response.
6. Battery charge current over the full pack voltage range.
7. Cell C-rate using the exact cell manufacturer's permitted charge current.
8. Thermal rise for charger IC, inductor, protection FETs, connector and pack contacts.
9. SYS load transient and brownout response.
10. Safe response to adapter removal, battery removal, invalid pack, NTC fault, over-temperature and short circuit.

No numeric value may be filled from guesswork where a selected datasheet or measured condition is required.

## 7. EVT-A test access and safety

The initial board should support bench testing without a battery installed:

- Use a programmable USB-C PD source or protocol analyzer for contract validation.
- Use an electronic load and current-limited bench supply for initial power-path testing.
- Use a battery simulator for charger configuration and fault testing before a real cell is connected.
- Measure input, SYS and battery-path current independently.
- Provide accessible ground and voltage test points.
- Validate protection and thermal behavior under controlled conditions.
- Keep the removable battery connector unpopulated until pack and protection design pass review.

Stop testing on unexpected heating, unstable regulation, incorrect PD negotiation, protection failure, smoke, odor or unexplained current draw.

## 8. Current blockers

- Exact USB-C receptacle not selected.
- Exact ESD and VBUS protection components not selected.
- TPS25751D configuration and exact schematic not reviewed against the current datasheet.
- BQ25798 external component calculations and complete design guide review outstanding.
- No exact cell/pack selected; charge profile and pack protection are therefore undefined.
- Battery connector and mechanical retention not selected.
- SYS voltage and downstream PMIC architecture not defined.
- No schematic capture, ERC, PCB layout, SI/PI or thermal simulation completed.
- No hardware has been fabricated or tested.

## 9. Next implementation actions

1. Obtain and review the current TI reference-design schematic, BOM, layout and design guide.
2. Cross-check every candidate connection against current TPS25751D and BQ25798 datasheets.
3. Select exact connector and protection parts from manufacturer datasheets.
4. Produce the detailed power-stage schematic with annotated component values and calculations.
5. Run schematic ERC and independent pin-by-pin review.
6. Only then create the EVT-A PCB placement, stack-up and routing constraints.

**Release rule:** this document is not permission to fabricate or energize a circuit.