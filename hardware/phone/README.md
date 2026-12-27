# NEX Phone — Hardware Architecture

Status: initial design draft  
Project: NEX original smartphone  
Processor platform: NEX-64 (in development)

## Design principle
The NEX Phone is an original smartphone design. Its processor, mainboard, power system, firmware and device architecture are designed as NEX components. No existing single-board computer or smartphone mainboard is used as the device's core.

## Approved product requirement: display size
The target display diagonal is **6.6 inches**, matching the full-rectangle screen size of the Samsung Galaxy A35 5G. The Galaxy A35 reference specification is 1080 × 2340 pixels, Super AMOLED and up to 120 Hz. These are recorded as target specifications for NEX Phone, not as a selected or electrically compatible panel. The A35's rounded-corner measurement is 6.4 inches; its actual visible area is smaller because of the corners and camera opening. Source: Samsung official specifications: https://www.samsung.com/uk/smartphones/galaxy-a/galaxy-a35-5g-awesome-lemon-128gb-sm-a356bzybeub/

**NEX display target (draft):**
- Diagonal: 6.6 inches (full rectangle)
- Resolution target: 1080 × 2340 (FHD+)
- Panel technology target: AMOLED
- Refresh-rate target: up to 120 Hz
- Touch: integrated capacitive touch, exact controller TBD
- Aspect ratio reference: 19.5:9
- Physical panel dimensions, active area, connector, interface, voltage and timing: TBD pending a real panel datasheet

The Galaxy A35 is a size/specification reference only. NEX Phone will have its own enclosure, board, electronics and software.

## Industrial-design direction: rear camera layout
The chosen direction is a **large, integrated camera island** on the rear of the phone rather than three separate camera rings placed independently on the back.

Design intent:
- Give the rear a distinctive, coherent NEX identity.
- Keep the camera openings and flash visually grouped in one defined area.
- Leave the exact number of cameras, sensor sizes, lens arrangement, island dimensions, materials and protrusion open until camera requirements and real module dimensions are known.
- The camera island must not be finalized before mechanical, optical, thermal and PCB placement reviews.

This is an industrial-design direction, not a selected camera module or a validated mechanical design.

## Industrial-design finish preference
The preferred visual direction is **black titanium with a subtle, fine shimmer**: a dark, premium-looking surface that catches light with a restrained metallic sparkle rather than looking glittery or glossy. The intended feel is mostly matte/satin, with a delicate reflective grain visible as the phone moves under light.

This is a material/finish direction, not yet a confirmed manufacturing specification. The exact titanium grade, coating or surface treatment, colour process, scratch resistance, fingerprint behavior, antenna isolation and production feasibility must be evaluated before selecting a real finish. The user has said the exact colour choice does not need to be finalized yet.

## Top-level hardware blocks
1. **NEX-SoC** — the original 64-bit application processor being designed in this project.
2. **Memory subsystem** — RAM interface and storage controller; exact memory technology and capacities remain to be selected.
3. **Power management** — battery input, charging, protection, voltage regulation and power sequencing.
4. **Display subsystem** — 6.6-inch target panel, display interface, touch controller and display power.
5. **Cellular subsystem** — cellular radio, RF front end, antennas, SIM/eSIM interface and baseband functions. This is a separate design track and must meet applicable cellular standards and certification requirements.
6. **Wireless connectivity** — Wi-Fi, Bluetooth, GNSS and their RF/antenna paths.
7. **Camera subsystem** — camera sensors, image data interfaces and camera power, arranged mechanically around the selected camera-island direction.
8. **Audio subsystem** — microphones, speakers, audio conversion and routing.
9. **Sensors** — motion, orientation, proximity, ambient light and other selected sensors.
10. **USB and expansion** — charging/data port, debugging interface and internal expansion connections.
11. **Mainboard and interconnect** — PCB, power rails, clocks, reset, buses, connectors and signal integrity.
12. **Mechanical design** — enclosure, buttons, speaker openings, camera island, thermal path and antenna clearances.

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
Battery capacity, RAM and storage capacity, camera configuration, cellular generations/bands, body dimensions, thickness, target cost and operating-system feature set remain open. The display's physical panel model and interface are also not yet selected.

## Next engineering session

**Start here:** [START-HERE.md](START-HERE.md). It contains the approved requirements, repository map, current implementation boundaries, blockers and exact first engineering deliverable for Phase 5A.
