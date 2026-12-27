# NEX Phone — Security Threat Model — draft 0.1

Status: initial architecture threat model. This is a design checklist, not a security audit or certification.

## 1. Security objectives
1. Protect user data at rest and in transit.
2. Prevent unauthorized boot stages, firmware and OS images from executing.
3. Isolate privileged services, applications and hardware control.
4. Protect credentials, cryptographic keys and biometric templates.
5. Preserve recovery without an unauthenticated downgrade path.
6. Keep battery, charging, thermal and radio safety independent of ordinary applications.
7. Provide a secure update and vulnerability-response process.

## 2. Assets
Boot ROM/root of trust; bootloader and firmware; kernel and privileged services; user files and app data; credentials and keys; cellular/WLAN identities; camera/microphone/sensor data; update/recovery partitions; debug/test access; battery and charging control.

## 3. Trust boundaries
- TB-01: External ports/enclosure ↔ internal electronics.
- TB-02: Boot ROM/root of trust ↔ mutable boot firmware.
- TB-03: Bootloader ↔ kernel/system image.
- TB-04: Kernel/privileged services ↔ user applications.
- TB-05: Application processor ↔ cellular modem/baseband.
- TB-06: Application processor ↔ Wi-Fi/BT/GNSS.
- TB-07: OS ↔ camera, microphone, location and sensors.
- TB-08: USB-C/charging controller ↔ system power domains.
- TB-09: Debug/test interface ↔ production device.
- TB-10: Removable battery ↔ charger/power path.

## 4. Threat register

| ID | Threat | Impact | Required mitigation/design work |
|---|---|---|---|
| TH-01 | Modified boot image | Persistent compromise | Hardware root of trust, signed boot chain, key lifecycle |
| TH-02 | Firmware downgrade | Re-exploitation | Authenticated version policy and protected anti-rollback |
| TH-03 | App escapes sandbox | Data/system compromise | MMU, privilege model, isolation, syscall validation |
| TH-04 | Malicious USB peripheral | Data theft or damage | Port protection, role policy, restricted data/debug access |
| TH-05 | Modem/radio firmware compromise | Network/privacy compromise | Component isolation, signed firmware where supported |
| TH-06 | Debug port exposed | Unauthorized access | Production lock, authenticated unlock, audit |
| TH-07 | Lost/stolen phone | Data disclosure | User-data encryption, secure lock, credential throttling |
| TH-08 | Malicious/interrupted update | Compromise or bricking | Signed updates, atomic install, recovery and power-failure tests |
| TH-09 | Sensor misuse | Privacy breach | Runtime permissions, indicators, hardware mute options |
| TH-10 | Battery/charger fault | Fire, injury or board damage | Independent pack protection, temperature sensing, qualified charger |
| TH-11 | Fault injection/glitching | Trust bypass | SoC fault response, secure boot hardening, monitoring |
| TH-12 | RF/EM side-channel | Information leakage or radio failure | Layout review, shielding where appropriate, emissions testing |
| TH-13 | Supply-chain substitution | Counterfeit/compromised components | Approved vendors, traceable procurement, firmware provenance |
| TH-14 | Secrets in logs/backups | Privacy compromise | Data minimization, redaction, encryption, retention/deletion policy |

## 5. Security architecture requirements
- Define privilege levels, exception entry, memory protection and secure boundaries before OS porting.
- Establish a hardware root-of-trust strategy before boot ROM and secure boot implementation.
- Use established cryptographic standards selected at implementation time; do not invent cryptographic primitives.
- Protect keys and provisioning secrets; define manufacturing injection, rotation, revocation and recovery.
- Require signed firmware/OS updates and define rollback policy.
- Isolate modem/radio interfaces from application privileges as far as selected components allow.
- Restrict production debug and define authenticated service access.
- Keep battery protection, charge limits and thermal shutdown independent of OS.
- Threat-model physical attacks, supply-chain compromise and repair workflows.

## 6. Verification plan
Review boot-chain transitions and malformed images; test signature and rollback rejection; test app isolation and IPC authorization; review USB/debug access; fuzz externally reachable parsers; inspect logs/crash dumps/backups for secrets; perform fault-injection and side-channel assessment when prototype hardware exists.

## 7. Open decisions
Root-of-trust implementation, secure element strategy, crypto accelerator, key provisioning, privilege model, MMU, modem isolation, update format, anti-rollback storage and production debug policy are not selected.

## 8. Non-claims
No security audit, penetration test, cryptographic certification or secure-boot implementation has been completed. This document records intended requirements and unresolved work only.