export const BUS_TYPES=["I2C","SPI","UART","USB 2.0","USB 3.x","PCIe","MIPI DSI","LPDDR","UFS","SDIO","AXI","GPIO"];
export function createBus({name,type,from,to,frequency="",width=1,voltage=1.8}){return {id:crypto.randomUUID(),name:name||type+" bus",type,from,to,frequency,width:Number(width)||1,voltage:Number(voltage)||1.8};}
export function validateBuses(buses,components){const ids=new Set(components.map(c=>c.id));return buses.map(bus=>({...bus,valid:ids.has(bus.from)&&ids.has(bus.to)&&bus.from!==bus.to&&BUS_TYPES.includes(bus.type)}));}
export function getBusSummary(buses){return BUS_TYPES.map(type=>({type,count:buses.filter(bus=>bus.type===type).length})).filter(row=>row.count);}
