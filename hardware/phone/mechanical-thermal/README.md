# NEX Phone — Mechanical and Thermal Architecture (draft 0.2)

Status: mechanical envelope not frozen; no physical prototype exists.

## Industrial-design material and finish direction

The preferred exterior direction is **black titanium with a subtle, fine shimmer**. The intended appearance is a deep black, mostly matte/satin finish with a restrained metallic grain that catches light when the phone moves. It should look refined and premium, not glitter-covered or mirror-glossy.

This is a visual preference, not a confirmed material process. Before specifying production, evaluate:
- Suitable titanium grade and whether titanium is appropriate for the frame, rear cover or only selected exterior parts.
- Surface finishing options such as bead blasting, brushing, PVD or other durable coatings; no process is selected yet.
- Colour consistency, shimmer/grain uniformity, scratch and wear resistance, fingerprints and repairability.
- RF antenna performance: a continuous metal enclosure can block or detune wireless antennas, so antenna windows, insulating breaks and RF-transparent materials may be required.
- Manufacturing cost, machining/forming limits, mass and thermal behavior.

The exact shade and finish are intentionally not frozen yet.

## Mechanical definition
The industrial design must define overall dimensions, thickness, mass target, display opening, button positions, USB-C location, speaker/microphone openings, camera windows, antenna zones, SIM access, fasteners, seals and serviceability.

## Internal packaging
Reserve volumes for mainboard, battery, display stack, cameras, speakers, microphones, haptic actuator, antennas, shields and structural frame. Component placement must be checked against drop loads, connector insertion, assembly tolerances and repair access.

## Thermal design
Identify heat sources and worst-case concurrent workloads: SoC, memory, display, charging, cellular transmit and power conversion. Define safe touch-temperature targets and component junction limits from their datasheets. Model heat paths through PCB, shields, graphite/thermal interface materials and chassis.

## Reliability
Plan drop, bend, vibration, connector-cycle, ingress-protection and thermal-cycle tests appropriate to the intended product. Water resistance requires a complete enclosure/seal design and verification, not just adhesive.

## Open decisions
Dimensions, weight, exact titanium grade and finish process, ingress target, repairability target, thermal limits, drop-test profile and manufacturing process remain TBD.