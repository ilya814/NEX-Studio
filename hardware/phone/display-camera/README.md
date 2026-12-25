# NEX Phone — Display and Camera Architecture (draft 0.3)

Status: subsystem plan. No display panel or camera module has been selected.

## Display target

The user-selected screen size is **6.6 inches diagonal**, matching the full-rectangle size of the Samsung Galaxy A35 5G. The following are NEX target specifications, not a commitment to use the Samsung panel:

| Property | NEX target | Status |
|---|---|---|
| Diagonal | 6.6 in full rectangle | User-approved target |
| Resolution | 1080 × 2340 (FHD+) | Target |
| Technology | AMOLED | Target |
| Refresh rate | Up to 120 Hz | Target |
| Aspect ratio | 19.5:9 reference | Target |
| Touch | Capacitive multi-touch | Controller TBD |
| Panel model | Not selected | Open |
| Display interface | Not defined | Depends on NEX-SoC |
| Connector/pinout | Not defined | Datasheet required |
| Power rails/timing | Not defined | Datasheet required |
| Brightness/cover glass | Not defined | Open |

Reference: Samsung Galaxy A35 5G official specifications list a 6.6-inch full-rectangle FHD+ Super AMOLED display with refresh rate up to 120 Hz. The rounded-corner measurement is 6.4 inches and the actual visible area is reduced by the corners and camera opening. Samsung reference: https://www.samsung.com/uk/smartphones/galaxy-a/galaxy-a35-5g-awesome-lemon-128gb-sm-a356bzybeub/

The Galaxy A35 is a dimensional/specification reference only. NEX Phone is an original design; this does not mean its display module is interchangeable with the A35.

## Rear industrial-design direction

**Chosen direction: one large, integrated camera island.** The rear camera lenses and flash will be visually grouped in a single defined island, rather than presented as three completely separate camera rings.

Still open:
- Number and purpose of rear cameras.
- Sensor and lens specifications.
- Camera-island shape, position, dimensions, material and finish.
- Lens spacing, flash position and protrusion.
- Front camera placement.

The island is a visual/mechanical direction only. Its final dimensions must follow selected camera modules, optical clearances, PCB placement, enclosure strength and thermal review. No camera hardware has been selected.

## Display engineering work still required
- Find candidate 6.6-inch panels with manufacturer datasheets and lifecycle/availability information.
- Compare native resolution, refresh modes, brightness, touch controller, interface, lane count, bandwidth and electrical levels.
- Confirm the NEX-SoC has a compatible display controller or design a suitable bridge.
- Define panel power sequencing, reset, brightness control, ESD protection and touch interrupt signals.
- Obtain the exact mechanical outline, active area, connector location and mounting requirements.
- Validate signal integrity, timing, touch accuracy, brightness uniformity, thermal behavior and ESD.

## Camera subsystem
For each camera define use case, sensor format, resolution, frame rate, optical format, lens, focus mechanism, stabilization, flash and calibration requirements. Confirm the NEX-SoC camera interface, bandwidth, clocking, control bus and image-processing capability before choosing sensors.

## Image processing
The NEX platform must define sensor drivers, image capture pipeline, ISP strategy, color processing, autofocus/exposure control, camera permissions and secure handling of captured media. Do not assume the initial NEX-SoC includes an ISP; this is an unresolved architecture decision.

## Validation
Test signal integrity, timing, touch accuracy, brightness uniformity, thermal behavior, camera image quality, low-light performance, focus, video stability, ESD and mechanical durability.
