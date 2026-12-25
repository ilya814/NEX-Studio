export const DEFAULT_BATTERY_DESIGN = Object.freeze({
  seriesCells: 2,
  parallelCells: 1,
  cellCapacityMah: 3000,
  cellNominalVoltage: 3.85,
  usbInputWatts: 65,
  chargePowerSharePercent: 80,
  conversionEfficiencyPercent: 90,
  maxCellChargeRateC: null,
  removable: true,
  requirePowerOffForRemoval: true
});

export function createBatteryDesign(input = {}) {
  const value = { ...DEFAULT_BATTERY_DESIGN, ...(input || {}) };
  for (const key of ["seriesCells", "parallelCells", "cellCapacityMah", "cellNominalVoltage", "usbInputWatts", "chargePowerSharePercent", "conversionEfficiencyPercent"]) {
    value[key] = Number(value[key]);
  }
  value.maxCellChargeRateC = value.maxCellChargeRateC === "" || value.maxCellChargeRateC == null ? null : Number(value.maxCellChargeRateC);
  value.removable = Boolean(value.removable);
  value.requirePowerOffForRemoval = Boolean(value.requirePowerOffForRemoval);
  return value;
}

export function calculateBatteryDesign(input = {}) {
  const d = createBatteryDesign(input);
  const packVoltage = d.seriesCells * d.cellNominalVoltage;
  const packCapacityMah = d.parallelCells * d.cellCapacityMah;
  const energyWh = packVoltage * packCapacityMah / 1000;
  const allocatedChargePowerW = d.usbInputWatts * d.chargePowerSharePercent / 100 * d.conversionEfficiencyPercent / 100;
  const packChargeCurrentA = packVoltage > 0 ? allocatedChargePowerW / packVoltage : 0;
  const cellChargeCurrentA = d.parallelCells > 0 ? packChargeCurrentA / d.parallelCells : 0;
  const cellRateC = d.cellCapacityMah > 0 ? cellChargeCurrentA / (d.cellCapacityMah / 1000) : 0;
  return { ...d, packVoltage, packCapacityMah, energyWh, allocatedChargePowerW, packChargeCurrentA, cellChargeCurrentA, cellRateC };
}

export function validateBatteryDesign(input = {}) {
  const d = createBatteryDesign(input);
  const issues = [];
  if (!Number.isInteger(d.seriesCells) || d.seriesCells < 1 || d.seriesCells > 6) issues.push({ level: "error", message: "Seriescellen moet een geheel getal van 1 t/m 6 zijn." });
  if (!Number.isInteger(d.parallelCells) || d.parallelCells < 1 || d.parallelCells > 8) issues.push({ level: "error", message: "Parallelcellen moet een geheel getal van 1 t/m 8 zijn." });
  if (!(d.cellCapacityMah > 0)) issues.push({ level: "error", message: "Celcapaciteit moet groter zijn dan 0 mAh." });
  if (!(d.cellNominalVoltage > 0 && d.cellNominalVoltage <= 5)) issues.push({ level: "error", message: "Nominale celspanning moet groter dan 0 en maximaal 5 V zijn." });
  if (!(d.usbInputWatts > 0 && d.usbInputWatts <= 240)) issues.push({ level: "error", message: "USB-ingangsvermogen moet tussen 0 en 240 W liggen." });
  if (!(d.chargePowerSharePercent >= 0 && d.chargePowerSharePercent <= 100)) issues.push({ level: "error", message: "Laadvermogenaandeel moet tussen 0 en 100% liggen." });
  if (!(d.conversionEfficiencyPercent > 0 && d.conversionEfficiencyPercent <= 100)) issues.push({ level: "error", message: "Rendement moet groter dan 0 en maximaal 100% zijn." });
  if (d.maxCellChargeRateC != null && (!(d.maxCellChargeRateC > 0) || !Number.isFinite(d.maxCellChargeRateC))) issues.push({ level: "error", message: "Maximale cel-laadsnelheid moet leeg zijn of groter dan 0 C." });
  const result = calculateBatteryDesign(d);
  if (d.maxCellChargeRateC != null && result.cellRateC > d.maxCellChargeRateC) issues.push({ level: "error", message: "Berekende cel-C-rate overschrijdt de ingevoerde limiet; verlaag laadvermogen of kies cellen met een passende datasheet." });
  if (d.maxCellChargeRateC == null) issues.push({ level: "warning", message: "Cel-C-rate kan nog niet worden goedgekeurd: maximale laad-C-rate uit de cel-datasheet ontbreekt." });
  if (!d.removable) issues.push({ level: "warning", message: "Dit ontwerp wijkt af van de gekozen vervangbare batterij." });
  if (!d.requirePowerOffForRemoval) issues.push({ level: "warning", message: "Hot-swap is ingeschakeld als ontwerpintentie en vereist een aparte power-continuity-architectuur." });
  return issues;
}
