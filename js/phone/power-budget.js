export const DEFAULT_POWER_LOADS = Object.freeze([
  { id:"soc", name:"NEX-SoC", averagePowerW:0, peakPowerW:0 },
  { id:"memory", name:"RAM & opslag", averagePowerW:0, peakPowerW:0 },
  { id:"display", name:"Display & touch", averagePowerW:0, peakPowerW:0 },
  { id:"cellular", name:"Mobiel modem / RF", averagePowerW:0, peakPowerW:0 },
  { id:"wifi", name:"Wi-Fi / Bluetooth / GNSS", averagePowerW:0, peakPowerW:0 },
  { id:"camera", name:"Camera's", averagePowerW:0, peakPowerW:0 },
  { id:"audio", name:"Audio", averagePowerW:0, peakPowerW:0 },
  { id:"sensors", name:"Sensoren / overige", averagePowerW:0, peakPowerW:0 }
]);

export function createPowerBudget(input = {}) {
  const source = Array.isArray(input.loads) ? input.loads : [];
  const loads = DEFAULT_POWER_LOADS.map(base => {
    const found = source.find(item => item.id === base.id) || {};
    return { ...base, averagePowerW:Number(found.averagePowerW ?? 0), peakPowerW:Number(found.peakPowerW ?? 0) };
  });
  return { usableEnergyPercent:Number(input.usableEnergyPercent ?? 85), loads };
}

export function calculatePowerBudget(input = {}, battery = {}) {
  const budget = createPowerBudget(input);
  const averagePowerW = budget.loads.reduce((sum,load)=>sum+load.averagePowerW,0);
  const peakPowerW = budget.loads.reduce((sum,load)=>sum+load.peakPowerW,0);
  const energyWh = Number(battery.energyWh || 0) * budget.usableEnergyPercent / 100;
  const estimatedRuntimeHours = averagePowerW > 0 ? energyWh / averagePowerW : null;
  return { ...budget, averagePowerW, peakPowerW, usableEnergyWh:energyWh, estimatedRuntimeHours };
}

export function validatePowerBudget(input = {}) {
  const budget = createPowerBudget(input);
  const issues = [];
  if (!(budget.usableEnergyPercent > 0 && budget.usableEnergyPercent <= 100)) issues.push({level:"error",message:"Bruikbare energie moet groter dan 0 en maximaal 100% zijn."});
  for (const load of budget.loads) {
    if (!Number.isFinite(load.averagePowerW) || load.averagePowerW < 0) issues.push({level:"error",message:load.name+": gemiddeld vermogen moet 0 W of hoger zijn."});
    if (!Number.isFinite(load.peakPowerW) || load.peakPowerW < 0) issues.push({level:"error",message:load.name+": piekvermogen moet 0 W of hoger zijn."});
    if (load.peakPowerW > 0 && load.averagePowerW > load.peakPowerW) issues.push({level:"warning",message:load.name+": gemiddeld vermogen ligt boven het opgegeven piekvermogen."});
  }
  if (budget.loads.every(load=>load.averagePowerW===0)) issues.push({level:"warning",message:"Vul gemeten of onderbouwde gemiddelde vermogens in; runtime is nog niet berekenbaar."});
  return issues;
}
