export const DEFAULT_BATTERY_PROTECTION = Object.freeze({
  protectionArchitecture: "pack-level",
  cellMonitor: "TBD",
  protectorPartNumber: "",
  overVoltagePerCell: null,
  underVoltagePerCell: null,
  overCurrentLimitA: null,
  shortCircuitProtection: true,
  temperatureSensorCount: 2,
  chargeTempMinC: null,
  chargeTempMaxC: null,
  dischargeTempMinC: null,
  dischargeTempMaxC: null,
  connectorPartNumber: "",
  connectorContinuousCurrentA: null,
  connectorContactCount: null,
  keyedConnector: true,
  recessedContacts: true,
  reverseInsertionProtection: true,
  packIdentification: "TBD",
  fuelGaugePartNumber: "",
  replaceableWithoutBoardRemoval: true,
  hotSwap: false
});

export function createBatteryProtection(input = {}) {
  const value = { ...DEFAULT_BATTERY_PROTECTION, ...(input || {}) };
  for (const key of ["overVoltagePerCell","underVoltagePerCell","overCurrentLimitA","connectorContinuousCurrentA","connectorContactCount","chargeTempMinC","chargeTempMaxC","dischargeTempMinC","dischargeTempMaxC"]) {
    value[key] = value[key] === "" || value[key] == null ? null : Number(value[key]);
  }
  for (const key of ["protectorPartNumber","cellMonitor","connectorPartNumber","fuelGaugePartNumber","packIdentification"]) value[key] = String(value[key] ?? "");
  value.temperatureSensorCount = Number(value.temperatureSensorCount);
  for (const key of ["shortCircuitProtection","keyedConnector","recessedContacts","reverseInsertionProtection","replaceableWithoutBoardRemoval","hotSwap"]) value[key] = Boolean(value[key]);
  return value;
}

export function validateBatteryProtection(input = {}, battery = {}) {
  const p = createBatteryProtection(input);
  const issues = [];
  const warn = message => issues.push({level:"warning",message});
  const error = message => issues.push({level:"error",message});
  if (!p.protectorPartNumber.trim()) warn("Selecteer een concrete protection-IC of documenteer de gekozen beschermingsarchitectuur.");
  if (!(p.overVoltagePerCell > 0)) warn("Maximale celspanning ontbreekt; haal de grens uit de exacte cel- en protector-datasheets.");
  if (!(p.underVoltagePerCell > 0)) warn("Minimale celspanning ontbreekt; bepaal deze uit de cel-datasheet en systeemvereisten.");
  if (p.overVoltagePerCell != null && p.underVoltagePerCell != null && p.underVoltagePerCell >= p.overVoltagePerCell) error("Undervoltagegrens moet lager zijn dan de overvoltagegrens.");
  if (!(p.overCurrentLimitA > 0)) warn("Pack-overcurrentlimiet is nog niet bepaald.");
  if (!p.shortCircuitProtection) error("Kortsluitbeveiliging staat uit; dit is een blokkerende veiligheidsvereiste.");
  if (!Number.isInteger(p.temperatureSensorCount) || p.temperatureSensorCount < 1 || p.temperatureSensorCount > 8) error("Aantal temperatuursensoren moet 1 t/m 8 zijn.");
  if (p.chargeTempMinC == null || p.chargeTempMaxC == null) warn("Laadtemperatuurvenster moet volgens de gekozen cel-datasheet worden ingevuld.");
  if (p.dischargeTempMinC == null || p.dischargeTempMaxC == null) warn("Ontlaadtemperatuurvenster moet volgens de gekozen cel-datasheet worden ingevuld.");
  if (p.chargeTempMinC != null && p.chargeTempMaxC != null && p.chargeTempMinC >= p.chargeTempMaxC) error("Laadtemperatuur-minimum moet lager zijn dan het maximum.");
  if (p.dischargeTempMinC != null && p.dischargeTempMaxC != null && p.dischargeTempMinC >= p.dischargeTempMaxC) error("Ontlaadtemperatuur-minimum moet lager zijn dan het maximum.");
  if (!p.connectorPartNumber.trim()) warn("Batterijconnector is nog niet geselecteerd.");
  if (!(p.connectorContinuousCurrentA > 0)) warn("Continue connectorstroomrating ontbreekt.");
  if (p.connectorContinuousCurrentA != null && battery.packChargeCurrentA > p.connectorContinuousCurrentA) error("Berekende laadstroom overschrijdt de ingevoerde continue connectorrating; controleer ook ontlaadpieken en derating.");
  if (!Number.isInteger(p.connectorContactCount) || p.connectorContactCount < 2) warn("Aantal connectorcontacten is nog niet vastgelegd.");
  if (!p.keyedConnector || !p.recessedContacts || !p.reverseInsertionProtection) error("Connector moet mechanisch gecodeerd zijn, verzonken contacten hebben en omgekeerd plaatsen voorkomen.");
  if (p.replaceableWithoutBoardRemoval !== true) warn("De batterijinterface wijkt af van de eis dat de batterij zonder moederborddemontage vervangbaar is.");
  if (p.hotSwap) warn("Hot-swap is ingeschakeld; dit vereist een afzonderlijk ontworpen en gevalideerd power-continuity-pad.");
  if (p.packIdentification === "TBD") warn("Pack-identificatie en geldigheidsdetectie moeten nog worden ontworpen.");
  return issues;
}
