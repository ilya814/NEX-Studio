# NEX Phone — Power Design References

These are engineering starting points, not selected components. An evaluation/reference design is not automatically compatible with NEX Phone.

## USB-C PD and multi-cell battery charging

### Texas Instruments TIDA-050047
Official page: https://www.ti.com/tool/TIDA-050047

TI describes an integrated USB Type-C / USB Power Delivery and charging reference design for 2–4 series-cell batteries. It supports up to 20 V / 5 A input and uses a TPS25750 USB-PD controller with a BQ25798 battery charger/power-path controller. TI's design guide describes a 66 W sink configuration.

Relevance: a credible architecture to investigate for the NEX 65 W charging target and a multi-cell removable pack.

Limitations:
- This is not a NEX component selection.
- Cell count, electrical limits, thermal design, layout and firmware must be checked against the exact NEX pack and system loads.
- It does not prove that a candidate NEX cell can safely accept the desired charge rate.
- Do not copy its schematic or PCB layout without full datasheet and design review.

## Single-cell comparison

### Texas Instruments PMP23456
Official page: https://www.ti.com/tool/PMP23456

This 1-cell USB-C PD reference uses a TPS25730S PD controller and BQ25638 charger. It negotiates 5 V / 3 A or 9 V / 3 A, up to 27 W input. Useful as a comparison, but below the NEX 65 W target.

## General battery charger principles

### Monolithic Power Systems — Battery Charger Fundamentals
https://www.monolithicpower.com/en/learning/resources/battery-charger-fundamentals

Background on how series-cell count, input voltage, charge current and power-path behavior determine charger topology. Final values must come from selected-part datasheets.

## NEX engineering rule

A reference design can guide architecture but cannot replace exact component datasheets, cell charge/discharge limits, power and thermal calculations, schematic/PCB review, prototype testing and safety validation.


## Current-generation USB-C PD controller note

### Texas Instruments TPS25751
Official product page: https://www.ti.com/product/TPS25751  
Official datasheet: https://www.ti.com/lit/ds/symlink/tps25751.pdf

TI lists TPS25751 as ACTIVE and documents PD 3.1 support, PPS sink support, and integrated power-path options. The TPS25751D variant is the candidate to review for the 20 V / 5 A bidirectional path.

**Lifecycle correction:** TI marks TPS25750 as **not recommended for new designs**. Keep it only as historical context for the earlier reference design; do not select it for a new NEX Phone design by default.

See [USB-C PD and charger candidate review](usb-c-charging-candidate-review.md) for the current candidate screening. No component is approved.
