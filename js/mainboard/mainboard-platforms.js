// Hardwareprofielen gebaseerd op fabrikantdocumentatie. Controleer altijd de actuele revisie vóór productie.
export const CM5_PLATFORM = Object.freeze({
  id:"raspberry-pi-cm5",
  name:"Raspberry Pi Compute Module 5",
  manufacturer:"Raspberry Pi Ltd",
  soc:"Broadcom BCM2712",
  cpu:"Quad-core Arm Cortex-A76, 64-bit, 2.4 GHz",
  ram:"2 / 4 / 8 / 16 GB LPDDR4X-4267 (ECC)",
  storage:"0 / 16 / 32 / 64 GB eMMC, afhankelijk van variant",
  widthMm:55,
  heightMm:40,
  thicknessMm:1.24,
  connectorCount:2,
  pinsPerConnector:100,
  totalPins:200,
  connectorPart:"Amphenol 10164227-1001A1RLF (1.5 mm stacking) of 10164227-1004A1RLF (4.0 mm stacking)",
  supply:"5 V nominal, 4.75–5.25 V",
  interfaces:["2 × 4-lane MIPI CSI-2/DSI","USB 2.0","2 × USB 3.0","PCIe Gen 2 x1","Wi-Fi 802.11ac (optioneel)","Bluetooth 5.0 (optioneel)","GPIO / I2C / SPI / UART / I2S"],
  datasheet:"https://pip-assets.raspberrypi.com/categories/944-raspberry-pi-compute-module-5/documents/RP-008180-DS-8-cm5-datasheet.pdf",
  source:"Raspberry Pi Compute Module 5 Datasheet, release 4, 19-11-2026"
});

// Exacte signaalnamen uit de officiële 200-pins connector-pinout.
// De elektrische functie blijft 'passive' tenzij die expliciet uit de pinbeschrijving volgt.
const SIGNALS = [
"GND","GND","Ethernet_Pair3_P","Ethernet_Pair1_P","Ethernet_Pair3_N","Ethernet_Pair1_N","GND","GND","Ethernet_Pair2_N","Ethernet_Pair0_N",
"Ethernet_Pair2_P","Ethernet_Pair0_P","GND","GND","Ethernet_nLED3","Fan_Tacho","Ethernet_nLED2","Ethernet_SYNC_OUT","Fan_PWM","EEPROM_nWP",
"LED_nACT","GND","GND","GPIO26","GPIO21","GPIO19","GPIO20","GPIO13","GPIO16","GPIO6",
"GPIO12","GND","GND","GPIO5","ID_SC","ID_SD","GPIO7","GPIO11","GPIO8","GPIO9",
"GPIO25","GND","GND","GPIO10","GPIO24","GPIO22","GPIO23","GPIO27","GPIO18","GPIO17",
"GPIO15","GND","GND","GPIO4","GPIO14","GPIO3","SD_CLK","GPIO2","GND","GND",
"SD_DAT3","SD_CMD","SD_DAT0","SD_DAT5","GND","GND","SD_DAT1","SD_DAT4","SD_DAT2","SD_DAT7",
"GND","SD_DAT6","SD_VDD_OVERRIDE","GND","SD_PWR_ON","VBAT","5V_INPUT","GPIO_VREF","5V_INPUT","SCL0",
"5V_INPUT","SDA0","5V_INPUT","CM5_3.3V","5V_INPUT","CM5_3.3V","5V_INPUT","CM5_1.8V","WL_nDisable","CM5_1.8V",
"BT_nDisable","PWR_Button","nRPIBOOT","CC1","LED_nPWR","CC2","CAM_GP100","GND","PMIC_Enable","CAM_GP101",
"USB_OTG_ID","PCIe_CLK_nREQ","USB_N","PCIE_nWAKE","USB_P","PCIE_PWR_EN","GND","GND","PCIe_nRST","PCIe_CLK_P",
"VBUS_EN","PCIe_CLK_N","GND","GND","MIPI0_D0_N","PCIe_RX_P","MIPI0_D0_P","PCIe_RX_N","GND","GND",
"MIPI0_D1_N","PCIe_TX_P","MIPI0_D1_P","PCIe_TX_N","GND","GND","MIPI0_C_N","USB3_0_RX_N","MIPI0_C_P","USB3_0_RX_P",
"GND","GND","MIPI0_D2_N","USB3_0_DP","MIPI0_D2_P","USB3_0_DM","GND","GND","MIPI0_D3_N","USB3_0_TX_N",
"MIPI0_D3_P","USB3_0_TX_P","HDMI1_HOTPLUG","GND","HDMI1_SDA","HDMI1_TX2_P","HDMI1_SCL","HDMI1_TX2_N","HDMI1_CEC","GND",
"HDMI0_CEC","HDMI1_TX1_P","HDMI0_HOTPLUG","HDMI1_TX1_N","GND","GND","USB3_1_RX_N","HDMI1_TX0_P","USB3_1_RX_P","HDMI1_TX0_N",
"GND","GND","USB3_1_DP","HDMI1_CLK_P","USB3_1_DM","HDMI1_CLK_N","GND","GND","USB3_1_TX_N","HDMI0_TX2_P",
"USB3_1_TX_P","HDMI0_TX2_N","GND","GND","MIPI1_D0_N","HDMI0_TX1_P","MIPI1_D0_P","HDMI0_TX1_N","GND","GND",
"MIPI1_D1_N","HDMI0_TX0_P","MIPI1_D1_P","HDMI0_TX0_N","GND","GND","MIPI1_C_N","HDMI0_CLK_P","MIPI1_C_P","HDMI0_CLK_N",
"GND","GND","MIPI1_D2_N","MIPI1_D3_N","MIPI1_D2_P","MIPI1_D3_P","GND","GND","HDMI0_SDA","HDMI0_SCL"
];

function pinType(signal){
  if(signal==="GND") return "ground";
  if(signal==="5V_INPUT" || signal==="VBAT") return "power_in";
  if(signal==="CM5_3.3V" || signal==="CM5_1.8V") return "power_out";
  if(signal==="GPIO_VREF") return "power_in";
  return "passive";
}
function pinVoltage(signal){
  if(signal==="5V_INPUT") return "4.75–5.25 V";
  if(signal==="VBAT") return "2.5–3.5 V";
  if(signal==="CM5_3.3V") return "3.3 V";
  if(signal==="CM5_1.8V") return "1.8 V";
  if(signal==="GPIO_VREF") return "1.8 V of 3.3 V (selectie vereist)";
  if(signal==="GND") return "0 V";
  return "";
}
export const CM5_CONNECTOR_PINS = Object.freeze(SIGNALS.map((signal,index)=>Object.freeze({
  number:index+1,
  name:signal,
  signal,
  type:pinType(signal),
  voltage:pinVoltage(signal),
  connector:index<100?"J_CM5_A":"J_CM5_B",
  connectorPin:index<100?index+1:index-99
})));
export function createCM5PinDefinitions(){
  return CM5_CONNECTOR_PINS.map(pin=>({...pin,id:"cm5-pin-"+pin.number}));
}
export function validateCM5PinTable(){
  return CM5_CONNECTOR_PINS.length===200 && CM5_CONNECTOR_PINS.every((pin,index)=>pin.number===index+1);
}
