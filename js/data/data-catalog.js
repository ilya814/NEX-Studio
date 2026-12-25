import { MODULE as MAINBOARD } from "../electronics/mainboard.js";
import { CM5_PLATFORM } from "../mainboard/mainboard-platforms.js";
import { MODULE as CORE } from "../electronics/core.js";
import { MODULE as POWER } from "../electronics/power.js";
import { MODULE as VISION } from "../electronics/vision.js";
import { MODULE as DISPLAY } from "../electronics/display.js";
import { MODULE as CONNECT } from "../electronics/connect.js";
import { MODULE as SENSE } from "../electronics/sense.js";
import { MODULE as AUDIO } from "../electronics/audio.js";
import { MODULE as COOLING } from "../electronics/cooling.js";
import { MODULE as EXPANSION } from "../electronics/expansion.js";

export const COMPONENTS = [
 {id:"cm5-module",name:"Raspberry Pi Compute Module 5",group:"Compute Modules",w:110,h:80,color:"#a34c67",description:"Echte compute-module: BCM2712, tot 16 GB RAM, 200 connectorpinnen. Fabrikantpinout geladen.",pins:200,voltage:"5 V input",physicalWidthMm:CM5_PLATFORM.widthMm,physicalHeightMm:CM5_PLATFORM.heightMm,hardwareProfile:CM5_PLATFORM.id},
 {id:'soc',name:'Processor / SoC',group:'Rekenkracht',w:86,h:70,color:'#344a70',description:'Centrale chip voor CPU, GPU, ISP en modem.',pins:180,voltage:'0.7–1.1 V'},
 {id:'ram',name:'LPDDR-geheugen',group:'Geheugen',w:72,h:38,color:'#276b52',description:'Werkgeheugen voor actieve apps en processen.',pins:96,voltage:'0.5 V'},
 {id:'storage',name:'UFS-opslag',group:'Geheugen',w:68,h:42,color:'#344b75',description:'Niet-vluchtige opslag voor besturingssysteem en bestanden.',pins:64,voltage:'1.2 V'},
 {id:'battery',name:'Li-ion batterij',group:'Voeding',w:130,h:62,color:'#80602d',description:'Oplaadbare energiebron met beveiligingscircuit.',pins:4,voltage:'3.7 V nominaal'},
 {id:'pmic',name:'Power-management IC',group:'Voeding',w:54,h:48,color:'#73533a',description:'Regelt voedingsspanningen voor de componenten.',pins:48,voltage:'1.8–5 V input'},
 {id:'charging',name:'Laadcontroller',group:'Voeding',w:48,h:42,color:'#6b5438',description:'Regelt laden en batterijbewaking.',pins:24,voltage:'5–20 V input'},
 {id:'usb',name:'USB-C connector',group:'Connectiviteit',w:62,h:28,color:'#777f91',description:'Omkeerbare USB-C poort voor laden en data.',pins:24,voltage:'5–20 V'},
 {id:'wifi',name:'Wi-Fi / Bluetooth',group:'Connectiviteit',w:56,h:42,color:'#365e72',description:'Draadloze netwerk- en Bluetooth-radio.',pins:36,voltage:'1.8 V'},
 {id:'modem',name:'5G-modem',group:'Connectiviteit',w:62,h:48,color:'#3b5477',description:'Mobiele netwerkverbinding.',pins:64,voltage:'0.8–1.8 V'},
 {id:'sim',name:'SIM / eSIM-controller',group:'Connectiviteit',w:42,h:34,color:'#5b5c70',description:'Beheert SIM-identiteit en mobiele authenticatie.',pins:12,voltage:'1.8/3 V'},
 {id:'antenna',name:'Antenne-module',group:'Connectiviteit',w:90,h:18,color:'#9b773b',description:'RF-antenne voor mobiele, Wi-Fi- en GNSS-signalen.',pins:2,voltage:'RF'},
 {id:'camera-main',name:'Hoofdcamera',group:'Camera',w:52,h:52,color:'#34384b',description:'Camera met beeldsensor en lensmodule.',pins:30,voltage:'1.8–2.8 V'},
 {id:'camera-wide',name:'Ultragroothoekcamera',group:'Camera',w:46,h:46,color:'#3c4054',description:'Camera met brede beeldhoek.',pins:30,voltage:'1.8–2.8 V'},
 {id:'camera-front',name:'Selfiecamera',group:'Camera',w:38,h:38,color:'#41465b',description:'Frontcamera voor foto en video.',pins:24,voltage:'1.8–2.8 V'},
 {id:'flash',name:'LED-flitser',group:'Camera',w:24,h:24,color:'#a58c4c',description:'Flits- en zaklampmodule.',pins:4,voltage:'3 V'},
 {id:'display',name:'Display-connector',group:'Scherm',w:72,h:18,color:'#485b77',description:'Flexconnector voor het scherm.',pins:40,voltage:'MIPI DSI'},
 {id:'touch',name:'Touchcontroller',group:'Scherm',w:42,h:36,color:'#455a78',description:'Verwerkt aanrakingen van het touchscreen.',pins:32,voltage:'1.8 V'},
 {id:'speaker',name:'Luidspreker',group:'Audio',w:62,h:28,color:'#494d5c',description:'Luidspreker voor media en beltonen.',pins:2,voltage:'Audio'},
 {id:'earpiece',name:'Oorspeaker',group:'Audio',w:54,h:16,color:'#535968',description:'Kleine speaker voor telefoongesprekken.',pins:2,voltage:'Audio'},
 {id:'mic',name:'Microfoon',group:'Audio',w:22,h:22,color:'#626978',description:'Digitale MEMS-microfoon.',pins:4,voltage:'1.8 V'},
 {id:'haptic',name:'Trilmotor',group:'Haptiek',w:38,h:38,color:'#6a4b67',description:'Lineaire actuator voor haptische feedback.',pins:2,voltage:'2–3 V'},
 {id:'gyro',name:'Gyroscoop + accelerometer',group:'Sensoren',w:34,h:34,color:'#4b5475',description:'Meet beweging en rotatie.',pins:14,voltage:'1.8 V'},
 {id:'proximity',name:'Nabijheidssensor',group:'Sensoren',w:26,h:26,color:'#56627a',description:'Detecteert objecten dicht bij het scherm.',pins:6,voltage:'1.8 V'},
 {id:'light',name:'Omgevingslichtsensor',group:'Sensoren',w:24,h:24,color:'#776b45',description:'Meet omgevingslicht voor automatische helderheid.',pins:6,voltage:'1.8 V'},
 {id:'fingerprint',name:'Vingerafdrukscanner',group:'Beveiliging',w:46,h:30,color:'#3f5b69',description:'Biometrische vingerafdrukmodule.',pins:8,voltage:'1.8 V'},
 {id:'nfc',name:'NFC-controller',group:'Connectiviteit',w:38,h:34,color:'#496a68',description:'Contactloze communicatie en betalingen.',pins:16,voltage:'1.8 V'},
 {id:'cooling',name:'Koelplaat / graphite',group:'Koeling',w:96,h:58,color:'#286d85',description:'Verspreidt warmte over het frame.',pins:0,voltage:'Passief'},
 {id:'simtray',name:'SIM-houder',group:'Mechanisch',w:54,h:20,color:'#8b8d95',description:'Mechanische houder voor nano-SIM.',pins:0,voltage:'—'},
 {id:'button',name:'Zijknop-module',group:'Mechanisch',w:44,h:18,color:'#7b7f8b',description:'Power- en volumeknoppen met flexkabel.',pins:6,voltage:'3.3 V'},
 {id:'board',name:'Moederbord',group:'Basis',w:260,h:340,color:'#245b48',description:'Hoofdprint waarop componenten worden gemonteerd.',pins:0,voltage:'Meerdere lagen'},
 ...[MAINBOARD,CORE,POWER,VISION,DISPLAY,CONNECT,SENSE,AUDIO,COOLING,EXPANSION]
];