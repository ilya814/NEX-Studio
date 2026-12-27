# NEX Phone — Clock and Reset Map — draft 0.1

Status: logical architecture only. Frequencies, oscillator part numbers, reset polarity, timing and clock-domain crossings remain TBD.

## 1. Design principles
- Use clocks only where required by selected devices and their datasheets.
- Keep always-on timekeeping independent of the application SoC main clock.
- Treat asynchronous reset and clock-domain crossings (CDC) as verification items.
- Do not derive a physical clock tree or assign frequencies from this document.
- Clock sources must meet consumer accuracy, jitter, phase-noise, startup and temperature requirements.

## 2. Proposed clock domains

| Domain | Consumers | Candidate source | Decisions required |
|---|---|---|---|
| CLK-AON | RTC, wake logic, power-key controller | Low-frequency crystal or PMIC clock | Accuracy, backup supply, load, startup |
| CLK-SOC-REF | NEX-64 clock generation | Board reference oscillator | Frequency, jitter, input standard, PLL |
| CLK-SOC-CORE | CPU and internal logic | On-chip PLL/divider | Frequency/voltage points, gating, monitoring |
| CLK-MEM | RAM controller and memory | SoC memory PLL or device-defined source | Protocol, rate, topology, timing |
| CLK-STORAGE | Boot/user storage | SoC controller/device source | Protocol, boot-safe rate, timing |
| CLK-DISPLAY | Display link and panel | SoC display PLL/controller | Panel datasheet, link rate, refresh modes |
| CLK-CAMERA | Camera sensors and image interface | SoC output and/or sensor oscillator | Master clock, link rate, synchronization |
| CLK-RADIO | Cellular/WLAN/GNSS | Radio-module specified reference | Accuracy, phase noise, coexistence |
| CLK-AUDIO | Codec and digital audio | Codec/SoC audio clock tree | Sample rates, master/slave, jitter |
| CLK-USB | USB PHY/controller and PD control | PHY reference and PD internal clock | USB generation and device requirements |

These are logical domains; shared sources require compatibility and noise-coupling review.

## 3. Reset domains

| Reset | Targets | Assert condition | Release condition |
|---|---|---|---|
| RST-POR | Always-on and power control | Supply invalid or POR condition | AON supply stable; supervisor criteria met |
| RST-SOC | NEX-64 logic | POR, watchdog, fatal clock/power fault or controlled reset | Required rails stable, reference clock valid |
| RST-MEM | RAM controller/device | POR or memory reinitialization | Memory rails/clock stable; init/training complete |
| RST-STORAGE | Boot/user storage | POR or recovery | Rails stable and device reset timing met |
| RST-DISPLAY | Panel and touch | POR or display recovery | Panel rails/clocks stable; panel sequence met |
| RST-CAMERA | Camera sensors | POR or camera recovery | Sensor rails and master clock stable |
| RST-RADIO | Modem and wireless modules | POR or controlled radio restart | Module rails/reference stable; host handshake |
| RST-USB | USB controller/PHY | POR or link recovery | PHY supply/reference stable |
| RST-AUDIO | Codec/audio subsystem | POR or codec recovery | Analog/digital rails and clocks stable |

## 4. Startup dependency proposal
1. Battery/USB protection and always-on supply become valid.
2. Power controller validates input and battery conditions.
3. Always-on clock and reset supervisor become operational.
4. System and SoC rails are enabled in datasheet-defined order.
5. SoC reference clock is validated; SoC reset may be released.
6. Boot storage and RAM initialize using selected-device procedures.
7. OS initializes display, touch, audio, sensors and connectivity.
8. Radio transmission remains disabled until initialization and safety checks permit it.

This is a dependency proposal, not a finalized timing sequence. Actual delays and power-good conditions come from selected device datasheets.

## 5. Safety and verification
- Reset assertion must remain safe during brownout and partial power loss.
- Reset release must be synchronized to destination clocks where required.
- Asynchronous inputs need suitable synchronizers or handshakes.
- CDC paths require structural review and assertions; simple synchronizers do not validate multi-bit transfers.
- Define recovery for clock loss, PLL unlock and watchdog faults.
- Debug reset must not bypass battery, thermal or electrical safety protection.
- Review radio reference routing for phase noise, spurs and coupling.

## 6. Open items
All frequencies, oscillator models, PLL ratios, reset polarities/timing, supervisor thresholds, clock muxes, gating, watchdog ownership and CDC implementation remain TBD.