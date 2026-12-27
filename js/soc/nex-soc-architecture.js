export const NEX_SOC_BASELINE = Object.freeze({
  id: "nex-soc-architecture",
  name: "NEX-SoC",
  architecture: "NEX-64",
  revision: "0.4-draft",
  status: "concept",
  wordSize: 64,
  addressSize: 64,
  instructionSize: 32,
  byteOrder: "little-endian",
  registerFile: {
    generalPurpose: 32,
    registerWidth: 64,
    zeroRegister: "R0",
    stackPointer: "R30 (SP)",
    programCounter: "PC",
    statusRegister: "FLAGS"
  },
  executionModel: "in-order",
  memoryModel: "load-store",
  privilegeLevels: ["User", "Supervisor", "Machine"],

  instructionEncoding: {
    wordBits: 32,
    formats: [
      { id: "R", name: "Register-formaat", fields: "opcode[31:26] · rd[25:21] · rs1[20:16] · rs2[15:11] · funct[10:0]", use: "Register-naar-register berekeningen" },
      { id: "I", name: "Immediate-formaat", fields: "opcode[31:26] · rd[25:21] · rs1[20:16] · immediate[15:0]", use: "Constanten, offsets en loads/stores" },
      { id: "J", name: "Jump-formaat", fields: "opcode[31:26] · target[25:0]", use: "Directe sprongen" }
    ],
    opcodeBits: 6,
    registerIndexBits: 5,
    immediateBits: 16,
    jumpTargetBits: 26,
    opcodes: [
      { code: "000001", mnemonic: "ADD", format: "R", description: "Optellen" },
      { code: "000010", mnemonic: "SUB", format: "R", description: "Aftrekken" },
      { code: "000011", mnemonic: "MUL", format: "R", description: "Vermenigvuldigen" },
      { code: "000100", mnemonic: "DIV", format: "R", description: "Delen" },
      { code: "000101", mnemonic: "AND", format: "R", description: "Bitsgewijze EN" },
      { code: "000110", mnemonic: "OR", format: "R", description: "Bitsgewijze OF" },
      { code: "000111", mnemonic: "XOR", format: "R", description: "Bitsgewijze exclusieve OF" },
      { code: "001000", mnemonic: "LOAD", format: "I", description: "64-bit waarde uit geheugen laden" },
      { code: "001001", mnemonic: "STORE", format: "I", description: "64-bit waarde naar geheugen schrijven" },
      { code: "001010", mnemonic: "ADDI", format: "I", description: "Register plus signed immediate" },
      { code: "001011", mnemonic: "BEQ", format: "I", description: "Vertak als registers gelijk zijn" },
      { code: "001100", mnemonic: "BNE", format: "I", description: "Vertak als registers ongelijk zijn" },
      { code: "001101", mnemonic: "JUMP", format: "J", description: "Directe sprong" },
      { code: "001110", mnemonic: "CALL", format: "J", description: "Functieaanroep" },
      { code: "001111", mnemonic: "RET", format: "R", description: "Terugkeren uit functie" },
      { code: "010000", mnemonic: "MOVE", format: "R", description: "Register kopiëren" },
      { code: "010001", mnemonic: "SHL", format: "R", description: "Links schuiven" },
      { code: "010010", mnemonic: "SHR", format: "R", description: "Rechts logisch schuiven" },
      { code: "111111", mnemonic: "SYSTEM", format: "R", description: "Gereserveerd voor systeeminstructies" }
    ]
  },
  microarchitecture: {
    issueWidth: 1,
    pipeline: ["Fetch", "Decode", "Execute", "Memory", "Writeback"],
    datapathWidth: 64,
    addressPathWidth: 64,
    registerFilePorts: { read: 2, write: 1 },
    alu: {
      width: 64,
      operations: ["ADD", "SUB", "AND", "OR", "XOR", "SHL", "SHR", "COMPARE"],
      separateUnits: ["MULTIPLY", "DIVIDE"]
    },
    instructionDecoder: {
      tasks: ["opcode herkennen", "instructieformaat bepalen", "registervelden uitlezen", "immediate uitbreiden", "ongeldige opcode detecteren"]
    },
    controlUnit: {
      model: "single-issue in-order",
      responsibilities: ["register writes", "ALU-selectie", "memory read/write", "branch/jump", "exception control"]
    },
    loadStoreUnit: {
      addressGeneration: "base + signed offset",
      dataWidth: 64,
      alignmentCheck: true
    },
    exceptionUnit: {
      handles: ["illegal instruction", "alignment fault", "privilege violation", "external interrupt"],
      privilegeLevels: ["User", "Supervisor", "Machine"]
    }
  },
  instructionGroups: [
    { id: "arithmetic", name: "Rekenen", examples: "ADD, SUB, MUL, DIV" },
    { id: "logic", name: "Logica", examples: "AND, OR, XOR, NOT" },
    { id: "data", name: "Gegevens", examples: "LOAD, STORE, MOVE" },
    { id: "control", name: "Besturing", examples: "JUMP, BRANCH, CALL, RETURN" },
    { id: "system", name: "Systeem", examples: "TRAP, RETURN-PRIVILEGE, CONTROL" }
  ],
  notes: [
    "Dit is een eerste NEX-ontwerpvoorstel, geen bestaande chipimplementatie.",
    "De 64-bit architectuur is onafhankelijk van ARM en x86 ontworpen.",
    "De 32-bit instructiewoordlengte is een voorlopig ontwerpbesluit en kan later worden aangepast.",
    "ISA draft 0.4 definieert de eerste SYSTEM-suboperaties en ABI-registerrollen; implementatie, cache, geheugencontroller en timing blijven onvolledig.",
    "De vijf pipelinefasen en interne units zijn een eerste microarchitectuurvoorstel; prestaties en timing zijn nog niet gesimuleerd."
  ]
});

