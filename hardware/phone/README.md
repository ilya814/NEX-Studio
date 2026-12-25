# NEX Phone — Hardware Architecture

Status: initial design draft  
Project: NEX original smartphone  
Processor platform: NEX-64 (in development)

## Design principle

The NEX Phone is an original smartphone design. Its processor, mainboard, power system, firmware and device architecture are designed as NEX components. No existing single-board computer or smartphone mainboard is used as the device's core.

## Top-level hardware blocks

1. **NEX-SoC** — the original 64-bit application processor being designed in this project.
2. **Memory subsystem** — RAM interface and storage controller; exact memory technology and capacities remain to be selected.
3. **Power management** — battery input, charging, protection, voltage regulation and power sequencing.
4. **Display subsystem** — display panel interface, touch controller and display power.
5. **Cellular subsystem** — cellular radio, RF front end, antennas, SIM/eSIM interface and baseband functions. This is a separate design track and must meet applicable cellular standards and certification requirements.
6. **Wireless connectivity** — Wi-Fi, Bluetooth, GNSS and their RF/antenna paths.
7. **Camera subsystem** — camera sensors, image data interfaces and camera power.
8. **Audio subsystem** — microphones, speakers, audio conversion and routing.
9. **Sensors** — motion, orientation, proximity, ambient light and other selected sensors.
10. **USB and expansion** — charging/data port, debugging interface and internal expansion connections.
11. **Mainboard and interconnect** — PCB, power rails, clocks, reset, buses, connectors and signal integrity.
12. **Mechanical design** — enclosure, buttons, speaker openings, camera openings, thermal path and antenna clearances.

## Initial engineering constraints

- The NEX-SoC is not yet a completed or validated silicon chip. Phone integration depends on a working and verified processor implementation.
- No component is considered electrically compatible until its voltage, interface, timing, pinout, power demand and physical footprint have been checked against its datasheet.
- The cellular subsystem cannot be treated as a simple software feature. RF design, protocol implementation, regulatory approval and carrier/network compatibility are required for a real phone.
- The design files in this repository describe and develop the hardware. They do not by themselves prove that a physical board works.

## Build order

1. Freeze phone-level requirements and block diagram.
2. Define the NEX mainboard interfaces and power domains.
3. Complete and verify the NEX-SoC RTL.
4. Select and validate memory, power, display, connectivity and peripheral interfaces.
5. Design the schematic and PCB with real component datasheets and footprints.
6. Run electrical, timing, thermal and RF reviews.
7. Build prototypes and perform laboratory validation.
8. Prepare manufacturing and required regulatory certifications.

## Open requirements

The following are intentionally not guessed yet: display size/resolution, battery capacity, RAM and storage capacity, camera configuration, cellular generations/bands, dimensions, thickness, target cost and operating-system feature set.
