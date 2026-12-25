export function createHistory(limit = 100) {
  const undoStack = [], redoStack = [];
  return {
    push(value) { undoStack.push(structuredClone(value)); if (undoStack.length > limit) undoStack.shift(); redoStack.length = 0; },
    undo(current) { if (!undoStack.length) return current; redoStack.push(structuredClone(current)); return undoStack.pop(); },
    redo(current) { if (!redoStack.length) return current; undoStack.push(structuredClone(current)); return redoStack.pop(); }
  };
}