export function createNexSocArchitecture(overrides = {}) {
  return {
    ...NEX_SOC_BASELINE,
    ...overrides,
    registerFile: { ...NEX_SOC_BASELINE.registerFile, ...(overrides.registerFile || {}) },
    microarchitecture: { ...NEX_SOC_BASELINE.microarchitecture, ...(overrides.microarchitecture || {}), registerFilePorts: { ...NEX_SOC_BASELINE.microarchitecture.registerFilePorts, ...(overrides.microarchitecture?.registerFilePorts || {}) }, alu: { ...NEX_SOC_BASELINE.microarchitecture.alu, ...(overrides.microarchitecture?.alu || {}) }, instructionDecoder: { ...NEX_SOC_BASELINE.microarchitecture.instructionDecoder, ...(overrides.microarchitecture?.instructionDecoder || {}) }, controlUnit: { ...NEX_SOC_BASELINE.microarchitecture.controlUnit, ...(overrides.microarchitecture?.controlUnit || {}) }, loadStoreUnit: { ...NEX_SOC_BASELINE.microarchitecture.loadStoreUnit, ...(overrides.microarchitecture?.loadStoreUnit || {}) }, exceptionUnit: { ...NEX_SOC_BASELINE.microarchitecture.exceptionUnit, ...(overrides.microarchitecture?.exceptionUnit || {}) } },
    instructionGroups: (overrides.instructionGroups || NEX_SOC_BASELINE.instructionGroups).map(item => ({ ...item })),
    instructionEncoding: { ...NEX_SOC_BASELINE.instructionEncoding, ...(overrides.instructionEncoding || {}), formats: (overrides.instructionEncoding?.formats || NEX_SOC_BASELINE.instructionEncoding.formats).map(item => ({ ...item })), opcodes: (overrides.instructionEncoding?.opcodes || NEX_SOC_BASELINE.instructionEncoding.opcodes).map(item => ({ ...item })) },
    notes: [...(overrides.notes || NEX_SOC_BASELINE.notes)]
  };
}

export function validateNexSocArchitecture(architecture) {
  const issues = [];
  if (Number(architecture.wordSize) !== 64) issues.push("NEX-SoC moet voor dit ontwerp 64-bit blijven.");
  if (!Number.isInteger(Number(architecture.instructionSize)) || Number(architecture.instructionSize) < 16 || Number(architecture.instructionSize) > 64) {
    issues.push("Instructiegrootte moet een geheel getal tussen 16 en 64 bits zijn.");
  }
  if (!Number.isInteger(Number(architecture.registerFile?.generalPurpose)) || Number(architecture.registerFile.generalPurpose) < 8) {
    issues.push("Definieer minstens 8 algemene registers.");
  }
  if (Number(architecture.registerFile?.registerWidth) !== 64) issues.push("Alle algemene registers moeten 64-bit zijn.");
  const encoding = architecture.instructionEncoding || {};
  if (Number(encoding.wordBits) !== 32 || Number(encoding.opcodeBits) !== 6) issues.push("De eerste NEX-ISA gebruikt 32-bit instructies met een 6-bit opcode.");
  if ((encoding.formats || []).length !== 3) issues.push("De R-, I- en J-instructieformaten moeten aanwezig zijn.");
  const opcodes = encoding.opcodes || [];
  if (new Set(opcodes.map(item => item.code)).size !== opcodes.length) issues.push("Er zijn dubbele opcode-codes.");
  if (opcodes.some(item => !/^[01]{6}$/.test(item.code))) issues.push("Elke opcode moet exact 6 bits bevatten.");
  const micro = architecture.microarchitecture || {};
  if (Number(micro.datapathWidth) !== 64 || Number(micro.addressPathWidth) !== 64) issues.push("De interne datapath en adresbus moeten 64-bit zijn.");
  if (!Array.isArray(micro.pipeline) || micro.pipeline.length !== 5) issues.push("De eerste pipeline moet vijf fasen bevatten.");
  if (Number(micro.registerFilePorts?.read) < 2 || Number(micro.registerFilePorts?.write) < 1) issues.push("Het registerbestand vereist minimaal twee leespoorten en één schrijfpoort.");
  if (Number(micro.alu?.width) !== 64) issues.push("De ALU-databreedte moet 64-bit zijn.");
  return issues;
}
