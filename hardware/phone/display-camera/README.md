# NEX Phone — Display and Camera Architecture (draft 0.1)

Status: subsystem plan. Panel and camera modules are not selected.

## Display subsystem
Define panel size, resolution, refresh rate, brightness, touch technology, cover glass, orientation, connector and mechanical envelope. The SoC must provide a compatible display controller or a separately designed display bridge. Interface selection (including lane count, bandwidth and electrical levels) must follow the actual SoC and panel specifications.

Required supporting functions may include panel power sequencing, backlight/brightness control, touch controller, ESD protection and display reset/interrupt signals.

## Camera subsystem
For each camera define use case, sensor format, resolution, frame rate, optical format, lens, focus mechanism, stabilization, flash and calibration requirements. Confirm the NEX-SoC camera interface, bandwidth, clocking, control bus and image-processing capability before choosing sensors.

## Image processing
The NEX platform must define sensor drivers, image capture pipeline, ISP strategy, color processing, autofocus/exposure control, camera permissions and secure handling of captured media. Do not assume the initial NEX-SoC includes an ISP; this is an unresolved architecture decision.

## Validation
Test signal integrity, timing, touch accuracy, brightness uniformity, thermal behavior, camera image quality, low-light performance, focus, video stability, ESD and mechanical durability.