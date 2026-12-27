# NEX Phone — USB-C PD and charger candidate review (draft 0.1)

**Status:** datasheet/product-page screening only. No component is approved and no schematic is released.

## 1. Required capability

- USB-C Power Delivery sink supporting an input contract sufficient for the 65 W product target.
- Battery charger suitable for investigating a 2-series-cell lithium-ion/polymer pack.
- Power-path operation so the phone can run while charging.
- Input and battery voltage/current monitoring and temperature-based charge control.
- Hardware protection and safe behavior when the phone OS is not running.
- Exact cell charge profile must be selected from the chosen cell manufacturer's datasheet.

The 65 W target corresponds to a possible 20 V × 3.25 A input contract. A 20 V × 5 A capable input path provides headroom, but does not mean the phone should always draw 100 W or that the battery receives 65 W.

## 2. Candidate A — USB-C PD controller

### Texas Instruments TPS25751D

Official product page: https://www.ti.com/product/TPS25751  
Official datasheet: https://www.ti.com/lit/ds/symlink/tps25751.pdf

Manufacturer-listed properties include:
- Product status: ACTIVE.
- USB-C PD controller, PD 3.1 certified.
- TPS25751D integrated bidirectional power path rated up to 20 V / 5 A.
- PPS sink support and I2C controller interface for supported TI battery chargers.
- USB-C attach/orientation handling, CC control and moisture detection features.

**Screening result:** strong candidate for the USB-C PD control function. Exact package variant, configuration, USB data routing, protection, thermal design and required external circuitry still need datasheet-level review.

## 3. Candidate B — battery charger / power path

### Texas Instruments BQ25798

Official product page: https://www.ti.com/product/BQ25798  
Official datasheet: https://www.ti.com/lit/ds/symlink/bq25798.pdf

Manufacturer-listed properties include:
- Product status: ACTIVE.
- 1–4 series-cell Li-ion/Li-polymer charger.
- Buck-boost charging architecture.
- Up to 5 A charge-current capability (device maximum; system thermal/current limits may be lower).
- Input range listed as 3.6 V to 24 V.
- Integrated power path, battery temperature monitoring and I2C control.
- Supports 2S battery configuration.

**Screening result:** technically relevant candidate for the proposed 2S battery direction and USB-C input architecture. It is not yet approved: exact operating conditions, thermal limits, inductor/capacitor choices, battery current limits, layout and system load sharing must be calculated.

## 4. Reference design

Texas Instruments TIDA-050047:
https://www.ti.com/tool/TIDA-050047

TI's current reference-design documentation describes a 2–4 cell USB-C PD charging design using the TPS25751D and BQ25798 family, with input capability up to 20 V / 5 A and charging current up to 5 A subject to design conditions. The reference design provides schematic, BOM, layout and design-guide files.

This is valuable evidence that the controller/charger pairing is an intended architecture. It is **not** proof that a copied circuit will be safe or suitable for NEX Phone. NEX must independently validate battery profile, thermal performance, component ratings, PCB layout, USB-C behavior and protection.

## 5. Important correction to earlier reference notes

The older TPS25750 is marked by TI as **not recommended for new designs**. It must not be the default new-design choice. The active TPS25751 family is the more appropriate candidate to investigate.

## 6. Candidate register

| Function | Candidate | Manufacturer status | NEX status |
|---|---|---|---|
| USB-C PD controller | TPS25751D | Active | Candidate only |
| Multi-cell charger/power path | BQ25798 | Active | Candidate only |
| Reference architecture | TIDA-050047 | Published TI reference design | Research reference only |
| USB-C receptacle | Not selected | TBD | Open |
| VBUS protection/ESD | Not selected | TBD | Open |
| Battery pack protection/monitor | Not selected | TBD | Open |
| Battery connector | Not selected | TBD | Open |
| 2S cells | Not selected | TBD | Open |
| Inductor/passives | Not selected | TBD | Open |
| System PMIC/regulators | Not selected | TBD | Open |

## 7. Next verification work

Before schematic capture:
1. Download and review the current TPS25751 and BQ25798 datasheet revisions and the TIDA-050047 design guide.
2. Confirm exact TPS25751 variant and power-path capability for sink-only or desired role behavior.
3. Calculate the complete 65 W input path and thermal dissipation at the intended contract.
4. Select a real 2S cell/pack with explicit permitted charge voltage/current and temperature limits.
5. Calculate pack current, cell C-rate, charger thermal limits and system power sharing.
6. Select USB-C connector, VBUS protection, battery protection, thermistors and connector using official datasheets.
7. Build a full schematic and independent safety review before any board or battery is connected.

No circuit has been fabricated, simulated or tested. No battery charging safety claim is made.
