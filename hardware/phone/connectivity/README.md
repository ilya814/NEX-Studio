# NEX Phone — Connectivity and RF Architecture (draft 0.1)

Status: functional architecture only. No modem, RF chipset, antenna or radio band has been selected.

## Connectivity subsystems
- Cellular: modem/baseband, RF transceiver, front-end modules, filters, switches, power amplification/low-noise amplification, antenna tuning and SIM/eSIM interface.
- Wi-Fi and Bluetooth: radio subsystem, coexistence control and antenna path.
- GNSS: receiver, antenna path and time/location interface.
- NFC: optional near-field subsystem and antenna, subject to product requirements.
- USB-C: wired data, charging and accessory interface; capabilities TBD.

## Cellular is not just a connector
A functioning cellular phone requires a compatible modem/baseband, RF front end, supported bands, calibrated antennas, SIM/eSIM provisioning, protocol software, carrier/network compatibility and regulatory approval. NEX-SoC alone cannot provide cellular service without this complete subsystem.

## RF design requirements
- Establish target regions, supported bands and radio technologies first.
- Obtain real RF component datasheets and reference designs.
- Calculate and validate controlled-impedance RF traces and matching networks.
- Design antenna geometry around the final enclosure, display, battery, hand position and ground structure.
- Plan RF isolation, shielding, coexistence and desense testing.
- Characterize radiated performance in an appropriate lab.

## Compliance and security
Radio equipment must meet applicable regional requirements and certification regimes before being marketed or operated. Cellular certification and carrier acceptance are separate from basic PCB functionality. Secure provisioning, baseband update policy and radio attack-surface review are required.

## Open decisions
Target countries, cellular generations/bands, SIM/eSIM, Wi-Fi generation, Bluetooth version, GNSS features, NFC, antenna count and enclosure constraints remain TBD. Do not claim network compatibility until tested and certified.