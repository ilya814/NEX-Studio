export const NEX_SOC_BASELINE = Object.freeze({
  id: "nex-soc-architecture",
  name: "NEX-SoC",
  architecture: "NEX-64",
  revision: "0.1-draft",
  status: "concept",
  wordSize: 64,
  addressSize: 64,
  instructionSize: 32,
  byteOrder: "little-endian",
  registerFile: {
    generalPurpose: 32,
    registerWidth: 64,
    zeroRegister: "R0",
    stackPointer: "SP",
    programCounter: "PC",
    statusRegister: "FLAGS"
  },
  executionModel: "in-order",
  memoryModel: "load-store",
  privilegeLevels: ["User", "Supervisor", "Machine"],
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
    "Registers, opcode-indeling, ABI, cache en geheugencontroller moeten nog formeel worden uitgewerkt."
  ]
});

export function createNexSocArchitecture(overrides = {}) {
  return {
    ...NEX_SOC_BASELINE,
    ...overrides,
    registerFile: { ...NEX_SOC_BASELINE.registerFile, ...(overrides.registerFile || {}) },
    instructionGroups: (overrides.instructionGroups || NEX_SOC_BASELINE.instructionGroups).map(item => ({ ...item })),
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
  return issues;
}
